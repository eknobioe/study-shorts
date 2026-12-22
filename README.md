# 勉強ショート

ショート動画のように、スライドを1枚ずつ見て覚える、中1〜高3向けの勉強アプリです。学年を選べます。単元ごとに、最後にクイズがあります。

- 開き方：`index.html` をブラウザで開く（公開後は GitHub Pages のページから開けます）
- 音声：VOICEVOX:No.7／Kokoro-82M（Apache-2.0、英語の部分）
- 作り方・音声の作り直しは、元のリポジトリの `projects/study-shorts/` で行い、ここには完成したファイルだけを置きます

## ショート動画

アプリの1つの単元を1本の縦動画（1080x1920・40〜50秒前後）にして、YouTube ショートに毎日2本（18時と21時）、予約で上げます。

- 動画：`videos/<パックid>.mp4`。作り方は元のリポジトリの `projects/study-shorts/video/make_video.py`
- 投稿の予定：`youtube-queue/<番号>-<id>.json`（中1〜高3と教科をまぜた順）。日付は入れず、動かした日から順に、日本時間 18:00 公開の予約で上げます
- 自動で上げる仕組み：`.github/workflows/youtube.yml`（毎朝 7:00 日本時間。手で動かすときは Actions の「YouTube」で `upload` か、鍵の確認だけの `check`）。上げた記録は `youtube-queue/done/` に残ります
- 鍵（Secrets の `YT_CLIENT_ID`・`YT_CLIENT_SECRET`・`YT_REFRESH_TOKEN`）は登録ずみです
