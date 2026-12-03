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
		homeTitle: "Fetchly – Pengunduh Video Gratis untuk Mac | Tautan video apa pun",
		homeDescription:
			"Fetchly adalah aplikasi Mac gratis dan open source yang menyimpan video di balik tautan apa pun yang tidak dilindungi DRM sebagai MP4 atau MP3 — tautan yang ditempel, halaman video, dan stream yang diputar halaman.",
	},
	home: {
		tagline: "Tempel tautan. Simpan videonya.",
		subtitle:
			"Fetchly menyimpan video di balik sebuah tautan ke Mac Anda sebagai MP4 atau MP3 — tempel tautan dari 1.800+ situs, atau buka halamannya dan putar videonya. Stream yang dilindungi DRM adalah pengecualian.",
		download: "Unduh untuk Mac",
		requirements: "Gratis, untuk macOS 14 atau lebih baru di Apple Silicon.",
		unsignedNote:
			"Build tanpa sertifikat Apple: macOS akan meminta konfirmasi satu kali saat pertama dibuka.",
		closingTitle: "Tempel tautan pertama Anda.",
		stepsToggle: "Lihat langkah-langkahnya",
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
		waysTitle: "Dua cara menyimpan video apa pun",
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
				body: "Berlisensi MIT, di GitHub. Engine bawaan yt-dlp diperbarui setiap hari mengikuti perubahan pada setiap platform.",
			},
			{
				title: "Konten yang tidak didukung",
				body: "Stream dengan perlindungan DRM anticopy (seperti Netflix atau Disney+) tetap terenkripsi dan tidak dapat disimpan. Fetchly akan memberi tahu jika suatu halaman menggunakannya.",
			},
		],
		firstOpenIntro:
			"Fetchly gratis dan tidak dinotarisasi oleh Apple, jadi macOS meminta Anda mengonfirmasinya sekali saat pertama dibuka.",
		firstOpenSteps: [
			"Buka Fetchly.dmg dan seret Fetchly ke folder Aplikasi.",
			"Buka Fetchly. Saat macOS menampilkan pesan tidak dapat memeriksa pengembang, klik “Selesai”.",
			"Di Pengaturan Sistem → Privasi & Keamanan, klik “Tetap Buka”.",
			"Fetchly meminta izin memasang yt-dlp, sekitar 55 MB. Saat pertama kali menyimpan video, Fetchly juga meminta ffmpeg.",
		],
		legal: "Unduh hanya video yang berhak Anda simpan, dan patuhi ketentuan setiap situs.",
	},
};
