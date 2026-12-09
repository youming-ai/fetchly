# Fetchly

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md)

링크 뒤의 동영상을 MP4 또는 MP3로 저장하는 무료 오픈 소스 Mac 앱입니다.

**[Fetchly.dmg 다운로드](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14 이상, Apple 실리콘 · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## 기능

- **링크 붙여넣기**: [yt-dlp](https://github.com/yt-dlp/yt-dlp)가 링크를 읽습니다(1,800개 이상 사이트). 해상도 또는 MP3를 선택하세요. M4A 오디오, 재생목록·채널 전체, 여러 링크 한 번에 붙여넣기도 지원합니다.
- **페이지 열기**: 재생하거나 로그인해야 동영상이 나타나는 페이지는 내장 브라우저로 열어 HLS/DASH 스트림을 잡아냅니다.
- **어디서나 재생되는 MP4**: H.264 + AAC, QuickTime과 iPhone에서 바로 열립니다. 자막을 파일에 포함할 수 있습니다.
- **대기열**: 여러 개를 동시에 다운로드하고, 일시 정지·이어받기가 가능하며 앱을 종료해도 이어집니다. 남은 개수는 메뉴 막대에 표시됩니다.
- **로그인**: 내장 브라우저에서 로그인하거나 Safari, Chrome, Firefox 등의 쿠키를 사용합니다.
- **로컬 전용**: 서버 없음, 가입 없음, 추적 없음. 13개 언어, 라이트·다크 모드.
- **자동 업데이트**: yt-dlp는 매일, 앱은 서명된 Sparkle 업데이트로 갱신됩니다.

DRM으로 보호된 스트림(Netflix, Disney+ 등)은 저장할 수 없습니다.

## 처음 실행

GitHub 공식 릴리스에서는 Fetchly를 Developer ID로 서명하고 디스크 이미지를 Apple 공증을 거쳐 게시합니다.

1. 위 다운로드 링크에서 받은 `Fetchly.dmg`를 엽니다.
2. Fetchly를 응용 프로그램 폴더로 드래그한 뒤 그곳에서 실행합니다.

도구(yt-dlp, QuickJS, ffmpeg)가 필요하면 Fetchly는 동의를 받은 뒤 `~/Library/Application Support/Fetchly/bin`에 다운로드합니다. 각 다운로드의 SHA-256 체크섬을 확인한 후 도구를 실행합니다.

## 개발

[CONTRIBUTING.md](CONTRIBUTING.md) 참고. 아키텍처: [AGENTS.md](AGENTS.md). 보안: [SECURITY.md](SECURITY.md).

## 라이선스 및 면책 조항

[GPL-3.0](LICENSE). yt-dlp, ffmpeg, QuickJS는 각자의 라이선스를 따르며 업스트림에서 내려받습니다(이 저장소에서 재배포하지 않음).

보관할 권리가 있는 동영상만 다운로드하세요. 사용에 대한 책임은 사용자에게 있으며, 저작권이 있는 콘텐츠를 허가 없이 내려받으면 법률과 사이트 약관을 위반할 수 있습니다. Fetchly는 DRM을 우회하지 않고, 동영상을 호스팅하거나 배포하지 않으며, YouTube, Google 및 기타 사이트와 관련이 없습니다. 본 소프트웨어는 어떠한 보증 없이 "있는 그대로" 제공됩니다.
