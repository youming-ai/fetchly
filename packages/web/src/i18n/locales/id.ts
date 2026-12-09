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
		unsignedNote: "Versi GitHub: panduan membuka aplikasi pertama kali",
		closingTitle: "Siap menyimpan video pertama Anda?",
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
				body: "Tempel tautan ke halaman video atau postingan, atau masukkan URL langsung ke video. Pilih salah satu resolusi yang ditemukan Fetchly, lalu simpan video sebagai MP4 atau audionya saja sebagai MP3 atau M4A. Anda juga bisa mengunduh seluruh playlist atau kanal, atau menempel beberapa tautan sekaligus.",
			},
			{
				title: "Buka halamannya",
				body: "Jika halaman baru menampilkan videonya setelah diputar, buka di browser bawaan Fetchly. Fetchly menangkap stream dan mengunduhnya dengan sesi login Anda.",
			},
		],
		featuresTitle: "Detailnya",
		features: [
			{
				title: "MP4 untuk QuickTime dan iPhone",
				body: "Video disimpan sebagai H.264 dan AAC, jadi bisa dibuka langsung di QuickTime dan iPhone. Atau simpan audionya saja, sebagai MP3. Subtitle bisa disematkan ke dalam file.",
			},
			{
				title: "Jeda, keluar, lanjutkan nanti",
				body: "Jalankan beberapa unduhan sekaligus. Jika Anda menjeda unduhan atau menutup Fetchly, Anda bisa melanjutkan dari titik terakhir. Jumlah unduhan yang tersisa ditampilkan di bilah menu.",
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
			"Untuk rilis resmi di GitHub, Fetchly ditandatangani dengan Developer ID dan image disk dinotarisasi oleh Apple sebelum dirilis.",
		firstOpenSteps: [
			"Buka Fetchly.dmg dan seret Fetchly ke folder Aplikasi.",
			"Buka Fetchly dari folder Aplikasi.",
			"Jika macOS memblokir Fetchly, unduh ulang lewat tombol unduh di atas.",
			"Fetchly meminta izin untuk memasang yt-dlp dan QuickJS. Saat Anda pertama kali menyimpan video, Fetchly juga meminta izin untuk memasang ffmpeg.",
		],
		legal: "Unduh hanya video yang berhak Anda simpan, dan patuhi ketentuan setiap situs.",
	},
};
