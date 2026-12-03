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
		homeTitle: "Fetchly – Téléchargeur de vidéos gratuit pour Mac | Tout lien vidéo",
		homeDescription:
			"Fetchly est une app Mac gratuite et open source qui enregistre la vidéo derrière n’importe quel lien non protégé par DRM en MP4 ou MP3 : liens collés, pages vidéo et flux lus par une page.",
	},
	home: {
		tagline: "Collez un lien. Gardez la vidéo.",
		subtitle:
			"Fetchly enregistre sur votre Mac la vidéo derrière un lien, en MP4 ou MP3 : collez un lien parmi plus de 1 800 sites, ou ouvrez la page et lancez la vidéo. Les flux protégés par DRM font exception.",
		download: "Télécharger pour Mac",
		requirements: "Gratuit, pour macOS 14 ou ultérieur sur Apple Silicon.",
		unsignedNote:
			"Version non signée : macOS vous demande une confirmation lors de la première ouverture.",
		closingTitle: "Collez votre premier lien.",
		stepsToggle: "Voir les étapes",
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
		waysTitle: "Deux façons d’enregistrer n’importe quelle vidéo",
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
				body: "Sous licence MIT, sur GitHub. yt-dlp, le moteur sous le capot, est mis à jour chaque jour pour suivre les évolutions des sites.",
			},
			{
				title: "Contenus protégés non pris en charge",
				body: "Les flux protégés par DRM (comme Netflix ou Disney+) restent chiffrés et ne peuvent pas être enregistrés. Fetchly vous prévient lorsqu’une page utilise cette protection.",
			},
		],
		firstOpenIntro:
			"Fetchly est gratuit et n’est pas notarié par Apple, donc macOS vous demande une confirmation lors de la première ouverture.",
		firstOpenSteps: [
			"Ouvrez Fetchly.dmg et glissez Fetchly dans le dossier Applications.",
			"Ouvrez Fetchly. Quand macOS indique qu’il ne peut pas vérifier le développeur, cliquez sur « Terminé ».",
			"Dans Réglages Système → Confidentialité et sécurité, cliquez sur « Ouvrir quand même ».",
			"Fetchly propose d’installer yt-dlp (environ 55 Mo). Lors du premier téléchargement, il propose aussi d’installer ffmpeg.",
		],
		legal:
			"Ne téléchargez que les vidéos que vous avez le droit de conserver, et respectez les conditions de chaque site.",
	},
};
