import type { Messages } from "./en";

export const zhTW: Messages = {
	language: {
		label: "語言",
	},
	nav: {
		features: "功能特色",
		setup: "首次啟動",
		download: "下載",
		menu: "選單",
		skip: "跳至主要內容",
		issues: "問題回報",
	},
	errors: {
		generic: "發生錯誤，請再試一次。",
	},
	errorBoundary: {
		title: "發生錯誤",
		retry: "再試一次",
		reload: "重新載入頁面",
		details: "錯誤詳細資訊",
	},
	seo: {
		homeTitle: "Fetchly – 免費的 Mac 影片下載器 | 支援任意影片連結",
		homeDescription:
			"Fetchly 是一款免費開源的 Mac 應用程式，可將任意非 DRM 保護的影片連結儲存為 MP4 或 MP3——貼上的連結、影片頁面，以及網頁中播放的串流。",
	},
	home: {
		tagline: "貼上連結，\n即可儲存影片。",
		subtitle:
			"Fetchly 能把連結中的影片儲存到你的 Mac，格式為 MP4 或 MP3——貼上 1,800 多個網站的連結，或開啟網頁播放影片即可。受 DRM 保護的串流除外。",
		download: "下載 Mac 版",
		requirements: "免費，適用於搭載 Apple 晶片且執行 macOS 14 或以上版本的 Mac。",
		unsignedNote: "未簽署版本：macOS 會在首次開啟時提示確認一次。",
		closingTitle: "貼上你的第一個連結。",
		stepsToggle: "查看操作步驟",
		demo: {
			get: "解析",
			downloadVideo: "下載影片",
			stream: "影片 1",
			allDownloads: "所有下載",
			inProgress: "進行中",
			finished: "已完成",
			browse: "瀏覽",
			general: "一般",
		},
		waysTitle: "兩種儲存任意影片的方式",
		ways: [
			{
				title: "貼上連結",
				body: "貼上影片頁面、貼文或直接的影片連結。Fetchly 會讀取連結，列出找到的所有解析度並儲存為 MP4——也可以只儲存 MP3 音訊。也支援 M4A 音訊、整個播放清單或頻道，以及一次貼上多個連結。",
			},
			{
				title: "開啟網頁",
				body: "如果網頁只有在播放後才顯示影片，請在 Fetchly 的內建瀏覽器中開啟它。Fetchly 會擷取串流，並沿用你的登入狀態下載。",
			},
		],
		featuresTitle: "特色細節",
		features: [
			{
				title: "隨處皆可播放的 MP4",
				body: "影片儲存為相容性極佳的 H.264 與 AAC 編碼，可在 QuickTime 和 iPhone 上直接順暢播放。也可以只保留音訊存為 MP3。字幕可以嵌入檔案。",
			},
			{
				title: "隨時暫停、關閉，稍後繼續",
				body: "支援多個任務同時下載。暫停任一任務或結束 Fetchly，下次啟動都會從中斷處斷點續傳。選單列會顯示還剩幾個。",
			},
			{
				title: "沿用你的登入狀態",
				body: "只有特定帳號才能觀看的私人影片也能下載：直接在內建瀏覽器中登入，或允許 Fetchly 讀取 Safari、Chrome 或 Firefox 的登入狀態與 Cookie。",
			},
			{
				title: "資料絕不離開你的 Mac",
				body: "影片直接從來源網站存入你的「下載項目」檔案夾。無中繼伺服器，無需註冊帳號，絕不追蹤使用者資料。",
			},
			{
				title: "完全開源",
				body: "採用 MIT 開源授權，原始碼託管於 GitHub。核心引擎 yt-dlp 每日自動更新，隨時跟進各網站變更。",
			},
			{
				title: "關於不支援的受限內容",
				body: "受 DRM 數位版權保護的串流（如 Netflix、Disney+ 等）因加密限制無法儲存。若網頁使用了此類保護，Fetchly 會主動提示你。",
			},
		],
		firstOpenIntro:
			"Fetchly 是一款免費開源軟體，未經 Apple 公證，因此 macOS 在首次開啟時需要確認一次。",
		firstOpenSteps: [
			"開啟 Fetchly.dmg，將 Fetchly 拖移至「應用程式」檔案夾。",
			"開啟 Fetchly。當 macOS 提示無法確認開發者身分時，按一下「完成」。",
			"前往「系統設定」→「隱私權與安全性」，按一下「強制打開」。",
			"Fetchly 會提示安裝 yt-dlp（約 55 MB）。首次儲存影片時，還會提示安裝 ffmpeg。",
		],
		legal: "請僅下載你有合法保留權限的影片，並嚴格遵守各網站的使用條款。",
	},
};
