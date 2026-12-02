/// <reference types="vite/client" />

interface ImportMetaEnv {
	/** Public origin for the canonical link and social tags; unset = not advertised. */
	readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
