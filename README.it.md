# Fetchly

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · **Italiano** · [Português](README.pt.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md)

Un'app per Mac gratuita e open source che salva il video dietro un link in MP4 o MP3.

**[Scarica Fetchly.dmg](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14+, Apple silicon · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## Funzioni

- **Incolla un link**: [yt-dlp](https://github.com/yt-dlp/yt-dlp) lo legge (oltre 1.800 siti); scegli una risoluzione o MP3. Anche audio M4A, playlist e canali interi, o più link insieme.
- **Apri la pagina**: se il video compare solo dopo la riproduzione o l'accesso, il browser integrato cattura lo stream HLS/DASH.
- **MP4 che si apre ovunque**: H.264 + AAC, si apre in QuickTime e su iPhone. I sottotitoli possono essere incorporati nel file.
- **Coda**: più download insieme; pausa, ripresa, anche dopo aver chiuso l'app. La barra dei menu mostra quanti ne mancano.
- **Accessi**: accedi nel browser integrato o usa i cookie di Safari, Chrome, Firefox e altri.
- **Solo in locale**: nessun server, nessun account, nessun tracciamento. 13 lingue, chiaro e scuro.
- **Si aggiorna da sé**: yt-dlp ogni giorno, l'app con aggiornamenti Sparkle firmati.

Gli stream protetti da DRM (Netflix, Disney+…) non si possono salvare.

## Primo avvio

Per le versioni ufficiali su GitHub, Fetchly viene firmato con un certificato Developer ID e l’immagine disco viene autenticata da Apple prima della pubblicazione.

1. Apri `Fetchly.dmg` dal link per il download qui sopra.
2. Trascina Fetchly in Applicazioni, poi aprilo da lì.

Quando serve uno strumento (yt-dlp, QuickJS o ffmpeg), Fetchly chiede il tuo consenso prima di scaricarlo in `~/Library/Application Support/Fetchly/bin`. Verifica il checksum SHA-256 di ogni download prima di eseguire lo strumento.

## Sviluppo

Vedi [CONTRIBUTING.md](CONTRIBUTING.md). Architettura: [AGENTS.md](AGENTS.md). Sicurezza: [SECURITY.md](SECURITY.md).

## Licenza e avvertenze

[GPL-3.0](LICENSE). yt-dlp, ffmpeg e QuickJS mantengono le proprie licenze e vengono scaricati dalla fonte, non ridistribuiti qui.

Scarica solo video che hai il diritto di conservare. L'uso è sotto la tua responsabilità; scaricare materiale protetto da copyright senza permesso può violare la legge e i termini del sito. Fetchly non aggira i DRM, non ospita né distribuisce video e non è affiliato a YouTube, Google o altri siti. Fornito "così com'è", senza garanzia.
