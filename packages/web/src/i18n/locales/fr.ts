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
		unsignedNote: "Gratuit et open source. À télécharger directement sur GitHub.",
		closingTitle: "Collez votre premier lien.",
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
				body: "Collez une page vidéo, une publication ou l’URL directe d’une vidéo. Fetchly lit le lien, affiche toutes les résolutions trouvées et enregistre en MP4, ou seulement l’audio en MP3. Aussi l’audio M4A, des playlists et chaînes entières, ou plusieurs liens d’un coup.",
			},
			{
				title: "Ouvrez la page",
				body: "Si une page ne révèle sa vidéo qu’à la lecture, ouvrez-la dans le navigateur intégré de Fetchly. Fetchly intercepte le flux et le télécharge avec votre session connectée.",
			},
		],
		featuresTitle: "Les détails",
		features: [
			{
				title: "Du MP4 lisible partout",
				body: "La vidéo est enregistrée en H.264 et AAC, donc elle s’ouvre directement dans QuickTime et sur iPhone. Ou gardez seulement le son, en MP3. Les sous-titres peuvent être intégrés au fichier.",
			},
			{
				title: "Pause, fermeture, reprise",
				body: "Plusieurs téléchargements s’exécutent en même temps. Mettez-en un en pause ou quittez Fetchly : il reprendra exactement là où il s’était arrêté. La barre des menus indique combien il en reste.",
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
			"Déplacez Fetchly dans Applications, puis installez les outils de téléchargement quand l’app vous le propose.",
		firstOpenSteps: [
			"Ouvrez Fetchly.dmg et glissez Fetchly dans le dossier Applications.",
			"Ouvrez Fetchly depuis le dossier Applications.",
			"Si macOS bloque la première ouverture, allez dans Réglages Système → Confidentialité et sécurité et cliquez sur « Ouvrir quand même ».",
			"Fetchly propose d’installer yt-dlp (environ 55 Mo). Lors du premier téléchargement, il propose aussi d’installer ffmpeg.",
		],
		legal:
			"Ne téléchargez que les vidéos que vous avez le droit de conserver, et respectez les conditions de chaque site.",
	},
};
