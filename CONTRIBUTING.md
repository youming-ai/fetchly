# Contributing

Thanks for considering a contribution!

## Mac app (`macos/`)

Prerequisites: Swift 6 (Xcode 16+ or the Command Line Tools), macOS 14+.

```bash
cd macos
swift test          # FetchlyCore: formats, progress parsing, checksums, process groups
swift run Fetchly    # run the app from source
```

`FetchlyCore` must not import SwiftUI; anything testable goes there. Sparkle (for
self-updates) is the only third-party Swift package; please discuss before adding another.

With only the Command Line Tools on the macOS 27 SDK, build against the 26.x SDK:
`SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk swift build` (see
`AGENTS.md` for the matching `swift test` flags).

New UI strings go into `macos/Resources/en.lproj/Localizable.strings` and every other
locale; `macos/scripts/check-localizations.sh` checks that all locales share the same keys.

## Website (`packages/web/`)

Prerequisites: [Bun](https://bun.sh/) (version in `.bun-version`).

```bash
bun install          # installs git hooks via lefthook
bun dev              # http://localhost:5173
bunx biome ci .      # lint (Biome: tabs, 100 cols, double quotes)
bun run typecheck
bun run build        # never bare `bun build` (Bun's bundler)
```

TanStack Start prerenders to static HTML at build time; do not add an SSR runtime,
and keep components renderable without `window`/`document`.

## Reporting a bug

Open an issue with the link that failed (if you can share it), the Fetchly and yt-dlp
versions from Settings, and the error shown. Many site breakages are fixed upstream
in yt-dlp first; Fetchly picks up a new yt-dlp within a day.

## Pull Requests

- Keep PRs focused and small; delete old code paths instead of shimming.
- Describe the change and how you tested it (which video links for app changes).
- AI-assisted commits must include a `Co-Authored-By: Claude` trailer.

See `AGENTS.md` for the architecture reference.
