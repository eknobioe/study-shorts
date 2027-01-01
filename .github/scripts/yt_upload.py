"""YouTube に、YouTube Data API（無料）で毎日4本（英・数・理・社を1本ずつ）、予約で上げる。GitHub Actions（.github/workflows/youtube.yml）が動かす。

  python3 .github/scripts/yt_upload.py next     # 次に上げる動画の id を出す（ワークフローが、その動画を先に組み立てる）
  python3 .github/scripts/yt_upload.py upload   # youtube-queue/*.json の次の4本を「予約」で上げる（1日4本）
  python3 .github/scripts/yt_upload.py check    # 鍵が正しいか、どのチャンネルにつながっているかを表示するだけ
  python3 .github/scripts/yt_upload.py comments # まだ返信していないコメントを comments/inbox.json に書く
  python3 .github/scripts/yt_upload.py playlists # 公開ずみの動画を、学年（中1）・学年と教科（中1英語）・教科（中学英語）ごとの再生リストに入れる（なければ作る）
  python3 .github/scripts/yt_upload.py retire   # youtube-queue/retired/*.json の動画を非公開にする（消さない。予約も取り消す）
  python3 .github/scripts/yt_upload.py reply    # Claude が書いた comments/replies/*.json の返信を出す

  python3 .github/scripts/yt_upload.py channel  # チャンネルの説明・キーワード・帯の絵を channel/ の中身にする（手で動かすときだけ。前の内容は channel/before.json）

youtube-queue/PAUSE というファイルがある間は、新しい動画を上げない（作り直しの間など）。
作り直した動画の差し替え：done/<名前>.json を retired/ に移して push → retire を動かす → 次の upload で新しい動画が上がる。

毎朝の upload では「返信を出す → 動画を予約 → コメントを集める → 再生リスト」を順にする。
コメントへの返信（2026-12-19〜）：comments/inbox.json を毎日の自動タスク（Claude）が読み、
my-claude-skills の projects/study-shorts/comment-replies.md の決まりで日本語の返信を書いて
comments/replies/<日付>.json に push する → push でこの Actions が reply で動いて出す。結果は comments/replies/done/。

鍵（YT_CLIENT_ID・YT_CLIENT_SECRET・YT_REFRESH_TOKEN）は GitHub の Secrets にだけある。ここやログには出さない。
1つでも空なら「鍵がまだないので何もしない」と出して、エラーにせず終わる。

youtube-queue/<番号>-<id>.json の中身:
  {"short": "en-01", "video": "videos/en-01.mp4", "title": "...", "description": "...", 
   "tags": [...], "category_id": "27", "language": "ja", "made_for_kids": false}
動画の mp4 はリポジトリに置かない。毎朝ワークフローが、台本・声・エンジンから組み立てて videos/ に置く（video/film.js）。
日付も時刻も入れない。動かした日から順に、日本時間 18:00・20:00・21:00・22:00（HOURS）に公開する予約で上げる。
  公開の日 = いまから30分後より後で、前に上げた動画の公開より後の、いちばん早い枠
上げたら youtube-queue/done/<名前>.json に動画のIDと公開の日時を書く（2回上げないため。ワークフローがコミットする）。
1日に上げるのは枠の数（4本）まで。日本時間の同じ日に上げた分を数える。2026-12-22 かいとさん「各教科1ずつ、毎日4投稿」。
列は 英・数・理・社 の順にくり返すので、1日の4つの枠に4教科が1本ずつ入る（make_queue.py）。
"""
import datetime as dt
import glob
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

API = "https://www.googleapis.com/youtube/v3"
UPLOAD = "https://www.googleapis.com/upload/youtube/v3/videos"
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
QUEUE = os.path.join(ROOT, "youtube-queue")
JST = dt.timezone(dt.timedelta(hours=9))
COMMENTS = os.path.join(ROOT, "comments")
HOURS = (18, 20, 21, 22)    # 毎日の公開の時刻（日本時間）。この数が1日の本数になる
PLAYLIST_MIN = 3    # 公開ずみがこの本数たまったら、再生リストを作る
MAX_PLAYLIST_OPS = 20   # 1回に作る・足す数の上限（1つ50ユニット。残りは次の日）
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


def next_slot(now, last_publish):
    """いまから30分後より後で、前の動画の公開より後の、いちばん早い枠（日本時間 HOURS 時）。"""
    after = max(now + dt.timedelta(minutes=30), last_publish or now)
    day = after.astimezone(JST).replace(minute=0, second=0, microsecond=0)
    return min(t for d in (0, 1) for h in HOURS if (t := (day + dt.timedelta(days=d)).replace(hour=h)) > after).astimezone(dt.timezone.utc)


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
    sc = scopes(tok)
    print("鍵の許可:", " ".join(x.rsplit("/", 1)[-1] for x in sc) or "わからない")
    print("くわしい数字（登録につながった動画・見続けた割合）:", "取れる" if any("yt-analytics" in x for x in sc) else "取れない（yt-analytics.readonly の許可がない）")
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


def playlist_plan(now):
    """公開ずみの動画を、再生リストごとに（公開の順で）まとめる：{"中1": [動画ID…], "中1英語": […], "中学英語": […]}。予約中のものは入れない。"""
    recs = []
    for p in glob.glob(os.path.join(QUEUE, "done", "*.json")):
        rec, qp = json.load(open(p, encoding="utf-8")), os.path.join(QUEUE, os.path.basename(p))
        if rec.get("id") and os.path.exists(qp) and parse(rec["publish_at"]) <= now:
            recs.append((rec["publish_at"], rec["id"], json.load(open(qp, encoding="utf-8"))))
    plan = {}
    for _, vid, q in sorted(recs, key=lambda x: x[0]):
        grade = re.match(r"【([中高][1-3])", q["title"])   # 題名の【中1英語】【高1数学I】から学年
        sub = next((s for s in ("英語", "数学", "理科", "社会") if {"中学" + s, "高校" + s} & set(q.get("tags", []))), None)
        if grade and sub:
            for key in (grade[1], grade[1] + sub, grade[1][0].replace("高", "高校").replace("中", "中学") + sub):
                plan.setdefault(key, []).append(vid)
    return {k: v for k, v in plan.items() if len(v) >= PLAYLIST_MIN}


def list_all(tok, path, **params):
    items, page = [], {}
    while True:
        r = get(tok, path, maxResults=50, **params, **page)
        items += r.get("items", [])
        if not r.get("nextPageToken"):
            return items
        page = {"pageToken": r["nextPageToken"]}


def cmd_playlists(tok):
    """再生リストを作り、まだ入っていない動画を足す。何があるかは毎回 YouTube に聞く（記録のずれで2つ作らないため）。
    説明欄の「（自動リスト：中1英語）」が目印。題名は YouTube で変えてもよいが、この目印は消さない。動画は消さない・外さない。"""
    plan = playlist_plan(dt.datetime.now(dt.timezone.utc))
    if not plan:
        print(f"再生リスト：まだ作らない（同じ学年の公開ずみが{PLAYLIST_MIN}本たまったら作る）")
        return 0
    ids = list(dict.fromkeys(v for vids in plan.values() for v in vids))
    seen = {}
    for i in range(0, len(ids), 50):
        seen.update((v["id"], v["status"]["privacyStatus"]) for v in get(tok, "videos", part="status", id=",".join(ids[i:i + 50])).get("items", []))
    hidden = [f"{v}={seen.get(v, 'なし')}" for v in ids if seen.get(v) != "public"]
    print(f"公開の時刻をすぎた動画 {len(ids)} 本のうち、公開中 {len(ids) - len(hidden)} 本。公開でないもの：{hidden or 'なし'}")
    mine = {}
    for p in list_all(tok, "playlists", part="snippet", mine="true"):
        m = re.search(r"（自動リスト：(.+?)）", p["snippet"].get("description", ""))
        if m:
            mine[m[1]] = p["id"]
    head = {"Authorization": f"Bearer {tok}", "Content-Type": "application/json; charset=UTF-8"}
    ops, made, added, failed = 0, [], 0, 0
    for key, vids in plan.items():
        have = set()
        if key in mine:
            have = {i["contentDetails"]["videoId"] for i in list_all(tok, "playlistItems", part="contentDetails", playlistId=mine[key])}
        elif ops < MAX_PLAYLIST_OPS:
            g = f"?g={'j' if key[0] == '中' else 'h'}{key[1]}" if key[1].isdigit() else ""
            body = {"snippet": {"title": f"【{key}】会話でわかる！1分ショート" + ("" if len(key) > 2 else "（全教科）"), "defaultLanguage": "ja",
                                "description": f"{key}の内容を、先生と生徒の会話で、1本約30秒・クイズつきでまとめています。\n"
                                               f"アプリで続きを見る（無料）：https://eknobioe.github.io/study-shorts/{g}\n\n（自動リスト：{key}）"},
                    "status": {"privacyStatus": "public"}}
            mine[key] = http("POST", f"{API}/playlists?part=snippet,status", json.dumps(body).encode(), head)["id"]
            ops += 1
            made.append(key)
        for vid in vids:
            if vid in have or key not in mine or ops >= MAX_PLAYLIST_OPS:
                continue
            ops += 1
            body = {"snippet": {"playlistId": mine[key], "resourceId": {"kind": "youtube#video", "videoId": vid}}}
            url, data = f"{API}/playlistItems?part=snippet", json.dumps(body).encode()
            try:
                try:
                    http("POST", url, data, head)
                except SystemExit as e:   # リストを作った直後は 409（もうある）などが出ることがある。待って、入っていなければ1回だけ足し直す
                    if not re.search(r"エラー（(409|5\d\d)）", str(e)):
                        raise
                    time.sleep(10)
                    if not get(tok, "playlistItems", part="id", playlistId=mine[key], videoId=vid).get("items"):
                        ops += 1
                        http("POST", url, data, head)
                added += 1
            except SystemExit as e:   # YouTube で消した動画など。ほかの動画は続ける
                failed += 1
                print(f"再生リスト「{key}」に {vid} を足せなかった:", str(e)[:200])
    print(f"再生リスト：全部で {len(mine)} 個。新しく作った {made or 'なし'}、足した動画 {added}、失敗 {failed}")
    return 1 if failed else 0


def cmd_retire(tok):
    """retired/*.json の動画を非公開にする（動画は消さない。元に戻せる）。結果を読み直して確かめ、private_at を記録する。"""
    recs = {p: json.load(open(p, encoding="utf-8")) for p in sorted(glob.glob(os.path.join(QUEUE, "retired", "*.json")))}
    recs = {p: r for p, r in recs.items() if not r.get("private_at")}
    if not recs:
        print("非公開にするものはありません")
        return 0
    live = {json.load(open(p, encoding="utf-8")).get("id") for p in glob.glob(os.path.join(QUEUE, "done", "*.json"))}
    bad = 0
    for p, r in recs.items():
        if r["id"] in live:
            raise SystemExit(f"{r['id']} は done にもあります。止めます")
        items = get(tok, "videos", part="status", id=r["id"]).get("items", [])
        if not items:
            print(f"{r['id']}: 見つかりません")
            bad += 1
            continue
        old = items[0]["status"]
        fine = lambda st: st["privacyStatus"] == "private" and not st.get("publishAt")
        keep = {k: old[k] for k in ("embeddable", "license", "publicStatsViewable", "selfDeclaredMadeForKids", "containsSyntheticMedia") if k in old}
        now = old
        if not fine(old):
            now = http("PUT", f"{API}/videos?part=status", json.dumps({"id": r["id"], "status": {**keep, "privacyStatus": "private"}}).encode(),
                       {"Authorization": f"Bearer {tok}", "Content-Type": "application/json; charset=UTF-8"})["status"]
            for _ in range(6):   # 書きかえた直後は、古い状態が返ることがあるので、待って読み直す
                time.sleep(10)
                now = get(tok, "videos", part="status", id=r["id"])["items"][0]["status"]
                if fine(now):
                    break
        ok = fine(now)
        print(f"{r['id']}: {old['privacyStatus']}（予約 {old.get('publishAt', 'なし')}）→ {now['privacyStatus']}（予約 {now.get('publishAt', 'なし')}）{'OK' if ok else '失敗'}")
        if ok:
            r["private_at"] = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            json.dump(r, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        else:
            bad += 1
    return 1 if bad else 0


def picks(now, force=0):
    """今日これから上げる予定（列の前から、今日のこりの本数だけ）。force は本数を決めてためすとき。"""
    done_dir = os.path.join(QUEUE, "done")
    recs = [json.load(open(p, encoding="utf-8")) for p in glob.glob(os.path.join(done_dir, "*.json"))]
    today = now.astimezone(JST).date()
    left = force or len(HOURS) - sum(parse(r["uploaded_at"]).astimezone(JST).date() == today for r in recs if r.get("uploaded_at"))
    wait = [p for p in sorted(glob.glob(os.path.join(QUEUE, "*.json")), key=lambda p: int(os.path.basename(p).split("-")[0]))   # 番号の順（100本をこえても順番どおり）
            if not os.path.exists(os.path.join(done_dir, os.path.basename(p)))]
    return wait[:max(0, left)], max((parse(r["publish_at"]) for r in recs), default=None)


def cmd_next(mode):
    """組み立てる動画の id を GitHub Actions に渡す。上げない日（PAUSE・鍵なし・今日の分は終わり）は空。film は上げずに4本だけ組み立てる。"""
    stop = mode != "film" and (mode != "upload" or os.path.exists(os.path.join(QUEUE, "PAUSE")) or not os.environ.get("YT_REFRESH_TOKEN"))
    paths = [] if stop else picks(dt.datetime.now(dt.timezone.utc), len(HOURS) if mode == "film" else 0)[0]
    ids = [json.load(open(p, encoding="utf-8"))["short"] for p in paths]
    print("ids=" + json.dumps(ids))
    return 0


def cmd_upload(tok):
    if os.path.exists(os.path.join(QUEUE, "PAUSE")):
        print("youtube-queue/PAUSE があるので、動画は上げません（作り直し中）")
        return 0
    done_dir = os.path.join(QUEUE, "done")
    os.makedirs(done_dir, exist_ok=True)
    now = dt.datetime.now(dt.timezone.utc)
    todo, last = picks(now)
    if not todo:
        print(f"上げるものはありません（今日の{len(HOURS)}本は終わり、または列が空）")
        return 0
    missing = 0
    for path in todo:
        name = os.path.basename(path)
        q = json.load(open(path, encoding="utf-8"))
        if not os.path.exists(os.path.join(ROOT, q["video"])):
            print(f"{name}: 動画を組み立てられていないので、とばします（次の日にもう一度）")
            missing += 1
            continue
        when = parse(q["publish_at"]) if q.get("publish_at") else next_slot(now, last)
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
        last = when
    return 1 if missing else 0


def history_line(out):
    at = parse(out["updated_at"])
    pub = [(v, parse(v.get("publish_at") or v["published_at"])) for v in out["videos"] if v["privacy"] == "public"]
    return json.dumps({"date": at.astimezone(JST).strftime("%Y-%m-%d"), "at": out["updated_at"], "subs": out["subscribers"], "views": sum(v["views"] for v, _ in pub),
                       "n": len(pub), "v": {v["id"]: v["views"] for v, t in pub if at - t < dt.timedelta(days=14)}}, ensure_ascii=False, separators=(",", ":"))


def cmd_channel(tok):
    """channel/page.json（説明・キーワード）と channel/banner.jpg を、チャンネルのページに入れる。ほかの設定は読んだまま返す（渡さない項目は消えるため）。"""
    d = os.path.join(ROOT, "channel")
    page = json.load(open(os.path.join(d, "page.json"), encoding="utf-8"))
    read = lambda: get(tok, "channels", part="brandingSettings", mine="true")["items"][0]
    ch = read()
    before = os.path.join(d, "before.json")
    if not os.path.exists(before):   # いちばん最初の内容だけを残す（元に戻すとき用）
        json.dump(ch["brandingSettings"], open(before, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    bs = {"channel": {**ch["brandingSettings"].get("channel", {}), "description": page["description"], "keywords": page["keywords"]}}
    if ch["brandingSettings"].get("image"):
        bs["image"] = dict(ch["brandingSettings"]["image"])
    img = os.path.join(d, "banner.jpg")
    if os.path.exists(img):
        up = http("POST", "https://www.googleapis.com/upload/youtube/v3/channelBanners/insert?uploadType=media", open(img, "rb").read(),
                  {"Authorization": f"Bearer {tok}", "Content-Type": "image/jpeg"})
        bs["image"] = {**bs.get("image", {}), "bannerExternalUrl": up["url"]}
    http("PUT", f"{API}/channels?part=brandingSettings", json.dumps({"id": ch["id"], "brandingSettings": bs}).encode(),
         {"Authorization": f"Bearer {tok}", "Content-Type": "application/json; charset=UTF-8"})
    for _ in range(6):   # 書きかえた直後は古い内容が返ることがある
        time.sleep(10)
        now = read()["brandingSettings"]
        same = lambda k: now.get("channel", {}).get(k, "").replace('"', "") == page[k].replace('"', "")   # いらない「"」は YouTube が外して返す
        ok = {k: same(k) for k in ("description", "keywords")}
        ok["banner"] = not os.path.exists(img) or bool(now.get("image", {}).get("bannerExternalUrl"))
        kept = {k: v for k, v in ch["brandingSettings"].get("channel", {}).items() if k not in page and now["channel"].get(k) != v}
        if all(ok.values()) and not kept:
            break
    print("チャンネルのページ：", ok, "／変わってしまったほかの設定：", kept or "なし")
    return 0 if all(ok.values()) and not kept else 1


def cmd_stats(tok):
    """チャンネルの全部の動画の数字（再生・高評価・コメント）を youtube-stats.json に書く。読むだけ。"""
    ch = get(tok, "channels", part="contentDetails,statistics", mine="true")["items"][0]
    plist = ch["contentDetails"]["relatedPlaylists"]["uploads"]
    ids = [i["contentDetails"]["videoId"] for i in list_all(tok, "playlistItems", part="contentDetails", playlistId=plist)][:500]
    rows = []
    for i in range(0, len(ids), 50):
        r = get(tok, "videos", part="snippet,statistics,status", id=",".join(ids[i:i + 50]))
        for v in r.get("items", []):
            st = v.get("statistics", {})
            rows.append({"id": v["id"], "title": v["snippet"]["title"], "published_at": v["snippet"]["publishedAt"],
                         "privacy": v["status"]["privacyStatus"], "publish_at": v["status"].get("publishAt"),
                         "views": int(st.get("viewCount", 0)), "likes": int(st.get("likeCount", 0)),
                         "comments": int(st.get("commentCount", 0))})
    out = {"updated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
           "subscribers": int(ch["statistics"].get("subscriberCount", 0)), "videos": rows}
    json.dump(out, open(os.path.join(ROOT, "youtube-stats.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    # 日ごとの記録（1日1行。v は公開から14日以内の動画の再生）。ためしの効きめを、公開からの日数をそろえて比べるため
    hist = os.path.join(ROOT, "youtube-history.jsonl")
    old = [x for x in open(hist, encoding="utf-8").read().splitlines() if x] if os.path.exists(hist) else []
    line = history_line(out)
    day = json.loads(line)["date"]
    old = [x for x in old if json.loads(x)["date"] != day] + [line]
    with open(hist, "w", encoding="utf-8") as f:
        f.write("\n".join(old) + "\n")
    print(f"数字を書きました：動画 {len(rows)} 本・登録者 {out['subscribers']} 人")
    return 0


def main(argv):
    mode = (argv[:1] or ["upload"])[0]
    if mode == "next":
        return cmd_next(argv[1] if len(argv) > 1 else "upload")
    cmds = {"upload": cmd_upload, "check": cmd_check, "comments": cmd_comments, "reply": cmd_reply, "playlists": cmd_playlists, "retire": cmd_retire, "stats": cmd_stats, "channel": cmd_channel}
    if mode not in cmds:
        raise SystemExit(f"知らない動かし方です: {mode}（upload / check / comments / reply / playlists / retire / stats / channel）")
    for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"):
        if not os.environ.get(k):
            print("鍵がまだないので何もしません（GitHub の Secrets に " + k + " がありません）")
            return 0
    tok = token()
    if mode != "upload":
        return cmds[mode](tok)
    # 毎朝：返信を出す → 動画を予約 → コメントを集める → 再生リスト → 数字（動画のほかで失敗しても、動画の予約は止めない）
    for step in (cmd_reply, cmd_upload, cmd_comments, cmd_playlists, cmd_stats):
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
