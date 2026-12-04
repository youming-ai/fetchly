# Fetchly

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md)

免費開源的 Mac 應用程式：把連結背後的影片儲存為 MP4 或 MP3。

**[下載 Fetchly.dmg](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14 以上，Apple 晶片 · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## 功能

- **貼上連結**：由 [yt-dlp](https://github.com/yt-dlp/yt-dlp) 解析（支援 1,800+ 個網站），選擇解析度或只要 MP3。也支援 M4A 音訊、整個播放清單或頻道，以及一次貼上多個連結。
- **開啟網頁**：影片要播放或登入後才出現的頁面，用內建瀏覽器開啟，自動擷取 HLS/DASH 串流。
- **到處都能播的 MP4**：H.264 + AAC，QuickTime 和 iPhone 直接開啟。字幕可以嵌入檔案。
- **下載佇列**：多個同時下載，可暫停、續傳，結束 App 後也能接著下。選單列會顯示還剩幾個。
- **帳號登入**：在內建瀏覽器登入，或使用 Safari、Chrome、Firefox 等瀏覽器的 Cookie。
- **只在本機執行**：沒有伺服器、免註冊、不追蹤。支援 13 種語言與深淺色。
- **自動更新**：yt-dlp 每天更新，App 本身透過簽署的 Sparkle 更新。

受 DRM 保護的影片（Netflix、Disney+ 等）無法儲存。

## 首次開啟

Fetchly 未經 Apple 公證，macOS 會攔截一次：

1. 開啟 `Fetchly.dmg`，把 Fetchly 拖進「應用程式」並開啟。
2. 系統設定 → 隱私權與安全性 → **強制打開**。

之後 Fetchly 會先徵求同意，再把所需工具（yt-dlp、QuickJS、ffmpeg，共約 110 MB）下載到 `~/Library/Application Support/Fetchly/bin`，每個檔案都核對 SHA-256 後才執行。

## 開發

見 [CONTRIBUTING.md](CONTRIBUTING.md)。架構說明：[AGENTS.md](AGENTS.md)。安全問題：[SECURITY.md](SECURITY.md)。

## 授權與免責聲明

[GPL-3.0](LICENSE)。yt-dlp、ffmpeg 和 QuickJS 各自遵循其授權，從上游下載，本儲存庫不散布。

請只下載你有權保存的影片。使用方式由你自行負責；未經許可下載受著作權保護的內容可能違反法律及網站條款。Fetchly 不規避 DRM，不託管或散布任何影片，與 YouTube、Google 及其他網站均無關聯。本軟體依「現狀」提供，不附帶任何擔保。
