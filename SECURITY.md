# Security Policy

Only the latest release and `main` are supported.

Report vulnerabilities privately via **Security → [Report a vulnerability](https://github.com/youming-ai/fetchly/security/advisories/new)**, not as a public issue. You will get a reply within 48 hours.

## Notes

- Fetchly downloads yt-dlp, ffmpeg, ffprobe and QuickJS only after the user agrees, and checks each against a SHA-256 (yt-dlp: its release's `SHA2-256SUMS`; the rest: hashes pinned in `macos/Sources/FetchlyCore/Tools.swift`). A compromised upstream release would still be trusted.
- The app is signed with a Developer ID and notarized by Apple. Get `Fetchly.dmg` only from this repository's releases.
- "Use browser sign-in" gives yt-dlp read access to that browser's cookies for every site. It is off by default.
- No server, no open port; everything runs as the current user.
