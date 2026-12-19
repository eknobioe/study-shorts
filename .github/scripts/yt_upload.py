"""YouTube に、YouTube Data API（無料）で毎日1本、予約で上げる。GitHub Actions（.github/workflows/youtube.yml）が動かす。

  python3 .github/scripts/yt_upload.py upload   # youtube-queue/*.json の次の1本を「予約」で上げる（1日1本）
  python3 .github/scripts/yt_upload.py check    # 鍵が正しいか、どのチャンネルにつながっているかを表示するだけ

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


def cmd_check(tok):
    r = http("GET", f"{API}/channels?" + urllib.parse.urlencode({"part": "snippet,statistics", "mine": "true"}),
             headers={"Authorization": f"Bearer {tok}"})
    ch = r["items"][0]
    print("つながったチャンネル:", ch["snippet"]["title"], "/ 登録者", ch["statistics"].get("subscriberCount"),
          "/ 動画", ch["statistics"].get("videoCount"))
    return 0


def cmd_upload(tok):
    done_dir = os.path.join(QUEUE, "done")
    os.makedirs(done_dir, exist_ok=True)
    now = dt.datetime.now(dt.timezone.utc)
    records = [json.load(open(p, encoding="utf-8")) for p in glob.glob(os.path.join(done_dir, "*.json"))]
    if any(r.get("uploaded_at", "")[:10] == now.strftime("%Y-%m-%d") for r in records):
        print("今日はもう1本上げているので、何もしません（1日1本）")
        return 0
    last = max((parse(r["publish_at"]) for r in records), default=None)
    for path in sorted(glob.glob(os.path.join(QUEUE, "*.json"))):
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
    cmds = {"upload": cmd_upload, "check": cmd_check}
    if mode not in cmds:
        raise SystemExit(f"知らない動かし方です: {mode}（upload / check）")
    for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"):
        if not os.environ.get(k):
            print("鍵がまだないので何もしません（GitHub の Secrets に " + k + " がありません）")
            return 0
    return cmds[mode](token())


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
