export const en = {
	language: {
		label: "Language",
	},
	nav: {
		features: "How it works",
		setup: "First launch",
		download: "Download",
		menu: "Menu",
		skip: "Skip to content",
		issues: "Issues",
	},
	errors: {
		generic: "Something went wrong. Try again.",
	},
	errorBoundary: {
		title: "Something went wrong",
		retry: "Try again",
		reload: "Reload page",
		details: "Error details",
	},
	seo: {
		homeTitle: "Fetchly – Free Video Downloader for Mac",
		homeDescription:
			"Download videos as MP4 or save just the audio as MP3. Fetchly is free and open source, with support for links from over 1,800 sites.",
	},
	home: {
		tagline: "Paste a link. Keep the video.",
		subtitle:
			"Paste a link from over 1,800 sites or play the video in Fetchly’s built-in browser. Save it as MP4 or keep just the audio as MP3. DRM-protected streams aren’t supported.",
		download: "Download for Mac",
		requirements: "Free, for macOS 14 or later on Apple silicon.",
		unsignedNote: "Free and open source. Download directly from GitHub.",
		closingTitle: "Paste your first link.",
		demo: {
			get: "Get",
			downloadVideo: "Download Video",
			stream: "Video 1",
			allDownloads: "All Downloads",
			inProgress: "In Progress",
			finished: "Finished",
			browse: "Browse",
			general: "General",
		},
		waysTitle: "Two ways to download videos",
		ways: [
			{
				title: "Paste a link",
				body: "Paste a video page, a post, or a direct video URL. Fetchly reads the link, lists every resolution it finds, and saves MP4 — or just the audio as MP3. Also M4A audio, whole playlists and channels, or several links pasted at once.",
			},
			{
				title: "Open the page",
				body: "For a page that only reveals its video after you play it, open it in Fetchly's built-in browser. Fetchly catches the stream and downloads it with your sign-in.",
			},
		],
		featuresTitle: "The details",
		features: [
			{
				title: "MP4 that plays everywhere",
				body: "Video is saved as H.264 and AAC, so it opens in QuickTime and on iPhone. Or keep only the audio, as MP3. Subtitles can be embedded in the file.",
			},
			{
				title: "Pause, quit, pick up later",
				body: "Downloads run several at a time. Pause one or quit Fetchly, and it carries on where it stopped. The menu bar shows how many are left.",
			},
			{
				title: "Your sign-ins",
				body: "Videos only your account can see download too: sign in inside the built-in browser, or let Fetchly use Safari, Chrome or Firefox.",
			},
			{
				title: "Nothing leaves your Mac",
				body: "Video goes straight from the site to your Downloads folder. No Fetchly server, no account, no tracking.",
			},
			{
				title: "Open source",
				body: "GPL-3.0 licensed, on GitHub. yt-dlp, the engine underneath, is updated every day as sites change.",
			},
			{
				title: "What it can't save",
				body: "Copy-protected streams, like Netflix or Disney+, stay encrypted. Fetchly tells you when a page uses them.",
			},
		],
		firstOpenIntro: "Move Fetchly to Applications, then install the download tools when prompted.",
		firstOpenSteps: [
			"Open Fetchly.dmg and drag Fetchly to Applications.",
			"Open Fetchly from the Applications folder.",
			"If macOS blocks the first launch, open System Settings → Privacy & Security and choose Open Anyway.",
			"Fetchly asks to install yt-dlp, about 55 MB. The first time you save a video, it asks for ffmpeg too.",
		],
		legal: "Only download videos you have the right to keep, and respect each site's terms.",
	},
};

/** Every dictionary must implement this shape; a missing key fails the typecheck. */
export type Messages = typeof en;
