# Fetchly

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · **Português** · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md)

Um app gratuito e de código aberto para Mac que salva o vídeo por trás de um link em MP4 ou MP3.

**[Baixar Fetchly.dmg](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14+, Apple silicon · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## Recursos

- **Cole um link**: o [yt-dlp](https://github.com/yt-dlp/yt-dlp) lê o link (mais de 1.800 sites); escolha uma resolução ou MP3. Também áudio M4A, playlists e canais inteiros, ou vários links de uma vez.
- **Abra a página**: se o vídeo só aparece depois de reproduzir ou entrar na conta, o navegador integrado captura o stream HLS/DASH.
- **MP4 que toca em qualquer lugar**: H.264 + AAC, abre no QuickTime e no iPhone. As legendas podem ir dentro do arquivo.
- **Fila**: vários downloads ao mesmo tempo; pause, retome e continue depois de fechar o app. A barra de menus mostra quantos faltam.
- **Contas**: entre no navegador integrado ou use os cookies do Safari, Chrome, Firefox e outros.
- **Só no seu Mac**: sem servidor, sem conta, sem rastreamento. 13 idiomas, claro e escuro.
- **Atualiza sozinho**: o yt-dlp todo dia, o app com atualizações Sparkle assinadas.

Streams protegidos por DRM (Netflix, Disney+…) não podem ser salvos.

## Primeira abertura

Nas versões oficiais do GitHub, o Fetchly é assinado com um certificado Developer ID, e a imagem de disco é notarizada pela Apple antes da publicação.

1. Abra o `Fetchly.dmg` obtido pelo link de download acima.
2. Arraste o Fetchly para a pasta Aplicativos e abra-o de lá.

Quando precisa de uma ferramenta (yt-dlp, QuickJS ou ffmpeg), o Fetchly pede sua permissão antes de baixá-la em `~/Library/Application Support/Fetchly/bin`. O app confere a soma de verificação SHA-256 de cada download antes de executar a ferramenta.

## Desenvolvimento

Veja [CONTRIBUTING.md](CONTRIBUTING.md). Arquitetura: [AGENTS.md](AGENTS.md). Segurança: [SECURITY.md](SECURITY.md).

## Licença e aviso legal

[GPL-3.0](LICENSE). yt-dlp, ffmpeg e QuickJS mantêm suas próprias licenças e são baixados da origem, não redistribuídos aqui.

Baixe apenas vídeos que você tem o direito de guardar. O uso é de sua responsabilidade; baixar material protegido por direitos autorais sem permissão pode violar a lei e os termos do site. O Fetchly não contorna DRM, não hospeda nem distribui vídeos e não tem vínculo com YouTube, Google ou qualquer outro site. Fornecido "no estado em que se encontra", sem garantia.
