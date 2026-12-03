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
		homeTitle: "Fetchly – Free Video Downloader for Mac | Any video link",
		homeDescription:
			"Fetchly is a free, open-source Mac app that saves the video behind any non-DRM link as MP4 or MP3 — pasted links, video pages, and streams a page plays.",
	},
	home: {
		tagline: "Paste a link. Keep the video.",
		subtitle:
			"Fetchly saves the video behind a link to your Mac as MP4 or MP3 — paste a link from 1,800+ sites, or open the page and play it. Copy-protected DRM streams are the exception.",
		download: "Download for Mac",
		requirements: "Free, for macOS 14 or later on Apple silicon.",
		unsignedNote: "Unsigned build: macOS asks you to confirm it once.",
		closingTitle: "Paste your first link.",
		stepsToggle: "Show the steps",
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
		waysTitle: "Two ways to save any video",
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
				body: "MIT licensed, on GitHub. yt-dlp, the engine underneath, is updated every day as sites change.",
			},
			{
				title: "What it can't save",
				body: "Copy-protected streams, like Netflix or Disney+, stay encrypted. Fetchly tells you when a page uses them.",
			},
		],
		firstOpenIntro:
			"Fetchly is free and not notarized by Apple, so macOS asks you to confirm it once.",
		firstOpenSteps: [
			"Open Fetchly.dmg and drag Fetchly to Applications.",
			"Open Fetchly. When macOS says it can't check it, click Done.",
			"In System Settings → Privacy & Security, click Open Anyway.",
			"Fetchly asks to install yt-dlp, about 55 MB. The first time you save a video, it asks for ffmpeg too.",
		],
		legal: "Only download videos you have the right to keep, and respect each site's terms.",
	},
};

/** Every dictionary must implement this shape; a missing key fails the typecheck. */
export type Messages = typeof en;
