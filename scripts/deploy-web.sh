#!/bin/bash
# Cloudflare Workers Builds deploy command for the SPA Worker.
#
# The Workers Builds build command (`bun run build:web`) has already produced
# packages/web/dist/client. Vite owns the build; `cf deploy ./dist/client` only uploads that
# directory as a static-assets Worker (packages/web/cloudflare.config.ts).
set -euo pipefail
cd "$(dirname "$0")/.."

# Workers Builds runs this for every branch, and every branch deploys to the same
# Worker (workers_dev and preview_urls are both off). Two builds landing at once
# supersede each other and the losing one leaves the old version serving traffic,
# so only a commit on main is allowed to publish. A local run has no WORKERS_CI and
# proceeds. The check is on the commit rather than on WORKERS_CI_BRANCH because a
# PR build checks out its own head, which is not an ancestor of main either way.
if [ "${WORKERS_CI:-}" = "1" ]; then
	# Fetch into the remote-tracking ref explicitly: a failed fetch must fail the build
	# rather than fall through to "not main" and report green with nothing deployed.
	if ! git fetch --quiet origin main:refs/remotes/origin/main; then
		echo "Cannot fetch origin/main; refusing to deploy blind." >&2
		exit 1
	fi
	# Equality, not ancestry: an older main commit retried after a newer one has landed
	# must not roll the site back.
	if [ "$(git rev-parse HEAD)" != "$(git rev-parse refs/remotes/origin/main)" ]; then
		echo "Not the tip of main (${WORKERS_CI_BRANCH:-unknown}); built, not deployed."
		exit 0
	fi
	echo "Deploying $(git rev-parse --short HEAD) on main."
fi

# Workers Builds provides the account and the build token; nothing is read from the repo.
bun run --cwd packages/web deploy
