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
		homeTitle: "Fetchly – kostenloser Video-Downloader für den Mac | Jeder Videolink",
		homeDescription:
			"Fetchly ist eine kostenlose Open-Source-App für den Mac, die das Video hinter jedem nicht DRM-geschützten Link als MP4 oder MP3 speichert – eingefügte Links, Videoseiten und Streams, die eine Seite abspielt.",
	},
	home: {
		tagline: "Link einfügen. Video behalten.",
		subtitle:
			"Fetchly speichert das Video hinter einem Link als MP4 oder MP3 auf deinem Mac – füge einen Link von über 1.800 Websites ein oder öffne die Seite und spiele das Video ab. Kopiergeschützte DRM-Streams sind die Ausnahme.",
		download: "Für Mac herunterladen",
		requirements: "Kostenlos, für macOS 14 oder neuer auf Apple Silicon.",
		unsignedNote: "Unsignierter Build: macOS bittet beim ersten Start einmalig um Bestätigung.",
		closingTitle: "Füge deinen ersten Link ein.",
		stepsToggle: "Schritte anzeigen",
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
		waysTitle: "Zwei Wege, jedes Video zu speichern",
		ways: [
			{
				title: "Link einfügen",
				body: "Füge eine Videoseite, einen Beitrag oder eine direkte Video-URL ein. Fetchly liest den Link, listet alle gefundenen Auflösungen auf und speichert MP4 – oder nur den Ton als MP3. Auch M4A-Audio, ganze Playlists und Kanäle oder mehrere Links auf einmal.",
			},
			{
				title: "Seite öffnen",
				body: "Wenn eine Seite ihr Video erst beim Abspielen zeigt, öffne sie im integrierten Browser von Fetchly. Fetchly erkennt den Stream und lädt ihn mit deinem Login herunter.",
			},
		],
		featuresTitle: "Die Details",
		features: [
			{
				title: "MP4, das überall läuft",
				body: "Videos werden als H.264 und AAC gespeichert, also öffnen sie sich direkt in QuickTime und auf dem iPhone. Oder behalte nur die Tonspur als MP3. Untertitel lassen sich in die Datei einbetten.",
			},
			{
				title: "Pausieren, beenden, später weitermachen",
				body: "Mehrere Downloads laufen gleichzeitig. Pausiere einen Download oder beende Fetchly – der Vorgang wird nahtlos an der unterbrochenen Stelle fortgesetzt. Die Menüleiste zeigt, wie viele noch ausstehen.",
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
				body: "Unter MIT-Lizenz auf GitHub verfügbar. Die zugrundeliegende Engine yt-dlp wird täglich aktualisiert, um mit Änderungen der Webseiten Schritt zu halten.",
			},
			{
				title: "Nicht unterstützte Inhalte",
				body: "Kopiergeschützte DRM-Streams (z. B. von Netflix oder Disney+) bleiben verschlüsselt und können nicht gespeichert werden. Fetchly weist dich darauf hin, wenn eine Seite solchen Schutz nutzt.",
			},
		],
		firstOpenIntro:
			"Fetchly ist kostenlos und nicht von Apple notarisiert, deshalb bittet macOS dich beim ersten Öffnen um Bestätigung.",
		firstOpenSteps: [
			"Öffne Fetchly.dmg und ziehe Fetchly in den Ordner „Programme“.",
			"Öffne Fetchly. Wenn macOS meldet, dass die App nicht überprüft werden kann, klicke auf „Fertig“.",
			"Klicke in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“.",
			"Fetchly bittet um die Installation von yt-dlp (ca. 55 MB). Beim ersten Speichern eines Videos wird zusätzlich ffmpeg angefordert.",
		],
		legal:
			"Lade nur Videos herunter, die du behalten darfst, und beachte die Nutzungsbedingungen jeder Seite.",
	},
};
