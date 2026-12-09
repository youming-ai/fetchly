#!/bin/bash
# Builds Fetchly.app (Apple silicon only) and Fetchly.dmg into macos/dist.
#
# Releases are signed with the Developer ID Application certificate
# (SIGNING_IDENTITY, imported by import-signing-identity.sh) and notarized by the
# workflow. Without SIGNING_IDENTITY it signs with "Fetchly Self-Signed", which
# scripts/self-sign.sh makes, so a pull request or a local build still proves
# the bundle. Either way it is one stable certificate: macOS keys the app's
# permissions (Full Disk Access, for Safari cookies) to it. yt-dlp, ffmpeg and
# QuickJS are not bundled; the app asks before downloading and verifying each.
#
# Sparkle.framework is linked from SwiftPM's binary artifact and embedded in
# Contents/Frameworks so the app can update itself. It is signed the same way,
# nested code first; update archives carry the EdDSA signature that Sparkle
# actually trusts.
#
#   VERSION=1.2.3 macos/scripts/bundle.sh
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION="${VERSION:-0.0.0}"
# The version is interpolated into Info.plist; keep it to digits and dots.
if ! [[ "$VERSION" =~ ^[0-9]+(\.[0-9]+)*$ ]]; then
	echo "VERSION must look like 1.2.3, got: $VERSION" >&2
	exit 1
fi

IDENTITY="${SIGNING_IDENTITY:-Fetchly Self-Signed}"

if ! security find-identity -p codesigning | grep -Fq "$IDENTITY"; then
	echo "No '$IDENTITY' identity in the keychain; run macos/scripts/self-sign.sh once" >&2
	exit 1
fi
# Notarization needs the hardened runtime and a secure timestamp. Only a
# Developer ID gets them: Apple's timestamp server stamps only its own
# certificates, and under the hardened runtime a certificate without a Team ID
# cannot load Sparkle.framework.
STAMP=--timestamp=none
SIGN=(codesign --force --sign "$IDENTITY")
if [[ "$IDENTITY" == "Developer ID Application:"* ]]; then
	STAMP=--timestamp
	SIGN+=(--options runtime)
fi
SIGN+=("$STAMP")

swift build -c release --arch arm64 --product Fetchly

rm -rf dist
APP=dist/Fetchly.app
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources" "$APP/Contents/Frameworks"
cp "$(swift build -c release --arch arm64 --product Fetchly --show-bin-path)/Fetchly" "$APP/Contents/MacOS/"
sed "s/__VERSION__/$VERSION/g" Info.plist > "$APP/Contents/Info.plist"

# Bundle.main reads Localizable.strings from Contents/Resources, so copy the
# .lproj directories as they are; SwiftPM never sees them.
for lproj in Resources/*.lproj; do
	ditto "$lproj" "$APP/Contents/Resources/$(basename "$lproj")"
done

# AppIcon.png is rendered from the web logo by scripts/brand-assets.swift.
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
ICONSET="$WORK/AppIcon.iconset"
mkdir -p "$ICONSET"
for size in 16 32 128 256 512; do
	sips -z $size $size AppIcon.png --out "$ICONSET/icon_${size}x${size}.png" >/dev/null
	sips -z $((size * 2)) $((size * 2)) AppIcon.png \
		--out "$ICONSET/icon_${size}x${size}@2x.png" >/dev/null
done
iconutil -c icns "$ICONSET" -o "$APP/Contents/Resources/AppIcon.icns"

# Sparkle's binary artifact layout is fixed by Package.swift's exact version.
SPARKLE_SRC=".build/artifacts/sparkle/Sparkle/Sparkle.xcframework/macos-arm64_x86_64/Sparkle.framework"
if [ ! -d "$SPARKLE_SRC" ]; then
	echo "Sparkle.framework missing at $SPARKLE_SRC; run swift build first" >&2
	exit 1
fi
SPARKLE="$APP/Contents/Frameworks/Sparkle.framework"
# ditto, not cp: Sparkle.framework relies on symlinks and their permissions.
ditto "$SPARKLE_SRC" "$SPARKLE"

# Nested code first, as Sparkle's own release process signs it.
for nested in \
	"$SPARKLE/Versions/B/XPCServices/Downloader.xpc" \
	"$SPARKLE/Versions/B/XPCServices/Installer.xpc" \
	"$SPARKLE/Versions/B/Updater.app" \
	"$SPARKLE/Versions/B/Autoupdate"; do
	"${SIGN[@]}" --preserve-metadata=entitlements "$nested"
done
"${SIGN[@]}" "$SPARKLE"
"${SIGN[@]}" "$APP"
codesign --verify --deep --strict "$APP"

STAGING="$WORK/staging"
mkdir -p "$STAGING"
ditto "$APP" "$STAGING/Fetchly.app"
ln -s /Applications "$STAGING/Applications"
hdiutil create -volname Fetchly -srcfolder "$STAGING" -ov -format UDZO dist/Fetchly.dmg >/dev/null
codesign --force --sign "$IDENTITY" "$STAMP" dist/Fetchly.dmg
echo "Built $APP and dist/Fetchly.dmg ($VERSION)"
