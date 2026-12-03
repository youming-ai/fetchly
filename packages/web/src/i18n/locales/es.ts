import type { Messages } from "./en";

export const es: Messages = {
	language: {
		label: "Idioma",
	},
	nav: {
		features: "Cómo funciona",
		setup: "Primer inicio",
		download: "Descargar",
		menu: "Menú",
		skip: "Saltar al contenido",
		issues: "Problemas",
	},
	errors: {
		generic: "Algo salió mal. Inténtalo de nuevo.",
	},
	errorBoundary: {
		title: "Algo ha ido mal",
		retry: "Reintentar",
		reload: "Recargar la página",
		details: "Detalles del error",
	},
	seo: {
		homeTitle: "Fetchly – Descargador de vídeos gratis para Mac | Cualquier enlace de vídeo",
		homeDescription:
			"Fetchly es una app gratuita y de código abierto para Mac que guarda el vídeo detrás de cualquier enlace sin DRM en MP4 o MP3: enlaces pegados, páginas de vídeo y los streams que reproduce una página.",
	},
	home: {
		tagline: "Pega un enlace. Quédate el vídeo.",
		subtitle:
			"Fetchly guarda en tu Mac el vídeo de un enlace en MP4 o MP3: pega un enlace de más de 1.800 sitios o abre la página y reproduce el vídeo. Los streams protegidos con DRM son la excepción.",
		download: "Descargar para Mac",
		requirements: "Gratis, para macOS 14 o posterior con Apple Silicon.",
		unsignedNote:
			"Compilación sin firmar: macOS te pedirá confirmación la primera vez que la abras.",
		closingTitle: "Pega tu primer enlace.",
		stepsToggle: "Ver los pasos",
		demo: {
			get: "Obtener",
			downloadVideo: "Descargar vídeo",
			stream: "Vídeo 1",
			allDownloads: "Todas las descargas",
			inProgress: "En curso",
			finished: "Finalizadas",
			browse: "Explorar",
			general: "General",
		},
		waysTitle: "Dos formas de guardar cualquier vídeo",
		ways: [
			{
				title: "Pega un enlace",
				body: "Pega una página de vídeo, una publicación o una URL de vídeo directa. Fetchly lee el enlace, muestra todas las resoluciones que encuentra y guarda MP4, o solo el audio en MP3. También audio M4A, listas y canales completos, o varios enlaces a la vez.",
			},
			{
				title: "Abre la página",
				body: "Si una página solo muestra el vídeo al reproducirlo, ábrela en el navegador integrado de Fetchly. Fetchly detecta el stream y lo descarga con tu sesión iniciada.",
			},
		],
		featuresTitle: "Los detalles",
		features: [
			{
				title: "MP4 que se reproduce en todas partes",
				body: "El vídeo se guarda en H.264 y AAC, así que se abre directamente en QuickTime y en el iPhone. O quédate solo con el audio, en MP3. Los subtítulos pueden ir dentro del archivo.",
			},
			{
				title: "Pausa, cierra y sigue después",
				body: "Se descargan varios vídeos a la vez. Pausa una descarga o cierra Fetchly, y continuará exactamente desde donde se quedó. La barra de menús muestra cuántas quedan.",
			},
			{
				title: "Mantén tus sesiones",
				body: "También se pueden descargar vídeos accesibles solo con tu cuenta: inicia sesión en el navegador integrado o permite que Fetchly use las sesiones de Safari, Chrome o Firefox.",
			},
			{
				title: "Nada sale de tu Mac",
				body: "El vídeo va directo del sitio web a tu carpeta Descargas. Sin servidores intermediarios de Fetchly, sin registro de cuenta y sin rastreo.",
			},
			{
				title: "Totalmente de código abierto",
				body: "Licencia MIT, en GitHub. yt-dlp, el motor interno, se actualiza a diario para adaptarse a los cambios de cada sitio web.",
			},
			{
				title: "Contenido no admitido",
				body: "Las transmisiones protegidas por DRM anticopia (como Netflix o Disney+) permanecen cifradas y no se pueden guardar. Fetchly te avisará cuando una página las utilice.",
			},
		],
		firstOpenIntro:
			"Fetchly es gratis y no está notarizado por Apple, así que macOS te pide confirmarlo una vez.",
		firstOpenSteps: [
			"Abre Fetchly.dmg y arrastra Fetchly a la carpeta Aplicaciones.",
			"Abre Fetchly. Cuando macOS diga que no puede comprobarla, haz clic en «OK».",
			"En Ajustes del Sistema → Privacidad y seguridad, haz clic en «Abrir igualmente».",
			"Fetchly te pedirá instalar yt-dlp (unos 55 MB). Al guardar tu primer vídeo, también te pedirá instalar ffmpeg.",
		],
		legal:
			"Descarga solo vídeos que tengas derecho a conservar y respeta las condiciones de cada sitio.",
	},
};
