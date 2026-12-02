# Fetchly

[![CI](https://github.com/youming-ai/fetchly/actions/workflows/ci.yml/badge.svg)](https://github.com/youming-ai/fetchly/actions/workflows/ci.yml) [![macOS app](https://github.com/youming-ai/fetchly/actions/workflows/macos.yml/badge.svg)](https://github.com/youming-ai/fetchly/actions/workflows/macos.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A free, open-source Mac app that saves the video behind any non-DRM link to your
Mac as MP4 or MP3. Paste a video page, a post, or a direct video URL, or open a
page that only reveals its stream after playback in the built-in browser, pick a
resolution, and the video lands directly in your Downloads folder.

**[Download Fetchly.dmg](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** ·
macOS 14 or later, Apple silicon

## Two ways to save any video

1. **Paste any link**: Paste a video page, a post, or a direct video URL. [yt-dlp](https://github.com/yt-dlp/yt-dlp) reads the link, Fetchly lists every resolution it finds, and the video is saved as MP4 — or as audio-only MP3.
2. **Open the page**: When a page only reveals its video after playback, or needs your sign-in, open it in Fetchly's persistent browser. Fetchly sniffs HLS and DASH streams and downloads them with your active login and cookies intact.

Under the hood, yt-dlp covers 1,800+ sites; the built-in browser handles the pages it cannot parse directly.

## Key Features

- **MP4 that plays everywhere**: Saved as H.264 video and AAC audio so files open cleanly in QuickTime, Finder preview, and on iPhone / iPad without codec incompatibilities. Or keep only the audio as MP3.
- **Built-in browser with stream sniffer**: Sniffs media streams from pages yt-dlp cannot parse directly, with your sign-in session preserved.
- **Queue and resume**: Concurrent downloads (two at a time by default). Pause, resume, and survive app restarts. Partial files live in Application Support and never clutter your Downloads folder.
- **Light and dark**: Follow the system appearance, or force Light or Dark in Settings; surfaces, borders and the accent adapt.
- **Multilingual**: The app follows your Mac's language in 13 languages, and the website is localized into the same 13.
- **Account sign-ins**: Download members-only or private videos by signing in via the built-in browser or importing cookies from Safari, Chrome, Firefox, Edge, Brave, etc. (Safari requires Full Disk Access).
- **Private & zero-server**: Videos go straight from the host site to your Mac. No Fetchly proxy server, no tracking, no registration required.
- **Daily automated engine updates**: Fetchly checks and updates yt-dlp daily so it adapts quickly as video platforms evolve.
- **Signed app updates**: Fetchly checks its own GitHub releases once a day and installs a newer version in place. Every update is verified against Sparkle's EdDSA key before it runs.
- **Verified on-demand tools**: Fetchly bundles no binaries; it downloads yt-dlp, QuickJS, ffmpeg and ffprobe on first need and verifies each file against SHA-256 before running.

> Note: Copy-protected DRM streams (such as Netflix or Disney+) remain encrypted and cannot be downloaded. Fetchly alerts you when a page uses DRM.

## First launch

Fetchly is not notarized by Apple (there is no paid developer account behind it),
so macOS blocks the first launch:

1. Open `Fetchly.dmg` and drag Fetchly to Applications.
2. Open Fetchly once; macOS refuses.
3. System Settings → Privacy & Security → **Open Anyway**.

Fetchly then asks before it downloads each tool, when the tool is first needed:
yt-dlp (with QuickJS) to read links, ffmpeg (with ffprobe) when you first save a
video. They go into `~/Library/Application Support/Fetchly/bin` (about 110 MB in
all) and each is checked against a SHA-256 before it runs:

| Tool | Source | Checked against |
|---|---|---|
| yt-dlp | `yt-dlp/yt-dlp` latest release, `yt-dlp_macos.zip` (unpacked, starts faster than the one-file build) | the release's `SHA2-256SUMS`; checked daily and downloaded again when a new release is out |
| ffmpeg, ffprobe | [martin-riedl.de](https://ffmpeg.martin-riedl.de) 9.0.2 builds | hashes pinned in `macos/Sources/FetchlyCore/Tools.swift` |
| QuickJS | `quickjs-ng/quickjs` v0.18.0, `qjs-darwin-arm64` | hash pinned in `Tools.swift`; yt-dlp needs a JavaScript runtime for YouTube |

## How it works

The app has no server and runs yt-dlp on your Mac: it reads the link
(`yt-dlp -J`), lists one choice per resolution, and downloads with H.264/AAC
preferred and the result remuxed to MP4. Downloads run as child processes in their
own process group, so pausing stops yt-dlp and the ffmpeg it started; resuming
continues the `.part` files. See [`AGENTS.md`](AGENTS.md) for the full architecture.

## Repository

| Path | What |
|---|---|
| `macos/` | The app: SwiftPM package, SwiftUI, 13 localizations. Sparkle 2 is the only dependency, used for self-updates. `FetchlyCore` holds tool provisioning, the yt-dlp process and format logic; `Fetchly` is the UI. |
| `packages/web/` | The website: one prerendered landing page (13 languages) with the download link, served from a Cloudflare Worker. |
| `scripts/` | Brand asset rendering and the website deploy guard. |

## Development

### Build the app

Needs macOS 14+ on Apple silicon and the Swift 6 toolchain (Xcode 16+, or the
Command Line Tools).

```bash
cd macos
swift test                         # FetchlyCore tests
swift run Fetchly                   # run from source
scripts/self-sign.sh               # once: the identity bundle.sh signs with
VERSION=1.0.0 scripts/bundle.sh    # dist/Fetchly.app + dist/Fetchly.dmg (Apple silicon, self-signed)
```

With only the Command Line Tools on the macOS 27 SDK, SwiftUI's `@State` macro
plugin is missing; build against the 26.x SDK instead:
`SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk swift build`.

### Website

```bash
bun install          # also installs the git hooks (lefthook)
bun dev              # http://localhost:5173
bun run check        # Biome
bun run typecheck
bun run build        # packages/web/dist/client
```

### Release (maintainers)

Push a `v1.2.3` tag. `.github/workflows/macos.yml` tests, builds `Fetchly.dmg`,
generates and EdDSA-signs `appcast.xml`, and publishes both as that GitHub
release. The website links to `releases/latest/download/Fetchly.dmg`, and the app
reads `releases/latest/download/appcast.xml` to update itself.

The workflow needs three repository secrets:

| Secret | What |
|---|---|
| `SPARKLE_PRIVATE_KEY` | Sparkle EdDSA private key, paired with `SUPublicEDKey` in `macos/Info.plist` |
| `SIGNING_P12_BASE64`, `SIGNING_P12_PASSWORD` | The `Fetchly Self-Signed` identity, exported from Keychain Access as a `.p12` |

The app is signed with that stable self-signed identity, not ad-hoc, so macOS
keeps the app's Full Disk Access grant (needed for Safari cookies) across
updates. Make it once with `macos/scripts/self-sign.sh`, then:

```bash
gh secret set SIGNING_P12_BASE64 --body "$(base64 -i Fetchly.p12)"
gh secret set SIGNING_P12_PASSWORD
```

Cloudflare Workers Builds deploys the website on push to `main`
(`bun run build:web`, then `bash scripts/deploy-web.sh`).

## Contributing

Bug reports and pull requests are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md).
Report security issues privately as described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE). Fetchly is a front end for yt-dlp, ffmpeg and QuickJS, which keep
their own licenses and are downloaded from the sources listed above, not
redistributed here.

## Disclaimer

Fetchly is a tool for saving video you are allowed to keep: your own uploads,
public-domain and Creative Commons works, or content whose owner permits
downloading. You are responsible for how you use it. Downloading copyrighted
material without permission may break copyright law where you live and the terms
of the site that hosts it.

Fetchly does not circumvent DRM or any other technical protection, and it does not
host, index or distribute any video. It is not affiliated with, endorsed by or
sponsored by YouTube, Google or any other site it can read. All trademarks belong
to their owners.

The software is provided "as is", without warranty of any kind; see [LICENSE](LICENSE).
