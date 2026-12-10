# Repository Guidelines

Fetchly is a free, open-source **macOS app** that downloads video with [yt-dlp](https://github.com/yt-dlp/yt-dlp), plus a static landing page. Every download runs on the user's Mac; there is no server.

## Layout

| Path | Role |
|---|---|
| `macos/Sources/FetchlyCore/` | No SwiftUI, `Sendable`, tested. `Tools.swift`: install yt-dlp + QuickJS (`.engine`) and ffmpeg + ffprobe (`.ffmpeg`) into `~/Library/Application Support/Fetchly/bin` after a prompt, SHA-256 checked; yt-dlp re-downloaded daily when its release hash changes. `ProcessRunner.swift`: `ChildProcess` (own process group, SIGTERM→SIGKILL, optional time limit). `Media.swift`: `yt-dlp -J` → `MediaInfo` and per-resolution `Choice`s. `YtDlp.swift`: `Engine.probe`, `DownloadRun`, progress parsing, cookie browsers. |
| `macos/Sources/Fetchly/` | SwiftUI. `Store.swift` (`@MainActor @Observable`: tools, probe, queue, pause/resume, `downloads.json`), `Browser.swift` (built-in browser + stream sniffer), `Views.swift` (window, sidebar, cards, Settings, menus). |
| `macos/Resources/<lang>.lproj/` | 13 locales; `en.lproj` is the key set, `check-localizations.sh` enforces it. |
| `macos/scripts/` | `bundle.sh` (arm64 `.app` + `.dmg`, hardened runtime; releases sign with the Developer ID set in `SIGNING_IDENTITY`, PRs and local builds with `Fetchly Self-Signed`), `self-sign.sh` (make the self-signed identity), `import-signing-identity.sh` (CI: import the Developer ID .p12), `appcast.sh` (EdDSA-signed `appcast.xml`). |
| `packages/web/` | TanStack Start, prerendered to one page (`routes/index.tsx`), 13 locales in `src/i18n/locales` (`Messages = typeof en`). Static assets on the Worker `fetchly` at `fetchly.um1ng.me` (`cloudflare.config.ts`; URL in `.env.production`). |

## How a download works

1. `Engine.probe` runs `yt-dlp -J --no-playlist --flat-playlist` (90 s limit). A video gets one choice per height (max 8), a `Best` fallback, then MP3. A playlist or channel (first 500 entries; a channel home takes its first tab) gets `playlistChoices` (Best, a `res:` cap, MP3) and is queued into a folder named after it; a one-video playlist is read again as that video. Several links pasted together are read four at a time into one list that goes straight into the download folder.
2. Video choices sort for H.264/AAC and remux to MP4: the default AV1/VP9 + Opus merge does not play in QuickTime. With Embed subtitles on, video choices get `--embed-subs --sub-langs` (the Mac's languages and English) when queued.
3. `DownloadRun` writes partials to `Application Support/partials/<job id>`, reports progress through a `[fetchly] ` template and the file through `--print after_move:`. Success is that file existing, never the exit status.
4. Pause stops the process group; resume reruns the same command and continues the `.part` files. At launch, running jobs come back paused.
5. Browse: a persistent `WKWebView` with a fixed Safari UA; an injected script reports HLS/DASH manifests, `<video>` sources and DRM. Downloading a stream exports the page's cookies to its own jar (mode 600, deleted with the job) and passes `--cookies`, `--referer` and the same UA.

## Updates and releases

`SUFeedURL` points at `releases/latest/download/appcast.xml`. Every merge to `main` that touches `macos/**` or the workflow makes `.github/workflows/macos.yml` release the next patch version (a pushed `v*` tag releases that exact version, for a minor or major bump): it builds with the `release` environment (`SPARKLE_PRIVATE_KEY`, `SIGNING_P12_BASE64`, `SIGNING_P12_PASSWORD`, `APPLE_ID`, `APPLE_APP_PASSWORD`, `APPLE_TEAM_ID`; only `main` and `v*` tags may use it), notarizes and staples the dmg, then publishes `Fetchly.dmg` and `appcast.xml`. Every release uses the same Developer ID certificate (its SHA-1 is checked in the workflow) so Full Disk Access survives updates. The `SUPublicEDKey` in `Info.plist` and the secret must stay paired.

The website is deployed by hand from `main`: `bun run build:web && bash scripts/deploy-web.sh`.

## Commands

```bash
cd macos && swift test && swift run Fetchly
VERSION=1.2.3 macos/scripts/bundle.sh
bun install && bun dev                      # :5173
bun run check && bun run typecheck && bun run build   # never bare `bun build`
```

> With only the Command Line Tools and the macOS 27 SDK, build with `SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk`; `swift test` also needs `-Xswiftc -plugin-path -Xswiftc /Library/Developer/CommandLineTools/usr/lib/swift/host/plugins/testing`.

## Conventions

- **Swift**: tabs, strict concurrency, no warnings. Child processes go through `ChildProcess`, never `Process`. Colors use the adaptive `Brand.ink`/`surface`/`stroke`. UI strings go into every locale; interpolate with `String(format: String(localized: "…"), …)`.
- **Tools are downloaded, not bundled, and only after the user agrees.** New tools need a checksum source, or a URL + SHA-256 pinned in `Tools.swift`.
- **README**: `README.md` is the source; the 12 `README.<locale>.md` translations follow it, with the same language switcher on line 3.
- **Web**: Biome (tabs, width 100, double quotes). Components render without `window`/`document`. No analytics or error-reporting scripts. New copy goes into `en.ts` first.
- **Brand**: the violet fox in `packages/web/public/logo.svg`; `swift scripts/brand-assets.swift` regenerates the PNGs and `macos/AppIcon.png`.
- **Clean cutover**: delete old paths; no shims or commented-out code.
- Bun is pinned in `packageManager` and `.bun-version`; `bun.lock` is committed.
- AI-assisted commits carry a `Co-Authored-By: Claude` trailer. Never `--no-verify`.

## Definition of Done

- App: `swift test` passes, no build warnings, tried in the running app on a real link.
- Web: check, typecheck and build pass; UI changes checked in a browser.

## Avoid without discussion

A server or SSR runtime; Swift packages beyond Sparkle; bundling yt-dlp; running a tool before its checksum matched; parsing yt-dlp's human-readable output.
