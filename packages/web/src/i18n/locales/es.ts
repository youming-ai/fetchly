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
		homeTitle: "Fetchly – Descarga vídeos gratis en tu Mac",
		homeDescription:
			"Descarga vídeos en MP4 o guarda solo el audio en MP3. Fetchly es gratis, de código abierto y admite enlaces de más de 1.800 sitios web.",
	},
	home: {
		tagline: "Pega un enlace. Quédate el vídeo.",
		subtitle:
			"Pega un enlace de uno de los más de 1.800 sitios compatibles o reproduce el vídeo en el navegador integrado de Fetchly. Guarda el vídeo en MP4 o solo el audio en MP3. No se pueden descargar vídeos protegidos con DRM.",
		download: "Descargar para Mac",
		requirements: "Gratis, para macOS 14 o posterior con Apple Silicon.",
		unsignedNote: "Versión de GitHub: guía de inicio",
		closingTitle: "¿Listo para guardar tu primer vídeo?",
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
		waysTitle: "Dos formas de descargar vídeos",
		ways: [
			{
				title: "Pega un enlace",
				body: "Pega el enlace de una página de vídeo, una publicación o una URL directa del vídeo. Elige una de las resoluciones que encuentre Fetchly y guarda el vídeo en MP4 o solo el audio en MP3 o M4A. También puedes descargar listas de reproducción y canales completos, o pegar varios enlaces a la vez.",
			},
			{
				title: "Abre la página",
				body: "Si una página solo muestra el vídeo al reproducirlo, ábrela en el navegador integrado de Fetchly. Fetchly detecta el stream y lo descarga con tu sesión iniciada.",
			},
		],
		featuresTitle: "Los detalles",
		features: [
			{
				title: "MP4 para QuickTime y iPhone",
				body: "El vídeo se guarda en H.264 y AAC, así que se abre directamente en QuickTime y en el iPhone. O quédate solo con el audio, en MP3. Los subtítulos pueden ir dentro del archivo.",
			},
			{
				title: "Pausa, cierra y sigue después",
				body: "Puedes hacer varias descargas a la vez. Si pausas una descarga o cierras Fetchly, puedes retomarla donde la dejaste. La barra de menús indica cuántas descargas quedan.",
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
				body: "Licencia GPL-3.0, en GitHub. yt-dlp, el motor interno, se actualiza a diario para adaptarse a los cambios de cada sitio web.",
			},
			{
				title: "Contenido no admitido",
				body: "Los streams protegidos por DRM (como Netflix o Disney+) permanecen cifrados y no se pueden guardar. Fetchly te avisará cuando una página los utilice.",
			},
		],
		firstOpenIntro:
			"Para las versiones oficiales de GitHub, Fetchly se firma con un certificado Developer ID y Apple notariza la imagen de disco antes de publicarla.",
		firstOpenSteps: [
			"Abre Fetchly.dmg y arrastra Fetchly a la carpeta Aplicaciones.",
			"Abre Fetchly desde la carpeta Aplicaciones.",
			"Si macOS bloquea Fetchly, vuelve a descargarlo con el botón de descarga de arriba.",
			"Fetchly te pedirá permiso para instalar yt-dlp y QuickJS. Al guardar tu primer vídeo, también te pedirá instalar ffmpeg.",
		],
		legal:
			"Descarga solo vídeos que tengas derecho a conservar y respeta las condiciones de cada sitio.",
	},
};
