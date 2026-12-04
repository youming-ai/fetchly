# Fetchly

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md)

リンク先の動画を MP4 または MP3 で保存する、無料・オープンソースの Mac アプリです。

**[Fetchly.dmg をダウンロード](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14 以降、Apple シリコン · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## 機能

- **リンクを貼り付け**：[yt-dlp](https://github.com/yt-dlp/yt-dlp) が解析（1,800 以上のサイトに対応）。解像度または MP3 を選択。M4A 音声、再生リストやチャンネル丸ごと、複数リンクの同時貼り付けにも対応。
- **ページを開く**：再生やログイン後にしか動画が現れないページは、内蔵ブラウザで HLS/DASH ストリームを検出。
- **どこでも再生できる MP4**：H.264 + AAC。QuickTime や iPhone でそのまま開けます。字幕をファイルに埋め込めます。
- **キュー**：複数同時ダウンロード。一時停止・再開でき、終了しても続きから。残りの数はメニューバーに表示されます。
- **ログイン**：内蔵ブラウザでログイン、または Safari・Chrome・Firefox などの Cookie を利用。
- **ローカルのみ**：サーバーなし、登録不要、トラッキングなし。13 言語、ライト／ダーク対応。
- **自動アップデート**：yt-dlp は毎日、アプリは署名付きの Sparkle で更新。

DRM で保護された動画（Netflix、Disney+ など）は保存できません。

## 初回起動

Fetchly は Apple の公証を受けていないため、macOS が一度だけブロックします。

1. `Fetchly.dmg` を開き、Fetchly をアプリケーションへドラッグして起動。
2. システム設定 → プライバシーとセキュリティ → **このまま開く**。

その後 Fetchly は確認を取ってから、必要なツール（yt-dlp、QuickJS、ffmpeg、合計約 110 MB）を `~/Library/Application Support/Fetchly/bin` にダウンロードし、それぞれ SHA-256 を照合してから実行します。

## 開発

[CONTRIBUTING.md](CONTRIBUTING.md) を参照。アーキテクチャ：[AGENTS.md](AGENTS.md)。セキュリティ：[SECURITY.md](SECURITY.md)。

## ライセンスと免責事項

[GPL-3.0](LICENSE)。yt-dlp、ffmpeg、QuickJS はそれぞれのライセンスに従い、上流から直接ダウンロードされます（本リポジトリでは再配布していません）。

保存する権利のある動画だけをダウンロードしてください。利用はご自身の責任です。著作権で保護されたコンテンツを許可なくダウンロードすると、法律やサイトの規約に違反する場合があります。Fetchly は DRM を回避せず、動画のホスティングや配布も行いません。YouTube、Google その他のサイトとは一切関係ありません。本ソフトウェアは「現状のまま」提供され、いかなる保証もありません。
