#!/bin/bash
# Generates and EdDSA-signs dist/appcast.xml for the GitHub release made from
# <tag>. The app's SUFeedURL points at releases/latest/download/appcast.xml, so
# every release attaches this file under that fixed name.
#
# In CI the private key comes from the SPARKLE_PRIVATE_KEY secret; locally it is
# read from the login keychain account "fetchly".
#
#   VERSION=1.2.3 macos/scripts/bundle.sh
#   macos/scripts/appcast.sh v1.2.3
set -euo pipefail
cd "$(dirname "$0")/.."
TAG="${1:?usage: appcast.sh <tag>}"
REPO="${GITHUB_REPOSITORY:-youming-ai/fetchly}"

# Sparkle ships its tools in the same binary artifact SwiftPM downloaded.
GENERATE=$(find .build/artifacts/sparkle -type f -name generate_appcast -perm -u+x | head -1)
if [ -z "$GENERATE" ]; then
	echo "generate_appcast missing under .build/artifacts; run swift build first" >&2
	exit 1
fi

STAGE=$(mktemp -d)
trap 'rm -rf "$STAGE"' EXIT
cp dist/Fetchly.dmg "$STAGE/"

# Fetchly.md next to Fetchly.dmg becomes the update's release notes.
PREVIOUS=$(git describe --tags --abbrev=0 "$TAG^" 2>/dev/null || git rev-list --max-parents=0 "$TAG")
{
	echo "Changes since \`$PREVIOUS\`:"
	echo
	git log --no-merges --pretty=format:'- %s' "$PREVIOUS..$TAG"
	echo
} > "$STAGE/Fetchly.md"

ARGS=(
	--download-url-prefix "https://github.com/$REPO/releases/download/$TAG/"
	--link "https://github.com/$REPO"
	--embed-release-notes
	"$STAGE"
)
if [ -n "${SPARKLE_PRIVATE_KEY:-}" ]; then
	printf '%s' "$SPARKLE_PRIVATE_KEY" | tr -d '\n' | "$GENERATE" --ed-key-file - "${ARGS[@]}"
elif [ "${GITHUB_ACTIONS:-}" = "true" ]; then
	echo "SPARKLE_PRIVATE_KEY is not set; add the EdDSA private key as a repository secret" >&2
	exit 1
else
	"$GENERATE" --account "${SPARKLE_ACCOUNT:-fetchly}" "${ARGS[@]}"
fi

# Sparkle warns but can exit successfully when the provided key does not match
# the app. Verify the generated enclosure with the public key shipped in the app.
PUBLIC_KEY=$(/usr/libexec/PlistBuddy -c 'Print :SUPublicEDKey' dist/Fetchly.app/Contents/Info.plist)
swift - "$STAGE/appcast.xml" "$STAGE/Fetchly.dmg" "$PUBLIC_KEY" <<'SWIFT'
import CryptoKit
import Foundation

let args = CommandLine.arguments
let feed = try XMLDocument(contentsOf: URL(fileURLWithPath: args[1]))
let enclosures = try feed.nodes(forXPath: "/rss/channel/item/enclosure")
guard enclosures.count == 1,
	let enclosure = enclosures.first as? XMLElement,
	let encodedSignature = enclosure.attribute(
		forLocalName: "edSignature", uri: "http://www.andymatuschak.org/xml-namespaces/sparkle"
	)?.stringValue,
	let signature = Data(base64Encoded: encodedSignature),
	let publicKey = Data(base64Encoded: args[3]),
	let key = try? Curve25519.Signing.PublicKey(rawRepresentation: publicKey),
	key.isValidSignature(signature, for: try Data(contentsOf: URL(fileURLWithPath: args[2]), options: .mappedIfSafe))
else {
	FileHandle.standardError.write(Data("Appcast enclosure does not have a valid Fetchly signature.\n".utf8))
	exit(1)
}
SWIFT

cp "$STAGE/appcast.xml" dist/appcast.xml
echo "Signed dist/appcast.xml for $TAG"
