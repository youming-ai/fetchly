import type { Messages } from "./en";

export const fr: Messages = {
	language: {
		label: "Langue",
	},
	nav: {
		features: "Comment ça marche",
		setup: "Premier lancement",
		download: "Télécharger",
		menu: "Menu",
		skip: "Aller au contenu",
		issues: "Problèmes",
	},
	errors: {
		generic: "Une erreur est survenue. Réessayez.",
	},
	errorBoundary: {
		title: "Une erreur est survenue",
		retry: "Réessayer",
		reload: "Recharger la page",
		details: "Détails de l'erreur",
	},
	seo: {
		homeTitle: "Fetchly – Téléchargez gratuitement des vidéos sur Mac",
		homeDescription:
			"Téléchargez des vidéos en MP4 ou gardez uniquement le son en MP3. Fetchly est gratuit, open source et compatible avec les liens de plus de 1 800 sites.",
	},
	home: {
		tagline: "Collez un lien. Gardez la vidéo.",
		subtitle:
			"Collez un lien provenant de l’un des 1 800 sites compatibles ou lancez la vidéo dans le navigateur intégré de Fetchly. Enregistrez la vidéo en MP4 ou seulement le son en MP3. Les flux protégés par DRM ne sont pas pris en charge.",
		download: "Télécharger pour Mac",
		requirements: "Gratuit, pour macOS 14 ou ultérieur sur Apple Silicon.",
		unsignedNote: "Version GitHub : guide du premier lancement",
		closingTitle: "Prêt à enregistrer votre première vidéo ?",
		demo: {
			get: "Obtenir",
			downloadVideo: "Télécharger la vidéo",
			stream: "Vidéo 1",
			allDownloads: "Tous les téléchargements",
			inProgress: "En cours",
			finished: "Terminés",
			browse: "Parcourir",
			general: "Général",
		},
		waysTitle: "Deux façons de télécharger des vidéos",
		ways: [
			{
				title: "Collez un lien",
				body: "Collez le lien d’une page vidéo ou d’une publication, ou l’URL directe d’une vidéo. Choisissez une des résolutions trouvées par Fetchly et enregistrez la vidéo en MP4, ou seulement le son en MP3 ou M4A. Vous pouvez aussi télécharger des listes de lecture et des chaînes entières, ou coller plusieurs liens à la fois.",
			},
			{
				title: "Ouvrez la page",
				body: "Si une page ne révèle sa vidéo qu’à la lecture, ouvrez-la dans le navigateur intégré de Fetchly. Fetchly intercepte le flux et le télécharge avec votre session connectée.",
			},
		],
		featuresTitle: "Les détails",
		features: [
			{
				title: "MP4 pour QuickTime et iPhone",
				body: "La vidéo est enregistrée en H.264 et AAC, donc elle s’ouvre directement dans QuickTime et sur iPhone. Ou gardez seulement le son, en MP3. Les sous-titres peuvent être intégrés au fichier.",
			},
			{
				title: "Pause, fermeture, reprise",
				body: "Lancez plusieurs téléchargements en parallèle. Si vous mettez un téléchargement en pause ou quittez Fetchly, vous pouvez reprendre là où vous en étiez. La barre des menus indique combien de téléchargements il reste.",
			},
			{
				title: "Conservez vos connexions",
				body: "Les vidéos réservées à votre compte se téléchargent aussi : connectez-vous dans le navigateur intégré, ou autorisez Fetchly à utiliser les sessions de Safari, Chrome ou Firefox.",
			},
			{
				title: "Rien ne quitte votre Mac",
				body: "La vidéo va directement du site vers votre dossier Téléchargements. Aucun serveur tiers Fetchly, aucun compte à créer, aucun pistage.",
			},
			{
				title: "Totalement open source",
				body: "Sous licence GPL-3.0, sur GitHub. Le moteur interne yt-dlp est mis à jour chaque jour pour suivre les évolutions des sites.",
			},
			{
				title: "Contenus protégés non pris en charge",
				body: "Les flux protégés par DRM (comme Netflix ou Disney+) restent chiffrés et ne peuvent pas être enregistrés. Fetchly vous prévient lorsqu’une page utilise cette protection.",
			},
		],
		firstOpenIntro:
			"Pour les versions officielles sur GitHub, Fetchly est signé avec un certificat Developer ID et l’image disque est notariée par Apple avant sa publication.",
		firstOpenSteps: [
			"Ouvrez Fetchly.dmg et glissez Fetchly dans le dossier Applications.",
			"Ouvrez Fetchly depuis le dossier Applications.",
			"Si macOS bloque Fetchly, téléchargez une nouvelle copie avec le bouton ci-dessus.",
			"Fetchly vous propose d’installer yt-dlp et QuickJS. La première fois que vous enregistrez une vidéo, il vous propose aussi d’installer ffmpeg.",
		],
		legal:
			"Ne téléchargez que les vidéos que vous avez le droit de conserver, et respectez les conditions de chaque site.",
	},
};
