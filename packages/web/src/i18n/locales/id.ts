import type { Messages } from "./en";

export const id: Messages = {
	language: {
		label: "Bahasa",
	},
	nav: {
		features: "Cara kerja",
		setup: "Peluncuran pertama",
		download: "Unduh",
		menu: "Menu",
		skip: "Lompat ke konten",
		issues: "Masalah",
	},
	errors: {
		generic: "Terjadi kesalahan. Coba lagi.",
	},
	errorBoundary: {
		title: "Terjadi kesalahan",
		retry: "Coba lagi",
		reload: "Muat ulang halaman",
		details: "Detail kesalahan",
	},
	seo: {
		homeTitle: "Fetchly – Aplikasi Unduh Video Gratis untuk Mac",
		homeDescription:
			"Unduh video dalam format MP4 atau simpan audionya saja sebagai MP3. Fetchly gratis, bersumber terbuka, dan mendukung tautan dari lebih dari 1.800 situs.",
	},
	home: {
		tagline: "Tempel tautan. Simpan videonya.",
		subtitle:
			"Tempel tautan dari salah satu dari lebih dari 1.800 situs yang didukung, atau putar video di browser bawaan Fetchly. Simpan videonya sebagai MP4 atau audionya saja sebagai MP3. Video yang dilindungi DRM tidak bisa diunduh.",
		download: "Unduh untuk Mac",
		requirements: "Gratis, untuk macOS 14 atau lebih baru di Apple Silicon.",
		unsignedNote: "Gratis dan bersumber terbuka. Unduh langsung dari GitHub.",
		closingTitle: "Tempel tautan pertama Anda.",
		demo: {
			get: "Ambil",
			downloadVideo: "Unduh video",
			stream: "Video 1",
			allDownloads: "Semua unduhan",
			inProgress: "Sedang berjalan",
			finished: "Selesai",
			browse: "Jelajahi",
			general: "Umum",
		},
		waysTitle: "Dua cara mengunduh video",
		ways: [
			{
				title: "Tempel tautan",
				body: "Tempel halaman video, postingan, atau URL video langsung. Fetchly membaca tautan, menampilkan semua resolusi yang ditemukan, dan menyimpan MP4 — atau hanya audionya sebagai MP3. Juga audio M4A, seluruh playlist dan channel, atau beberapa tautan sekaligus.",
			},
			{
				title: "Buka halamannya",
				body: "Jika halaman baru menampilkan videonya setelah diputar, buka di browser bawaan Fetchly. Fetchly menangkap stream dan mengunduhnya dengan sesi login Anda.",
			},
		],
		featuresTitle: "Detailnya",
		features: [
			{
				title: "MP4 yang bisa diputar di mana saja",
				body: "Video disimpan sebagai H.264 dan AAC, jadi bisa dibuka langsung di QuickTime dan iPhone. Atau simpan audionya saja, sebagai MP3. Subtitle bisa disematkan ke dalam file.",
			},
			{
				title: "Jeda, keluar, lanjutkan nanti",
				body: "Beberapa unduhan dapat berjalan sekaligus. Jeda salah satu unduhan atau tutup Fetchly, proses akan dilanjutkan kembali tepat dari titik terakhir. Bar menu menampilkan berapa yang tersisa.",
			},
			{
				title: "Pertahankan sesi login",
				body: "Video privat yang hanya bisa dilihat akun Anda juga dapat diunduh: masuk melalui browser bawaan, atau izinkan Fetchly membaca sesi login dari Safari, Chrome, atau Firefox.",
			},
			{
				title: "Tidak ada data yang keluar dari Mac Anda",
				body: "Video langsung diunduh dari situs web ke folder Unduhan di Mac Anda. Tanpa server perantara Fetchly, tanpa perlu akun, dan tanpa pelacakan data.",
			},
			{
				title: "Sepenuhnya sumber terbuka",
				body: "Berlisensi GPL-3.0, di GitHub. Engine bawaan yt-dlp diperbarui setiap hari mengikuti perubahan pada setiap platform.",
			},
			{
				title: "Konten yang tidak didukung",
				body: "Stream yang dilindungi DRM (seperti Netflix atau Disney+) tetap terenkripsi dan tidak dapat disimpan. Fetchly akan memberi tahu jika suatu halaman menggunakannya.",
			},
		],
		firstOpenIntro:
			"Pindahkan Fetchly ke folder Applications, lalu pasang alat pengunduh saat diminta.",
		firstOpenSteps: [
			"Buka Fetchly.dmg dan seret Fetchly ke folder Aplikasi.",
			"Buka Fetchly dari folder Applications.",
			"Jika macOS memblokir pembukaan pertama, buka Pengaturan Sistem → Privasi & Keamanan, lalu pilih “Tetap Buka”.",
			"Fetchly meminta izin memasang yt-dlp, sekitar 55 MB. Saat pertama kali menyimpan video, Fetchly juga meminta ffmpeg.",
		],
		legal: "Unduh hanya video yang berhak Anda simpan, dan patuhi ketentuan setiap situs.",
	},
};
