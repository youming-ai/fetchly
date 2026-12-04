import type { Messages } from "./en";

export const it: Messages = {
	language: {
		label: "Lingua",
	},
	nav: {
		features: "Come funziona",
		setup: "Primo avvio",
		download: "Scarica",
		menu: "Menu",
		skip: "Vai al contenuto",
		issues: "Problemi",
	},
	errors: {
		generic: "Qualcosa è andato storto. Riprova.",
	},
	errorBoundary: {
		title: "Qualcosa è andato storto",
		retry: "Riprova",
		reload: "Ricarica la pagina",
		details: "Dettagli dell'errore",
	},
	seo: {
		homeTitle: "Fetchly – Downloader di video gratuito per Mac | Qualsiasi link video",
		homeDescription:
			"Fetchly è un'app per Mac gratuita e open source che salva il video dietro qualsiasi link non protetto da DRM in MP4 o MP3: link incollati, pagine video e stream riprodotti da una pagina.",
	},
	home: {
		tagline: "Incolla un link. Tieni il video.",
		subtitle:
			"Fetchly salva sul tuo Mac il video dietro un link, in MP4 o MP3: incolla un link da oltre 1.800 siti, oppure apri la pagina e avvia il video. Gli stream protetti da DRM sono l'eccezione.",
		download: "Scarica per Mac",
		requirements: "Gratis, per macOS 14 o successivo su Apple Silicon.",
		unsignedNote:
			"Open source, fuori dall'App Store: macOS chiede conferma una volta prima della prima apertura.",
		closingTitle: "Incolla il tuo primo link.",
		demo: {
			get: "Scarica",
			downloadVideo: "Scarica video",
			stream: "Video 1",
			allDownloads: "Tutti i download",
			inProgress: "In corso",
			finished: "Completati",
			browse: "Sfoglia",
			general: "Generali",
		},
		waysTitle: "Due modi per salvare qualsiasi video",
		ways: [
			{
				title: "Incolla un link",
				body: "Incolla una pagina video, un post o l’URL diretto di un video. Fetchly legge il link, mostra tutte le risoluzioni trovate e salva in MP4, oppure solo l’audio in MP3. Anche audio M4A, playlist e canali interi, o più link insieme.",
			},
			{
				title: "Apri la pagina",
				body: "Se una pagina mostra il video solo dopo averlo avviato, aprila nel browser integrato di Fetchly. Fetchly intercetta lo stream e lo scarica con la tua sessione di accesso.",
			},
		],
		featuresTitle: "I dettagli",
		features: [
			{
				title: "MP4 che si apre ovunque",
				body: "Il video viene salvato in H.264 e AAC, quindi si apre direttamente in QuickTime e su iPhone. Oppure tieni solo l’audio, in MP3. I sottotitoli possono essere incorporati nel file.",
			},
			{
				title: "Metti in pausa, esci, riprendi",
				body: "Più download procedono alla volta. Mettine uno in pausa o chiudi Fetchly: la procedura riprenderà esattamente da dove si era interrotta. La barra dei menu mostra quanti ne mancano.",
			},
			{
				title: "Mantieni i tuoi accessi",
				body: "Scarica anche i video visibili solo con il tuo account: accedi nel browser integrato o consenti a Fetchly di utilizzare le sessioni di Safari, Chrome o Firefox.",
			},
			{
				title: "Niente lascia il tuo Mac",
				body: "I video vengono scaricati direttamente dal sito alla tua cartella Download. Nessun server Fetchly intermedio, nessun account richiesto, nessun tracciamento.",
			},
			{
				title: "Totalmente open source",
				body: "Licenza GPL-3.0, su GitHub. yt-dlp, il motore sottostante, si aggiorna quotidianamente per adeguarsi alle modifiche dei siti.",
			},
			{
				title: "Contenuti non supportati",
				body: "Gli stream protetti da DRM anticopia (come Netflix o Disney+) restano cifrati e non possono essere salvati. Fetchly ti avvisa quando una pagina li utilizza.",
			},
		],
		firstOpenIntro:
			"Fetchly è gratuito e non è autenticato da Apple, quindi macOS ti chiede di confermarlo una volta.",
		firstOpenSteps: [
			"Apri Fetchly.dmg e trascina Fetchly nella cartella Applicazioni.",
			"Apri Fetchly. Quando macOS dice che non può verificarlo, fai clic su “Fine”.",
			"In Impostazioni di Sistema → Privacy e sicurezza, fai clic su “Apri comunque”.",
			"Fetchly chiede di installare yt-dlp, circa 55 MB. Quando salvi il primo video, chiede anche ffmpeg.",
		],
		legal:
			"Scarica solo i video che hai il diritto di conservare e rispetta le condizioni di ogni sito.",
	},
};
