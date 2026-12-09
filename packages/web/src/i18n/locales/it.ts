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
		homeTitle: "Fetchly – Scarica video gratis sul Mac",
		homeDescription:
			"Scarica video in MP4 o salva solo l’audio in MP3. Fetchly è gratis, open source e supporta i link di oltre 1.800 siti.",
	},
	home: {
		tagline: "Incolla un link. Tieni il video.",
		subtitle:
			"Incolla un link da uno degli oltre 1.800 siti supportati o riproduci il video nel browser integrato di Fetchly. Salva il video in MP4 o solo l’audio in MP3. I contenuti protetti da DRM non si possono scaricare.",
		download: "Scarica per Mac",
		requirements: "Gratis, per macOS 14 o successivo su Apple Silicon.",
		unsignedNote: "Versione GitHub: guida al primo avvio",
		closingTitle: "Vuoi salvare il tuo primo video?",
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
		waysTitle: "Due modi per scaricare video",
		ways: [
			{
				title: "Incolla un link",
				body: "Incolla il link a una pagina video o a un post, oppure l’URL diretto del video. Scegli una delle risoluzioni trovate da Fetchly e salva il video in MP4 o solo l’audio in MP3 o M4A. Puoi anche scaricare intere playlist e canali o incollare più link insieme.",
			},
			{
				title: "Apri la pagina",
				body: "Se una pagina mostra il video solo dopo averlo avviato, aprila nel browser integrato di Fetchly. Fetchly intercetta lo stream e lo scarica con la tua sessione di accesso.",
			},
		],
		featuresTitle: "I dettagli",
		features: [
			{
				title: "MP4 per QuickTime e iPhone",
				body: "Il video viene salvato in H.264 e AAC, quindi si apre direttamente in QuickTime e su iPhone. Oppure tieni solo l’audio, in MP3. I sottotitoli possono essere incorporati nel file.",
			},
			{
				title: "Metti in pausa, esci, riprendi",
				body: "Puoi scaricare più contenuti alla volta. Se metti in pausa un download o chiudi Fetchly, puoi riprenderlo da dove l’hai lasciato. La barra dei menu mostra quanti download restano.",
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
				body: "Gli stream protetti da DRM (come Netflix o Disney+) restano cifrati e non possono essere salvati. Fetchly ti avvisa quando una pagina li utilizza.",
			},
		],
		firstOpenIntro:
			"Per le versioni ufficiali su GitHub, Fetchly viene firmato con un certificato Developer ID e l’immagine disco viene autenticata da Apple prima della pubblicazione.",
		firstOpenSteps: [
			"Apri Fetchly.dmg e trascina Fetchly nella cartella Applicazioni.",
			"Apri Fetchly dalla cartella Applicazioni.",
			"Se macOS blocca Fetchly, scaricalo di nuovo con il pulsante di download qui sopra.",
			"Fetchly chiede il tuo consenso per installare yt-dlp e QuickJS. Quando salvi il primo video, chiede di installare anche ffmpeg.",
		],
		legal:
			"Scarica solo i video che hai il diritto di conservare e rispetta le condizioni di ogni sito.",
	},
};
