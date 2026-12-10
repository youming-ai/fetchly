import { defineConfig } from "cf/config";

// Vite owns the build; `cf deploy ./dist/client` uploads that finished static directory
// as an assets-only Worker. `_headers` in that directory is applied by Workers static assets.
export default defineConfig({
	worker: {
		name: "fetchly",
		compatibilityDate: "2026-10-01",
		// Temporary home until the site has its own domain.
		domains: ["fetchly.um1ng.me"],
		workersDev: false,
		previewUrls: false,
	},
});
