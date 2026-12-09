# Fetchly

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · **Bahasa Indonesia**

Aplikasi Mac gratis dan open source yang menyimpan video di balik sebuah tautan sebagai MP4 atau MP3.

**[Unduh Fetchly.dmg](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14+, Apple silicon · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## Fitur

- **Tempel tautan**: [yt-dlp](https://github.com/yt-dlp/yt-dlp) membacanya (1.800+ situs); pilih resolusi, atau MP3. Juga audio M4A, seluruh playlist dan channel, atau beberapa tautan sekaligus.
- **Buka halamannya**: untuk halaman yang baru menampilkan video setelah diputar atau masuk akun, browser bawaan menangkap stream HLS/DASH.
- **MP4 yang bisa diputar di mana saja**: H.264 + AAC, terbuka di QuickTime dan iPhone. Subtitle bisa disematkan ke dalam file.
- **Antrean**: beberapa unduhan sekaligus; jeda, lanjutkan, tetap berlanjut setelah aplikasi ditutup. Bar menu menampilkan berapa yang tersisa.
- **Akun**: masuk di browser bawaan, atau gunakan cookie dari Safari, Chrome, Firefox, dan lainnya.
- **Hanya lokal**: tanpa server, tanpa akun, tanpa pelacakan. 13 bahasa, mode terang dan gelap.
- **Memperbarui sendiri**: yt-dlp setiap hari, aplikasi lewat pembaruan Sparkle yang ditandatangani.

Stream yang dilindungi DRM (Netflix, Disney+, …) tidak dapat disimpan.

## Pembukaan pertama

Untuk rilis resmi di GitHub, Fetchly ditandatangani dengan Developer ID dan image disk dinotarisasi oleh Apple sebelum dirilis.

1. Buka `Fetchly.dmg` dari tautan unduhan di atas.
2. Seret Fetchly ke folder Aplikasi, lalu buka dari folder tersebut.

Saat memerlukan alat (yt-dlp, QuickJS, atau ffmpeg), Fetchly meminta izin sebelum mengunduhnya ke `~/Library/Application Support/Fetchly/bin`. Fetchly memeriksa checksum SHA-256 setiap unduhan sebelum menjalankan alatnya.

## Pengembangan

Lihat [CONTRIBUTING.md](CONTRIBUTING.md). Arsitektur: [AGENTS.md](AGENTS.md). Keamanan: [SECURITY.md](SECURITY.md).

## Lisensi dan penafian

[GPL-3.0](LICENSE). yt-dlp, ffmpeg, dan QuickJS memakai lisensinya sendiri dan diunduh dari sumber aslinya, tidak didistribusikan ulang di sini.

Unduh hanya video yang berhak Anda simpan. Anda bertanggung jawab atas penggunaannya; mengunduh materi berhak cipta tanpa izin dapat melanggar hukum dan ketentuan situs. Fetchly tidak mengakali DRM, tidak menghosting atau mendistribusikan video, dan tidak berafiliasi dengan YouTube, Google, atau situs lain mana pun. Disediakan "apa adanya", tanpa jaminan.
