# Fetchly

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · **Español** · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md)

Una app gratuita y de código abierto para Mac que guarda el vídeo de un enlace como MP4 o MP3.

**[Descargar Fetchly.dmg](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14+, Apple silicon · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## Funciones

- **Pega un enlace**: [yt-dlp](https://github.com/yt-dlp/yt-dlp) lo lee (más de 1.800 sitios); elige una resolución o MP3. También audio M4A, listas y canales completos, o varios enlaces a la vez.
- **Abre la página**: si el vídeo solo aparece tras reproducirlo o iniciar sesión, el navegador integrado captura el stream HLS/DASH.
- **MP4 que se reproduce en todas partes**: H.264 + AAC, se abre en QuickTime y en el iPhone. Los subtítulos pueden ir dentro del archivo.
- **Cola**: varias descargas a la vez; pausa, reanuda y sigue tras cerrar la app. La barra de menús muestra cuántas quedan.
- **Sesiones**: inicia sesión en el navegador integrado o usa las cookies de Safari, Chrome, Firefox y otros.
- **Solo local**: sin servidor, sin cuenta, sin rastreo. 13 idiomas, modo claro y oscuro.
- **Se actualiza solo**: yt-dlp a diario y la app con actualizaciones firmadas de Sparkle.

Los streams protegidos con DRM (Netflix, Disney+…) no se pueden guardar.

## Primer inicio

Para las versiones oficiales de GitHub, Fetchly se firma con un certificado Developer ID y Apple notariza la imagen de disco antes de publicarla.

1. Abre `Fetchly.dmg` desde el enlace de descarga de arriba.
2. Arrastra Fetchly a Aplicaciones y ábrelo desde allí.

Cuando necesita una herramienta (yt-dlp, QuickJS o ffmpeg), Fetchly pide permiso antes de descargarla en `~/Library/Application Support/Fetchly/bin`. Comprueba la suma SHA-256 de cada descarga antes de ejecutar la herramienta.

## Desarrollo

Consulta [CONTRIBUTING.md](CONTRIBUTING.md). Arquitectura: [AGENTS.md](AGENTS.md). Seguridad: [SECURITY.md](SECURITY.md).

## Licencia y aviso legal

[GPL-3.0](LICENSE). yt-dlp, ffmpeg y QuickJS mantienen sus propias licencias y se descargan de su origen, no se redistribuyen aquí.

Descarga solo vídeos que tengas derecho a conservar. Eres responsable del uso que hagas; descargar material con derechos de autor sin permiso puede infringir la ley y las condiciones del sitio. Fetchly no elude el DRM, no aloja ni distribuye vídeos y no está afiliado a YouTube, Google ni a ningún otro sitio. Se ofrece «tal cual», sin garantía.
