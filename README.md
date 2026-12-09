# Fetchly

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md)

[![CI](https://github.com/youming-ai/fetchly/actions/workflows/ci.yml/badge.svg)](https://github.com/youming-ai/fetchly/actions/workflows/ci.yml) [![License: GPL v3](https://img.shields.io/badge/License-GPL%20v3-blue.svg)](LICENSE)

A free, open-source Mac app that saves the video behind a link as MP4 or MP3.

**[Download Fetchly.dmg](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14+, Apple silicon · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## Features

- **Paste a link**: [yt-dlp](https://github.com/yt-dlp/yt-dlp) reads it (1,800+ sites); pick a resolution, or MP3. Also M4A audio, whole playlists and channels, or several links pasted at once.
- **Open the page**: for a page that only shows its video after playback or sign-in, the built-in browser catches the HLS/DASH stream.
- **MP4 that plays everywhere**: H.264 + AAC, opens in QuickTime and on iPhone. Subtitles can be embedded in the file.
- **Queue**: several downloads at once; pause, resume, survives quitting. The menu bar shows how many are left.
- **Sign-ins**: use the built-in browser, or cookies from Safari, Chrome, Firefox and others.
- **Local only**: no server, no account, no tracking. 13 languages, light and dark.
- **Updates itself**: yt-dlp daily, the app via signed Sparkle updates.

DRM-protected streams (Netflix, Disney+, …) cannot be saved.

## First launch

The official GitHub release workflow signs Fetchly with a Developer ID and notarizes the disk image with Apple before publishing it.

1. Open `Fetchly.dmg` from the download link above.
2. Drag Fetchly to Applications, then open it from there.

When a tool is needed, Fetchly asks before downloading it (yt-dlp, QuickJS, or ffmpeg) to `~/Library/Application Support/Fetchly/bin`. It checks each download against its SHA-256 checksum before running it.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md). Architecture: [AGENTS.md](AGENTS.md). Security: [SECURITY.md](SECURITY.md).

## License and disclaimer

[GPL-3.0](LICENSE). yt-dlp, ffmpeg and QuickJS keep their own licenses and are downloaded from upstream, not redistributed here.

Only download video you have the right to keep. You are responsible for how you use Fetchly; downloading copyrighted material without permission may break the law and the site's terms. Fetchly does not circumvent DRM, does not host or distribute video, and is not affiliated with YouTube, Google or any other site. Provided "as is", without warranty.
