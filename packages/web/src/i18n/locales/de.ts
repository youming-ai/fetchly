import type { Messages } from "./en";

export const de: Messages = {
	language: {
		label: "Sprache",
	},
	nav: {
		features: "So funktioniert’s",
		setup: "Erster Start",
		download: "Herunterladen",
		menu: "Menü",
		skip: "Zum Inhalt springen",
		issues: "Probleme",
	},
	errors: {
		generic: "Etwas ist schiefgelaufen. Bitte erneut versuchen.",
	},
	errorBoundary: {
		title: "Etwas ist schiefgelaufen",
		retry: "Erneut versuchen",
		reload: "Seite neu laden",
		details: "Fehlerdetails",
	},
	seo: {
		homeTitle: "Fetchly – Kostenloser Video-Downloader für den Mac",
		homeDescription:
			"Lade Videos als MP4 herunter oder speichere nur die Tonspur als MP3. Fetchly ist kostenlos, quelloffen und unterstützt Links von über 1.800 Websites.",
	},
	home: {
		tagline: "Link einfügen. Video behalten.",
		subtitle:
			"Füge einen Link von einer der über 1.800 unterstützten Websites ein oder spiele das Video im integrierten Browser ab. Speichere das Video als MP4 oder nur die Tonspur als MP3. Streams mit DRM lassen sich nicht herunterladen.",
		download: "Für Mac herunterladen",
		requirements: "Kostenlos, für macOS 14 oder neuer auf Apple Silicon.",
		unsignedNote: "GitHub-Version: Hilfe zum ersten Start",
		closingTitle: "Bereit für dein erstes Video?",
		demo: {
			get: "Laden",
			downloadVideo: "Video laden",
			stream: "Video 1",
			allDownloads: "Alle Downloads",
			inProgress: "In Bearbeitung",
			finished: "Abgeschlossen",
			browse: "Durchsuchen",
			general: "Allgemein",
		},
		waysTitle: "Zwei Wege zum Video-Download",
		ways: [
			{
				title: "Link einfügen",
				body: "Füge einen Link zu einer Videoseite, einem Beitrag oder direkt zu einem Video ein. Wähle eine der gefundenen Auflösungen und speichere das Video als MP4 oder nur den Ton als MP3 oder M4A. Du kannst auch ganze Playlists und Kanäle herunterladen oder mehrere Links auf einmal einfügen.",
			},
			{
				title: "Seite öffnen",
				body: "Wenn eine Seite ihr Video erst beim Abspielen zeigt, öffne sie im integrierten Browser von Fetchly. Fetchly erkennt den Stream und lädt ihn mit deinem Login herunter.",
			},
		],
		featuresTitle: "Die Details",
		features: [
			{
				title: "MP4 für QuickTime und iPhone",
				body: "Videos werden als H.264 und AAC gespeichert, also öffnen sie sich direkt in QuickTime und auf dem iPhone. Oder behalte nur die Tonspur als MP3. Untertitel lassen sich in die Datei einbetten.",
			},
			{
				title: "Pausieren, beenden, später weitermachen",
				body: "Du kannst mehrere Downloads gleichzeitig starten. Wenn du einen Download pausierst oder Fetchly beendest, kannst du dort weitermachen, wo du aufgehört hast. Die Menüleiste zeigt, wie viele Downloads noch ausstehen.",
			},
			{
				title: "Bestehende Logins nutzen",
				body: "Auch Videos, die nur mit deinem Konto sichtbar sind, lassen sich laden: Melde dich im integrierten Browser an oder erlaube Fetchly, Cookies und Anmeldungen aus Safari, Chrome oder Firefox zu verwenden.",
			},
			{
				title: "Keine Daten verlassen deinen Mac",
				body: "Videos werden direkt von der Quellseite in deinen Downloads-Ordner geladen. Kein Fetchly-Server, kein Account erforderlich, keinerlei Tracking.",
			},
			{
				title: "Vollständig Open Source",
				body: "Unter GPL-3.0-Lizenz auf GitHub verfügbar. Die zugrundeliegende Engine yt-dlp wird täglich aktualisiert, um mit Änderungen der Webseiten Schritt zu halten.",
			},
			{
				title: "Nicht unterstützte Inhalte",
				body: "Kopiergeschützte DRM-Streams (z. B. von Netflix oder Disney+) bleiben verschlüsselt und können nicht gespeichert werden. Fetchly weist dich darauf hin, wenn eine Seite solchen Schutz nutzt.",
			},
		],
		firstOpenIntro:
			"Für offizielle GitHub-Releases wird Fetchly mit einer Developer ID signiert und das Disk-Image vor der Veröffentlichung von Apple notarisiert.",
		firstOpenSteps: [
			"Öffne Fetchly.dmg und ziehe Fetchly in den Ordner „Programme“.",
			"Öffne Fetchly im Ordner „Programme“.",
			"Wenn macOS Fetchly blockiert, lade es über die Downloadschaltfläche oben erneut herunter.",
			"Fetchly fragt, ob du yt-dlp und QuickJS installieren möchtest. Beim ersten Speichern eines Videos fragt es auch nach ffmpeg.",
		],
		legal:
			"Lade nur Videos herunter, die du behalten darfst, und beachte die Nutzungsbedingungen jeder Seite.",
	},
};
