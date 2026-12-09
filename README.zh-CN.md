# Fetchly

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md)

免费开源的 Mac 应用：把链接背后的视频保存为 MP4 或 MP3。

**[下载 Fetchly.dmg](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14+，Apple 芯片 · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## 功能

- **粘贴链接**：由 [yt-dlp](https://github.com/yt-dlp/yt-dlp) 解析（支持 1,800+ 网站），选择分辨率或只要 MP3。也支持 M4A 音频、整个播放列表或频道，以及一次粘贴多条链接。
- **打开网页**：视频要播放或登录后才出现的页面，用内置浏览器打开，自动捕获 HLS/DASH 流。
- **到处都能播的 MP4**：H.264 + AAC，QuickTime 和 iPhone 直接打开。字幕可以嵌入文件。
- **下载队列**：多个同时下载，可暂停、续传，退出后也能接着下。菜单栏会显示还剩几个。
- **账号登录**：在内置浏览器登录，或使用 Safari、Chrome、Firefox 等浏览器的 Cookie。
- **只在本地运行**：没有服务器、无需注册、不追踪。支持 13 种语言和深浅色。
- **自动更新**：yt-dlp 每天更新，App 本身通过签名的 Sparkle 更新。

受 DRM 保护的视频（Netflix、Disney+ 等）无法保存。

## 首次打开

GitHub 正式发布流程会使用 Developer ID 签名 Fetchly，并在磁盘映像通过 Apple 公证后才发布。

1. 打开从上方链接下载的 `Fetchly.dmg`。
2. 将 Fetchly 拖入「应用程序」文件夹，再从该文件夹打开。

需要用到 yt-dlp、QuickJS 或 ffmpeg 时，Fetchly 会先征求同意，再将工具下载到 `~/Library/Application Support/Fetchly/bin`。运行工具前会核对下载文件的 SHA-256 校验和。

## 开发

见 [CONTRIBUTING.md](CONTRIBUTING.md)。架构说明：[AGENTS.md](AGENTS.md)。安全问题：[SECURITY.md](SECURITY.md)。

## 许可与免责声明

[GPL-3.0](LICENSE)。yt-dlp、ffmpeg 和 QuickJS 各自遵循其许可证，从上游下载，本仓库不分发。

请只下载你有权保存的视频。使用方式由你自行负责；未经许可下载受版权保护的内容可能违反法律及网站条款。Fetchly 不绕过 DRM，不托管或分发任何视频，与 YouTube、Google 及其他网站均无关联。本软件按“原样”提供，不附带任何担保。
