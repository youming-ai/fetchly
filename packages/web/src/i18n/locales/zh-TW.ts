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
		homeTitle: "Fetchly – 免費的 Mac 影片下載工具",
		homeDescription:
			"下載 MP4 影片，也能單獨儲存 MP3 音訊。Fetchly 免費開源，支援 1,800 多個網站的影片連結。",
	},
	home: {
		tagline: "貼上連結，\n即可儲存影片。",
		subtitle:
			"貼上來自 1,800 多個支援網站的影片連結，或在 Fetchly 的內建瀏覽器播放影片。你可以儲存 MP4 影片，也可以只保留 MP3 音訊。受 DRM 保護的影片無法下載。",
		download: "下載 Mac 版",
		requirements: "免費，適用於搭載 Apple 晶片且執行 macOS 14 或以上版本的 Mac。",
		unsignedNote: "GitHub 發行版：首次啟動指南",
		closingTitle: "準備好儲存第一部影片了嗎？",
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
		waysTitle: "下載影片的兩種方式",
		ways: [
			{
				title: "貼上連結",
				body: "貼上影片網頁、貼文或影片的直接網址。你可以從 Fetchly 找到的解析度中選擇，將影片儲存為 MP4，也可只儲存 MP3 或 M4A 音訊。還可以下載整份播放清單或整個頻道，或一次貼上多個連結。",
			},
			{
				title: "開啟網頁",
				body: "如果網頁只有在播放後才顯示影片，請在 Fetchly 的內建瀏覽器中開啟它。Fetchly 會擷取串流，並沿用你的登入狀態下載。",
			},
		],
		featuresTitle: "功能細節",
		features: [
			{
				title: "可在 QuickTime 和 iPhone 上播放的 MP4",
				body: "影片儲存為相容性極佳的 H.264 與 AAC 編碼，可在 QuickTime 和 iPhone 上直接順暢播放。也可以只保留音訊存為 MP3。字幕可以嵌入檔案。",
			},
			{
				title: "隨時暫停、關閉，稍後繼續",
				body: "可以同時下載多個項目。暫停下載或結束 Fetchly 後，你可以從中斷處繼續。選單列會顯示還有多少項未完成。",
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
				body: "採用 GPL-3.0 開源授權，原始碼託管於 GitHub。核心引擎 yt-dlp 每日自動更新，隨時跟進各網站變更。",
			},
			{
				title: "關於不支援的受限內容",
				body: "受 DRM 數位版權保護的串流（如 Netflix、Disney+ 等）因加密限制無法儲存。若網頁使用了此類保護，Fetchly 會主動提示你。",
			},
		],
		firstOpenIntro:
			"GitHub 正式發布流程會使用 Developer ID 簽署 Fetchly，並在磁碟映像通過 Apple 公證後才發布。",
		firstOpenSteps: [
			"開啟 Fetchly.dmg，將 Fetchly 拖移至「應用程式」檔案夾。",
			"從「應用程式」資料夾開啟 Fetchly。",
			"如果 macOS 阻止 Fetchly 開啟，請使用上方的下載按鈕重新下載。",
			"Fetchly 會先徵求同意，再安裝 yt-dlp 和 QuickJS。首次儲存影片時，也會詢問是否安裝 ffmpeg。",
		],
		legal: "請僅下載你有權保留的影片，並遵守各網站的服務條款。",
	},
};
