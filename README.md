# スキマ勉強ショート

先生（ねこ）と生徒（ペンギン）の会話を1本30秒くらい見て、3択クイズに答える、中1〜高3向けの勉強アプリです。無料で、登録も広告もありません。記録は、その端末の中だけに残ります。

- 開く：https://eknobioe.github.io/study-shorts/ （学年つき `?g=j1`〜`h3`、1本を直接 `&s=en-01`）
- 音声：VOICEVOX:四国めたん／VOICEVOX:白上虎太郎／Kokoro-82M（Apache-2.0。英語の読み上げ）
- 使っているもの：three.js（MIT）、Noto Emoji（Apache-2.0）、svgmoji（MIT）、M PLUS Rounded 1c（SIL OFL 1.1）、world-atlas（ISC）
- 作り方・直し方は、元のリポジトリの `projects/study-shorts/` にあります。ここのファイルは `refill.sh` が写すので、直接は直しません（`.github/` と `youtube-queue/` の記録は別）

## ショート動画（YouTube）

アプリと同じ絵と声から、縦の動画（1080x1920）を毎朝自動で組み立てて、予約で上げます。

- 本数：1日4本（英語・数学・理科・社会を1本ずつ）。公開は 18:00・20:00・21:00・22:00（夕方〜夜。2026-12-23 変更）
- 仕組み：`.github/workflows/youtube.yml`（毎朝 7:00）。組み立ては `video/film.js`、上げるのは `.github/scripts/yt_upload.py`。動画のファイルはリポジトリに残しません
- 予定：`youtube-queue/<番号>-<id>.json`。上げた記録は `youtube-queue/done/`。非公開にした前の動画の記録は `youtube-queue/retired/`
- 再生リスト：学年と教科ごとに、公開ずみが3本たまったら自動で作り、そのあとも自動で足します
- 止めたいとき：`youtube-queue/PAUSE` という空のファイルを置く（消すと再開）
- 手で動かす：Actions の「YouTube」で、`upload`（毎朝と同じ）、`film`（組み立てるだけ）、`check`（鍵の確認）、`playlists`（再生リストだけ）など
