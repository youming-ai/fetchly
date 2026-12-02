# Repository Guidelines

Fetchly is a free, open-source **macOS app** that downloads video from any site [yt-dlp](https://github.com/yt-dlp/yt-dlp) supports, plus a static landing page with the download link. Every video download runs on the user's Mac. There is no server-side download pipeline.

## Layout

| Path | Role |
|---|---|
| `macos/` | SwiftPM package (`swift-tools-version: 6.0`, macOS 14+, Swift 6 language mode; Sparkle 2 is the only third-party package, for self-updates). |
| `macos/Sources/FetchlyCore/` | No SwiftUI. `Tools.swift` (two `Component`s the user installs from a prompt when first needed: `.engine` = yt-dlp + QuickJS before the first link, `.ffmpeg` = ffmpeg + ffprobe once a download is queued; download + SHA-256 check of yt-dlp (unpacked `yt-dlp_macos.zip`), ffmpeg, ffprobe and QuickJS into `~/Library/Application Support/Fetchly/bin`; once a day, before any download starts, yt-dlp is downloaded again when its release hash changed, because the unpacked build cannot `yt-dlp -U`), `ProcessRunner.swift` (`ChildProcess`: `posix_spawn` in its own process group, line streams, group SIGTERM→SIGKILL; `run` takes an optional time limit, which `Engine.probe` sets to 90 s so a page yt-dlp cannot parse stops instead of spinning), `Media.swift` (`yt-dlp -J` → `MediaInfo` and per-resolution `Choice`s), `YtDlp.swift` (`Engine.probe`, `DownloadRun`, progress template parsing, cookie browsers). |
|`macos/Sources/Fetchly/`|SwiftUI. `Store.swift` (`@Observable` main-actor store: tool setup, probe, job queue, pause/resume, persistence to `downloads.json`), `Browser.swift` (built-in browser and stream sniffer, see below), `Views.swift` (window with a sidebar: downloads as a card grid filtered by All / In Progress / Finished, link bar, first-run guide before yt-dlp exists, install cards, quality picker, a Downloads menu with keyboard shortcuts; Settings page with concurrency, components, versions, a manual yt-dlp update, and Sparkle update settings; Check for Updates in the app menu; Help menu pointing at the README and the issue tracker).|
| `macos/Tests/FetchlyCoreTests/` | Swift Testing (`import Testing`). |
| `macos/Resources/<lang>.lproj/Localizable.strings` | The app UI in 13 languages. `bundle.sh` copies each `.lproj` into `Contents/Resources`, and `Info.plist` lists them in `CFBundleLocalizations`. `en.lproj` is the key set every locale must match. |
| `macos/scripts/bundle.sh` | `Fetchly.app` for Apple silicon only (arm64; Intel is not supported), icon from `macos/AppIcon.png`, signs `Sparkle.framework` and the app with the stable self-signed `Fetchly Self-Signed` identity, `Fetchly.dmg`. |
| `macos/scripts/self-sign.sh` / `import-signing-identity.sh` | Creates that identity in the login keychain (once per Mac), or imports it from the CI secrets into a throwaway keychain. Every build and release uses the same certificate so the app's designated requirement — and the user's Full Disk Access grant — survives updates. |
| `macos/scripts/appcast.sh` | Generates and EdDSA-signs `dist/appcast.xml` for a release tag, with release notes from git and the DMG URL under that tag. |
| `packages/web/` | TanStack Start, prerendered at build time to one page (`routes/index.tsx`), 13 locales in `src/i18n/locales` (`Messages = typeof en`), deployed as static assets on a Cloudflare Worker with `wrangler deploy` (`wrangler.jsonc`: Worker `fetchly` on the custom domain `fetchly.um1ng.me`, whose URL `packages/web/.env.production` sets as `VITE_SITE_URL`, no SPA fallback; `scripts/deploy-web.sh` deploys only a commit on `main`). |

## How a download works

1. `Engine.probe` runs `yt-dlp -J --no-playlist --playlist-items 1 …`; a playlist resolves to its first entry. `mediaInfo(fromJSON:)` builds one choice per height (tallest first, at most 8; a vertical video is labelled by its short side), a `Best` fallback when no format has a height, then MP3.
2. Video choices pass `-S vcodec:h264,res,acodec:m4a --merge-output-format mp4 --remux-video mp4`: yt-dlp's default AV1/VP9 + Opus merge gives an mp4 QuickTime and iOS refuse.
3. `DownloadRun` starts yt-dlp with `-P home:<folder> -P temp:<Application Support>/partials/<job id>`, a `--progress-template` prefixed `[fetchly] ` and `--print after_move:[fetchly-file] %(filepath)s`. Success is the printed file existing, never the exit status alone (yt-dlp exits 0 after a failed merge).
4. Pause = stop the process group (partials stay); resume = rerun the same command, which continues the `.part` files. Remove deletes the job's partials folder. At launch, jobs that were running or queued come back paused.
5. **Browse** (`Browser.swift`): a persistent `WKWebView` with a fixed Safari user agent (`BrowserIdentity`). A script injected at document start in every frame reports HLS/DASH manifests (fetch, XMLHttpRequest, `PerformanceObserver`), what `<video>` plays, and DRM requests; a master playlist hides its per-quality playlists. Downloading one exports the cookies for the page and stream hosts to that stream's own jar, `browser-cookies-<uuid>.txt` (Netscape format, mode 600; deleted when the stream is dropped, its probe fails or its job ends, and unreferenced jars are swept at launch), and probes the stream with `--cookies`, `--referer <page>` and the same user agent (`BrowserContext`, kept on the job for resume), named after the page title.
6. Every run gets `--ffmpeg-location <bin>` and `--js-runtimes quickjs:<bin>/qjs` (YouTube's player challenges need a JS runtime), plus `--cookies-from-browser` when chosen in Settings.

## How the app updates itself

`macos/Info.plist` points `SUFeedURL` at `releases/latest/download/appcast.xml`, and every `v*` release attaches that file. `appcast.sh` runs Sparkle's `generate_appcast` from SwiftPM's binary artifact, embeds the release notes and signs the DMG with the EdDSA key from the `SPARKLE_PRIVATE_KEY` GitHub secret (local runs read the login-keychain account `fetchly`). `Views.swift` owns an `SPUStandardUpdaterController`.

The app and Sparkle.framework are signed with the same self-signed certificate on every build, so Sparkle relies on the EdDSA signature and the unchanged identity rather than a Developer ID; `SUAllowsAutomaticUpdates` is false because there is no notarized identity. The public key in `Info.plist` and the secret must stay paired: rotating the key means shipping an app that carries the new public key, signed with the old one.

## Development Commands

```bash
# Mac app
cd macos && swift test
cd macos && swift run Fetchly
VERSION=1.2.3 macos/scripts/bundle.sh   # macos/dist/Fetchly.app + Fetchly.dmg
macos/scripts/appcast.sh v1.2.3        # signed dist/appcast.xml (needs the EdDSA key)

# Website (root)
bun install
bun dev                 # :5173
bun run typecheck
bun run check           # biome check --fix .
bun run build           # packages/web/dist/client — never bare `bun build`
```

> With only the Command Line Tools and the macOS 27 SDK, SwiftUI's `@State` is a macro whose plugin ships with Xcode only; build with `SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk`. The same SDK needs `swift test -Xswiftc -plugin-path -Xswiftc /Library/Developer/CommandLineTools/usr/lib/swift/host/plugins/testing` to find Swift Testing's macros. CI uses Xcode and is unaffected.

## Conventions

- **Swift**: tabs, Swift 6 strict concurrency with no warnings. UI state lives in `Store` (`@MainActor @Observable`); `FetchlyCore` types are `Sendable`. Child processes always go through `ChildProcess` (never Foundation `Process` for yt-dlp) so a stop also kills the ffmpeg it started. Appearance is System/Light/Dark from Settings; `Brand` colors are adaptive `NSColor` providers, so new views use `Brand.ink`/`Brand.surface`/`Brand.stroke` and semantic text colors instead of fixed black or white. The app UI follows the Mac's language: add a key to `macos/Resources/en.lproj/Localizable.strings` and every other locale, and use `String(format: String(localized: "…"), …)` for interpolated strings.
- **Tools are downloaded, not bundled, and only after the user agrees**: the app stays small and yt-dlp can be replaced daily; a bundled binary inside a signed `.app` could not. Never download a tool without its install prompt. New tools need a checksum source; when upstream publishes none, pin the URL and SHA-256 together in `Tools.swift`.
- **Web**: Biome owns formatting (tabs, width 100, double quotes). Components must render without `window`/`document` (prerender); touch them only in effects and handlers. Browser-exposed env vars use the `VITE_` prefix (`VITE_SITE_URL`, see `.env.example`). The site loads no analytics or error-reporting script; its copy promises "no tracking". New copy goes into `en.ts` first; every other locale must match its shape.
- **Brand images**: the mark is the fox in `packages/web/public/logo.svg`, in the same violet as the UI accent. `swift scripts/brand-assets.swift` (from the root) draws that SVG into `logo192.png`, `logo512.png`, `og.png` and `macos/AppIcon.png`; rerun it after changing the SVG.
- **Clean cutover**: delete old paths; no shims, dead code or commented-out blocks.
- Bun version is pinned in `packageManager`, `.bun-version` (CI asserts they match); `bun.lock` is committed and installs are `--frozen-lockfile`.

## CI, Release & Attribution

All CI runs on GitHub-hosted runners (website on `ubuntu-latest`, Mac app on `macos-15`); this repository has no self-hosted runners.

- `.github/workflows/ci.yml` (PR + main, `ubuntu-latest`): `bun install --frozen-lockfile` → `bunx biome ci .` → `bun run typecheck` → `bun run build`.
- `.github/workflows/macos.yml` (changes under `macos/`, and `v*` tags, on `macos-15`): `check-localizations.sh`, `swift test`, then (outside tags) a `bundle` job that makes a throwaway self-signed identity in `$RUNNER_TEMP` and runs `bundle.sh`, asserting the signature names that identity and that the certificate, not a cdhash, is the designated requirement; a `v1.2.3` tag also imports the self-signed identity from the `SIGNING_P12_BASE64`/`SIGNING_P12_PASSWORD` secrets, runs `bundle.sh` with that version, `appcast.sh` (the `SPARKLE_PRIVATE_KEY` secret signs the feed) and `gh release create` with `Fetchly.dmg` and `appcast.xml`. The asset name is version-free so the site links to `releases/latest/download/Fetchly.dmg`.
- The website is deployed by Cloudflare Workers Builds: build `bun run build:web`, deploy `bash scripts/deploy-web.sh`.
- Git hooks via lefthook: pre-commit Biome on staged files; pre-push `bun run typecheck`.
- AI-assisted commits MUST include a `Co-Authored-By: Claude` trailer.

## Definition of Done

- App: `swift test` passes, `swift build` has no warnings, and the change was tried in the running app on a real link.
- Web: `bun run check`, `bun run typecheck` and `bun run build` pass; UI changes checked in a browser.

## Anti-Patterns (avoid without discussion)

- A server, API or SSR runtime for downloads — the point of the app is that it runs locally.
- Third-party Swift packages beyond Sparkle, or bundling yt-dlp inside the app.
- Running a downloaded tool before its checksum matched.
- Reading yt-dlp's human-readable output instead of the `[fetchly]` progress template and `--print`.
- Bypassing lefthook with `--no-verify`.
