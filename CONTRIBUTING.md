# Contributing

Bug reports and PRs are welcome. For a broken link, include the URL (if shareable), the Fetchly and yt-dlp versions from Settings, and the error. If yt-dlp fails on it from the command line too, report it [upstream](https://github.com/yt-dlp/yt-dlp/issues).

## Mac app (`macos/`)

Swift 6 (Xcode 16+ or the Command Line Tools), macOS 14+ on Apple silicon.

```bash
cd macos
swift test                         # FetchlyCore tests
swift run Fetchly                  # run from source
scripts/self-sign.sh               # once: the identity bundle.sh signs with
VERSION=1.0.0 scripts/bundle.sh    # dist/Fetchly.app + Fetchly.dmg
```

With only the Command Line Tools on the macOS 27 SDK, prefix builds with `SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk` (see `AGENTS.md` for `swift test`). New UI strings go into every `macos/Resources/*.lproj/Localizable.strings`.

## Website (`packages/web/`)

[Bun](https://bun.sh/), version in `.bun-version`.

```bash
bun install          # also installs the lefthook git hooks
bun dev              # http://localhost:5173
bun run check && bun run typecheck && bun run build
```

## Pull requests

Keep them small, delete old code paths instead of shimming, and say how you tested (which links, for app changes). AI-assisted commits carry a `Co-Authored-By: Claude` trailer.

## Releasing (maintainers)

- **App**: push a `v1.2.3` tag, then approve the `release` environment in Actions. `macos.yml` builds and signs `Fetchly.dmg` and `appcast.xml` and publishes the release. Its secrets (`SPARKLE_PRIVATE_KEY`, `SIGNING_P12_BASE64`, `SIGNING_P12_PASSWORD`) live in that environment.
- **Website**: deployed by hand from `main`: `bun run build:web && bash scripts/deploy-web.sh`.
