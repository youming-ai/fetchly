# Fetchly

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Español](README.es.md) · **Français** · [Italiano](README.it.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md)

Une app Mac gratuite et open source qui enregistre la vidéo derrière un lien en MP4 ou MP3.

**[Télécharger Fetchly.dmg](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14+, Apple silicon · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## Fonctionnalités

- **Collez un lien** : [yt-dlp](https://github.com/yt-dlp/yt-dlp) le lit (plus de 1 800 sites) ; choisissez une résolution, ou MP3. Aussi l’audio M4A, des playlists et chaînes entières, ou plusieurs liens d’un coup.
- **Ouvrez la page** : si la vidéo n'apparaît qu'après lecture ou connexion, le navigateur intégré capte le flux HLS/DASH.
- **Un MP4 lisible partout** : H.264 + AAC, s'ouvre dans QuickTime et sur iPhone. Les sous-titres peuvent être intégrés au fichier.
- **File d'attente** : plusieurs téléchargements à la fois ; pause, reprise, même après avoir quitté l'app. La barre des menus indique combien il en reste.
- **Connexions** : connectez-vous dans le navigateur intégré, ou utilisez les cookies de Safari, Chrome, Firefox et d'autres.
- **100 % local** : pas de serveur, pas de compte, pas de pistage. 13 langues, clair et sombre.
- **Mises à jour automatiques** : yt-dlp chaque jour, l'app via des mises à jour Sparkle signées.

Les flux protégés par DRM (Netflix, Disney+…) ne peuvent pas être enregistrés.

## Premier lancement

Fetchly n'est pas notarisé, donc macOS le bloque une fois :

1. Glissez Fetchly depuis `Fetchly.dmg` dans Applications et ouvrez-le.
2. Réglages Système → Confidentialité et sécurité → **Ouvrir quand même**.

Fetchly demande ensuite votre accord avant de télécharger ses outils (yt-dlp, QuickJS, ffmpeg ; environ 110 Mo) dans `~/Library/Application Support/Fetchly/bin`, et vérifie le SHA-256 de chacun avant de l'exécuter.

## Développement

Voir [CONTRIBUTING.md](CONTRIBUTING.md). Architecture : [AGENTS.md](AGENTS.md). Sécurité : [SECURITY.md](SECURITY.md).

## Licence et avertissement

[GPL-3.0](LICENSE). yt-dlp, ffmpeg et QuickJS gardent leurs propres licences et sont téléchargés depuis leur source, pas redistribués ici.

Ne téléchargez que des vidéos que vous avez le droit de conserver. Vous êtes responsable de l'usage que vous en faites ; télécharger un contenu protégé sans autorisation peut enfreindre la loi et les conditions du site. Fetchly ne contourne aucun DRM, n'héberge ni ne distribue de vidéos, et n'est affilié ni à YouTube, ni à Google, ni à aucun autre site. Fourni « tel quel », sans garantie.
