import type { Messages } from "./en";

export const zhCN: Messages = {
	language: {
		label: "语言",
	},
	nav: {
		features: "功能特性",
		setup: "首次启动",
		download: "下载",
		menu: "菜单",
		skip: "跳至正文",
		issues: "问题反馈",
	},
	errors: {
		generic: "出了点问题，请重试。",
	},
	errorBoundary: {
		title: "出错了",
		retry: "重试",
		reload: "重新加载页面",
		details: "错误详情",
	},
	seo: {
		homeTitle: "Fetchly – 免费的 Mac 视频下载器",
		homeDescription:
			"下载 MP4 视频，也能只保存 MP3 音频。Fetchly 免费开源，支持 1,800 多个网站的视频链接。",
	},
	home: {
		tagline: "粘贴链接，\n即可保存视频。",
		subtitle:
			"粘贴来自 1,800 多个受支持网站的视频链接，或在 Fetchly 的内置浏览器里播放视频。你可以保存 MP4 视频，也可以只保存 MP3 音频。受 DRM 保护的视频无法下载。",
		download: "下载 Mac 版",
		requirements: "免费，适用于搭载 Apple 芯片且运行 macOS 14 或更高版本的 Mac。",
		unsignedNote: "免费开源，可直接从 GitHub 下载。",
		closingTitle: "粘贴你的第一个链接。",
		demo: {
			get: "解析",
			downloadVideo: "下载视频",
			stream: "视频 1",
			allDownloads: "全部下载",
			inProgress: "进行中",
			finished: "已完成",
			browse: "浏览",
			general: "通用",
		},
		waysTitle: "下载视频的两种方式",
		ways: [
			{
				title: "粘贴链接",
				body: "粘贴视频页面、帖子或直接的视频链接。Fetchly 会读取链接，列出找到的所有分辨率并保存为 MP4——也可以只保存 MP3 音频。也支持 M4A 音频、整个播放列表或频道，以及一次粘贴多条链接。",
			},
			{
				title: "打开网页",
				body: "如果网页只有在播放后才显示视频，请在 Fetchly 的内置浏览器中打开它。Fetchly 会捕获视频流，并沿用你的登录状态下载。",
			},
		],
		featuresTitle: "功能细节",
		features: [
			{
				title: "随处可播的 MP4",
				body: "视频保存为兼容性极佳的 H.264 和 AAC 编码，可在 QuickTime 和 iPhone 上直接流畅播放。也可仅保留音频并存为 MP3。字幕可以嵌入文件。",
			},
			{
				title: "随时暂停、退出，稍后继续",
				body: "支持多个任务同时下载。暂停任务或退出 Fetchly，下次启动都能从断点处继续下载。菜单栏会显示还剩几个。",
			},
			{
				title: "沿用你的登录状态",
				body: "仅限登录账号观看的视频也能下载：直接在内置浏览器中登录，或让 Fetchly 读取 Safari、Chrome、Firefox 的登录状态与 Cookie。",
			},
			{
				title: "数据绝不离开你的 Mac",
				body: "视频直接从目标网站存入你的“下载”文件夹。无中转服务器，无需注册账号，绝无用户追踪。",
			},
			{
				title: "完全开源",
				body: "采用 GPL-3.0 开源协议，代码托管于 GitHub。底层引擎 yt-dlp 每天自动更新，紧跟各网站变动。",
			},
			{
				title: "关于不支持的内容",
				body: "受 DRM 版权保护的流媒体（如 Netflix、Disney+ 等）因加密限制无法下载。若网页使用了此类保护，Fetchly 会主动提示你。",
			},
		],
		firstOpenIntro: "将 Fetchly 移到「应用程序」文件夹，再按应用提示安装下载工具。",
		firstOpenSteps: [
			"打开 Fetchly.dmg，把 Fetchly 拖移到“应用程序”文件夹。",
			"从「应用程序」文件夹打开 Fetchly。",
			"如果 macOS 拦截首次打开，请在「系统设置」→「隐私与安全性」中点按「仍要打开」。",
			"Fetchly 会提示安装 yt-dlp（约 55 MB）。首次保存视频时，还会提示安装 ffmpeg。",
		],
		legal: "请仅下载您有权保存的视频，并遵守各网站的服务条款。",
	},
};
