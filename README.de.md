# Fetchly

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Deutsch** · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md)

Eine kostenlose Open-Source-App für den Mac, die das Video hinter einem Link als MP4 oder MP3 speichert.

**[Fetchly.dmg herunterladen](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14+, Apple Silicon · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## Funktionen

- **Link einfügen**: [yt-dlp](https://github.com/yt-dlp/yt-dlp) liest ihn (über 1.800 Websites); Auflösung wählen oder MP3. Auch M4A-Audio, ganze Playlists und Kanäle oder mehrere Links auf einmal.
- **Seite öffnen**: Zeigt eine Seite ihr Video erst nach dem Abspielen oder Anmelden, fängt der eingebaute Browser den HLS/DASH-Stream ab.
- **MP4, das überall läuft**: H.264 + AAC, öffnet sich in QuickTime und auf dem iPhone. Untertitel lassen sich in die Datei einbetten.
- **Warteschlange**: mehrere Downloads gleichzeitig; pausieren, fortsetzen, übersteht das Beenden. Die Menüleiste zeigt, wie viele noch ausstehen.
- **Anmeldungen**: im eingebauten Browser anmelden oder Cookies aus Safari, Chrome, Firefox und anderen nutzen.
- **Nur lokal**: kein Server, kein Konto, kein Tracking. 13 Sprachen, hell und dunkel.
- **Aktualisiert sich selbst**: yt-dlp täglich, die App per signiertem Sparkle-Update.

DRM-geschützte Streams (Netflix, Disney+, …) lassen sich nicht speichern.

## Erster Start

Für offizielle GitHub-Releases wird Fetchly mit einer Developer ID signiert. Das Disk-Image wird vor der Veröffentlichung von Apple notarisiert.

1. Öffne `Fetchly.dmg` über den Downloadlink oben.
2. Ziehe Fetchly in den Ordner „Programme“ und öffne es von dort.

Wenn Fetchly ein Tool benötigt (yt-dlp, QuickJS oder ffmpeg), fragt es vor dem Download nach deiner Zustimmung. Die Tools landen in `~/Library/Application Support/Fetchly/bin`. Fetchly prüft ihre SHA-256-Prüfsummen, bevor es sie ausführt.

## Entwicklung

Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Architektur: [AGENTS.md](AGENTS.md). Sicherheit: [SECURITY.md](SECURITY.md).

## Lizenz und Haftungsausschluss

[GPL-3.0](LICENSE). yt-dlp, ffmpeg und QuickJS behalten ihre eigenen Lizenzen und werden direkt von der Quelle geladen, nicht hier weiterverbreitet.

Lade nur Videos herunter, die du behalten darfst. Du bist für die Nutzung verantwortlich; urheberrechtlich geschütztes Material ohne Erlaubnis herunterzuladen kann gegen Gesetze und die Nutzungsbedingungen der Website verstoßen. Fetchly umgeht kein DRM, hostet oder verbreitet keine Videos und steht in keiner Verbindung zu YouTube, Google oder anderen Websites. Bereitgestellt „wie besehen“, ohne Gewährleistung.
