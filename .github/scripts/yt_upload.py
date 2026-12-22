"""YouTube に、YouTube Data API（無料）で毎日1本、予約で上げる。GitHub Actions（.github/workflows/youtube.yml）が動かす。

  python3 .github/scripts/yt_upload.py upload   # youtube-queue/*.json の次の1本を「予約」で上げる（1日1本）
  python3 .github/scripts/yt_upload.py check    # 鍵が正しいか、どのチャンネルにつながっているかを表示するだけ
  python3 .github/scripts/yt_upload.py comments # まだ返信していないコメントを comments/inbox.json に書く
  python3 .github/scripts/yt_upload.py reply    # Claude が書いた comments/replies/*.json の返信を出す

毎朝の upload では「返信を出す → 動画を予約 → コメントを集める」を順にする。
コメントへの返信（2026-12-19〜）：comments/inbox.json を毎日の自動タスク（Claude）が読み、
my-claude-skills の projects/study-shorts/comment-replies.md の決まりで日本語の返信を書いて
comments/replies/<日付>.json に push する → push でこの Actions が reply で動いて出す。結果は comments/replies/done/。

鍵（YT_CLIENT_ID・YT_CLIENT_SECRET・YT_REFRESH_TOKEN）は GitHub の Secrets にだけある。ここやログには出さない。
1つでも空なら「鍵がまだないので何もしない」と出して、エラーにせず終わる。

youtube-queue/<番号>-<id>.json の中身:
  {"video": "videos/en-01.mp4", "title": "...", "description": "...", "publish_hour_jst": 18,
   "tags": [...], "category_id": "27", "language": "ja", "made_for_kids": false}
日付は入れない。動かした日から順に、日本時間 publish_hour_jst 時に公開する予約で上げる。
  公開の日 = 「いまから30分後より後の、次の 18:00」と「前に上げた動画の公開の翌日」の遅いほう
上げたら youtube-queue/done/<名前>.json に動画のIDと公開の日時を書く（2回上げないため。ワークフローがコミットする）。
1日に上げるのは1本だけ（同じ日にもう上げていたら何もしない）。
"""
import datetime as dt
import glob
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

API = "https://www.googleapis.com/youtube/v3"
UPLOAD = "https://www.googleapis.com/upload/youtube/v3/videos"
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
QUEUE = os.path.join(ROOT, "youtube-queue")
JST = dt.timezone(dt.timedelta(hours=9))
COMMENTS = os.path.join(ROOT, "comments")
MAX_REPLIES = 30   # 1回に出す返信の上限（1件50ユニット。1日の上限は10,000）


def http(method, url, data=None, headers=None, raw=False):
    req = urllib.request.Request(url, data=data, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=600) as r:
            return r if raw else json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        raise SystemExit(f"YouTubeのエラー（{e.code}）: {e.read().decode(errors='replace')[:600]}")


def token():
    body = urllib.parse.urlencode({
        "grant_type": "refresh_token",
        "client_id": os.environ["YT_CLIENT_ID"],
        "client_secret": os.environ["YT_CLIENT_SECRET"],
        "refresh_token": os.environ["YT_REFRESH_TOKEN"],
    }).encode()
    return http("POST", "https://oauth2.googleapis.com/token", body,
                {"Content-Type": "application/x-www-form-urlencoded"})["access_token"]


def upload(tok, path, snippet, status):
    size = os.path.getsize(path)
    meta = json.dumps({"snippet": snippet, "status": status}).encode()
    r = http("POST", UPLOAD + "?uploadType=resumable&part=snippet,status", meta,
             {"Authorization": f"Bearer {tok}", "Content-Type": "application/json; charset=UTF-8",
              "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(size)}, raw=True)
    with open(path, "rb") as f:
        return http("PUT", r.headers["Location"], f.read(), {"Authorization": f"Bearer {tok}", "Content-Type": "video/mp4"})


def parse(iso):
    return dt.datetime.fromisoformat(iso.replace("Z", "+00:00"))


def next_slot(now, hour, last_publish):
    """いまから30分後より後の、次の「日本時間 hour 時」。前の動画の公開より後（翌日以降）にする。"""
    t = (now + dt.timedelta(minutes=30)).astimezone(JST).replace(hour=hour, minute=0, second=0, microsecond=0)
    if t <= now + dt.timedelta(minutes=30):
        t += dt.timedelta(days=1)
    if last_publish and t.astimezone(JST).date() <= last_publish.astimezone(JST).date():
        t = (last_publish.astimezone(JST) + dt.timedelta(days=1)).replace(hour=hour, minute=0, second=0, microsecond=0)
    return t.astimezone(dt.timezone.utc)


def get(tok, path, **params):
    return http("GET", f"{API}/{path}?" + urllib.parse.urlencode(params), headers={"Authorization": f"Bearer {tok}"})


def scopes(tok):
    try:
        info = http("GET", "https://oauth2.googleapis.com/tokeninfo?access_token=" + urllib.parse.quote(tok))
        return info.get("scope", "").split()
    except SystemExit:
        return []


def can_reply(tok):
    return any(s.endswith("youtube.force-ssl") for s in scopes(tok))


def cmd_check(tok):
    ch = get(tok, "channels", part="snippet,statistics", mine="true")["items"][0]
    print("つながったチャンネル:", ch["snippet"]["title"], "/ 登録者", ch["statistics"].get("subscriberCount"),
          "/ 動画", ch["statistics"].get("videoCount"))
    print("コメントの返信:", "できる" if can_reply(tok) else "できない（youtube.force-ssl の許可がない）")
    return 0


def video_titles():
    """上げた動画の ID → タイトル（youtube-queue と done から）。"""
    out = {}
    for p in glob.glob(os.path.join(QUEUE, "done", "*.json")):
        try:
            rec = json.load(open(p, encoding="utf-8"))
            q = json.load(open(os.path.join(QUEUE, os.path.basename(p)), encoding="utf-8"))
            out[rec["id"]] = q.get("title", "")
        except (OSError, KeyError, ValueError):
            pass
    return out


def cmd_comments(tok):
    """まだチャンネルから返信していないコメント（最近の100件の会話から）を comments/inbox.json に書く。"""
    me = get(tok, "channels", part="id", mine="true")["items"][0]["id"]
    titles = video_titles()
    done_ids = set()
    for p in glob.glob(os.path.join(COMMENTS, "replies", "done", "*.json")):
        for r in json.load(open(p, encoding="utf-8")).get("results", []):
            if r.get("status") == "ok" or r.get("status", "").startswith("skipped: 返さない"):
                done_ids.add(r.get("parent_id"))
    try:
        r = get(tok, "commentThreads", part="snippet,replies", allThreadsRelatedToChannelId=me,
                maxResults=100, order="time", textFormat="plainText")
    except SystemExit as e:
        if "403" in str(e) or "404" in str(e):   # まだ動画が公開されていない・コメントが閉じているとき
            r = {"items": []}
        else:
            raise
    pending, total = [], 0
    for th in r.get("items", []):
        total += 1
        top = th["snippet"]["topLevelComment"]
        sn = top["snippet"]
        if sn.get("authorChannelId", {}).get("value") == me or top["id"] in done_ids:
            continue
        if any(c["snippet"].get("authorChannelId", {}).get("value") == me for c in th.get("replies", {}).get("comments", [])):
            continue
        vid = th["snippet"].get("videoId", "")
        pending.append({"id": top["id"], "video_id": vid, "video_title": titles.get(vid, ""),
                        "author": sn.get("authorDisplayName", ""), "text": sn.get("textDisplay", "")[:1500],
                        "likes": sn.get("likeCount", 0), "published_at": sn.get("publishedAt", "")})
    os.makedirs(COMMENTS, exist_ok=True)
    out = {"updated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
           "threads_checked": total, "pending": pending}
    json.dump(out, open(os.path.join(COMMENTS, "inbox.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"コメント：最近の会話 {total} 件のうち、まだ返信していないもの {len(pending)} 件")
    return 0


def cmd_reply(tok):
    """comments/replies/*.json（{"replies": [{"parent_id": "...", "text": "..."}]}）のまだ出していない返信を出す。
    text が空のものは「返さない」と決めたコメント（記録だけ残して、次から inbox に出さない）。"""
    os.makedirs(os.path.join(COMMENTS, "replies", "done"), exist_ok=True)
    waiting = [p for p in sorted(glob.glob(os.path.join(COMMENTS, "replies", "*.json")))
               if not os.path.exists(os.path.join(COMMENTS, "replies", "done", os.path.basename(p)))]
    if not waiting:
        return 0
    if not can_reply(tok):
        print(f"返信 {len(waiting)} ファイルは待ち：鍵に youtube.force-ssl の許可がない")
        return 0
    bad, sent = False, 0
    for path in waiting:
        name = os.path.basename(path)
        results = []
        for item in json.load(open(path, encoding="utf-8")).get("replies", []):
            pid, text = item.get("parent_id", ""), (item.get("text") or "").strip()
            if pid and not text:
                results.append({"parent_id": pid, "status": "skipped: 返さないと決めた"})
                continue
            if not pid or len(text) > 500 or "http" in text.lower():
                results.append({"parent_id": pid, "status": "skipped: 長すぎ・リンク入りは出さない"})
                continue
            if sent >= MAX_REPLIES:
                results.append({"parent_id": pid, "status": "skipped: 1回の上限"})
                continue
            try:
                c = http("POST", f"{API}/comments?part=snippet",
                         json.dumps({"snippet": {"parentId": pid, "textOriginal": text}}).encode(),
                         {"Authorization": f"Bearer {tok}", "Content-Type": "application/json; charset=UTF-8"})
                results.append({"parent_id": pid, "status": "ok", "reply_id": c.get("id")})
                sent += 1
            except SystemExit as e:
                results.append({"parent_id": pid, "status": "failed: " + str(e)[:300]})
                bad = True
        json.dump({"done_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "results": results},
                  open(os.path.join(COMMENTS, "replies", "done", name), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print(f"{name}: 返信 " + ", ".join(r["status"][:30] for r in results))
    return 1 if bad else 0


def cmd_upload(tok):
    done_dir = os.path.join(QUEUE, "done")
    os.makedirs(done_dir, exist_ok=True)
    now = dt.datetime.now(dt.timezone.utc)
    records = [json.load(open(p, encoding="utf-8")) for p in glob.glob(os.path.join(done_dir, "*.json"))]
    if any(r.get("uploaded_at", "")[:10] == now.strftime("%Y-%m-%d") for r in records):
        print("今日はもう1本上げているので、何もしません（1日1本）")
        return 0
    last = max((parse(r["publish_at"]) for r in records), default=None)
    for path in sorted(glob.glob(os.path.join(QUEUE, "*.json")), key=lambda p: int(os.path.basename(p).split("-")[0])):   # 番号の順（100本をこえても順番どおり）
        name = os.path.basename(path)
        if os.path.exists(os.path.join(done_dir, name)):
            continue
        q = json.load(open(path, encoding="utf-8"))
        when = parse(q["publish_at"]) if q.get("publish_at") else next_slot(now, q.get("publish_hour_jst", 18), last)
        snippet = {"title": q["title"][:100], "description": q["description"][:5000], "tags": q.get("tags", [])[:30],
                   "categoryId": q.get("category_id", "27"), "defaultLanguage": q.get("language", "ja"),
                   "defaultAudioLanguage": q.get("language", "ja")}
        status = {"privacyStatus": "private", "publishAt": when.strftime("%Y-%m-%dT%H:%M:%SZ"),
                  "selfDeclaredMadeForKids": bool(q.get("made_for_kids", False)),
                  "containsSyntheticMedia": True,   # 読み上げの声は合成音声なので申告する
                  "embeddable": True, "license": "youtube"}
        v = upload(tok, os.path.join(ROOT, q["video"]), snippet, status)
        rec = {"id": v["id"], "url": f"https://www.youtube.com/watch?v={v['id']}", "publish_at": status["publishAt"],
               "uploaded_at": now.strftime("%Y-%m-%dT%H:%M:%SZ")}
        json.dump(rec, open(os.path.join(done_dir, name), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        print(f"{name}: 予約で上げました {rec['url']}（公開 {rec['publish_at']}）")
        return 0
    print("上げるものがもうありません（キューは空です）")
    return 0


def main(argv):
    mode = (argv[:1] or ["upload"])[0]
    cmds = {"upload": cmd_upload, "check": cmd_check, "comments": cmd_comments, "reply": cmd_reply}
    if mode not in cmds:
        raise SystemExit(f"知らない動かし方です: {mode}（upload / check / comments / reply）")
    for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"):
        if not os.environ.get(k):
            print("鍵がまだないので何もしません（GitHub の Secrets に " + k + " がありません）")
            return 0
    tok = token()
    if mode != "upload":
        return cmds[mode](tok)
    # 毎朝：返信を出す → 動画を予約 → コメントを集める（返信やコメントで失敗しても、動画の予約は止めない）
    for step in (cmd_reply, cmd_upload, cmd_comments):
        try:
            rc = step(tok)
            if step is cmd_upload:
                main_rc = rc
        except SystemExit as e:
            if step is cmd_upload:
                raise
            print(f"{step.__name__} でエラー:", str(e)[:300])
    return main_rc


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
