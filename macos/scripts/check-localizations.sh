#!/bin/bash
# Every locale must parse and share the English key set, so a missing
# translation falls back to English instead of silently showing a raw key.
set -euo pipefail
cd "$(dirname "$0")/.."

EN=Resources/en.lproj/Localizable.strings
TMP=$(mktemp)
trap 'rm -f "$TMP"' EXIT

keys() {
	plutil -convert xml1 -o - "$1" | grep -o '<key>[^<]*</key>' | sed -E 's#</?key>##g' | sort
}

[ -f "$EN" ] || { echo "missing $EN" >&2; exit 1; }
LOCALES=$(plutil -extract CFBundleLocalizations xml1 -o - Info.plist 2>/dev/null |
	grep -o '<string>[^<]*</string>' | sed -E 's/<\/?string>//g')
[ -n "$LOCALES" ] || { echo "no CFBundleLocalizations in Info.plist" >&2; exit 1; }
keys "$EN" > "$TMP"

status=0
for lang in $LOCALES; do
	f="Resources/$lang.lproj/Localizable.strings"
	if [ ! -f "$f" ]; then
		echo "missing declared locale: $f" >&2
		status=1
		continue
	fi
	plutil -lint "$f" >/dev/null
	if ! diff -u "$TMP" <(keys "$f") >/dev/null; then
		echo "keys differ from en.lproj: $f" >&2
		diff -u "$TMP" <(keys "$f") >&2 || true
		status=1
	fi
done
exit "$status"
