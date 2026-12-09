import type { Messages } from "./en";

export const ja: Messages = {
	language: {
		label: "言語",
	},
	nav: {
		features: "機能と特徴",
		setup: "初回起動",
		download: "ダウンロード",
		menu: "メニュー",
		skip: "本文へスキップ",
		issues: "不具合報告",
	},
	errors: {
		generic: "問題が発生しました。もう一度お試しください。",
	},
	errorBoundary: {
		title: "問題が発生しました",
		retry: "再試行",
		reload: "ページを再読み込み",
		details: "エラーの詳細",
	},
	seo: {
		homeTitle: "Fetchly – Mac用の無料動画ダウンローダー",
		homeDescription:
			"動画をMP4で、音声だけならMP3で保存。Fetchlyは1,800以上のサイトに対応する、無料のオープンソースMacアプリです。",
	},
	home: {
		tagline: "リンクを貼るだけで、\n動画を手元に。",
		subtitle:
			"1,800以上の対応サイトから動画のリンクを貼り付けるか、Fetchlyの内蔵ブラウザで動画を再生。動画はMP4、音声だけならMP3で保存できます。DRMで保護された動画は保存できません。",
		download: "Mac版をダウンロード",
		requirements: "無料。Apple Silicon 搭載、macOS 14 以降に対応。",
		unsignedNote: "GitHub 配布版の初回起動ガイド",
		closingTitle: "最初の動画を保存してみませんか？",
		demo: {
			get: "取得",
			downloadVideo: "動画を保存",
			stream: "動画 1",
			allDownloads: "すべてのダウンロード",
			inProgress: "進行中",
			finished: "完了",
			browse: "ブラウズ",
			general: "一般",
		},
		waysTitle: "動画を保存する2つの方法",
		ways: [
			{
				title: "リンクを貼る",
				body: "動画ページや投稿へのリンク、または動画の直接 URL を貼り付けます。Fetchly が検出した解像度から選んで MP4 で保存するか、音声だけを MP3 や M4A で保存できます。再生リストやチャンネルをまとめてダウンロードしたり、複数のリンクを一度に貼り付けたりすることもできます。",
			},
			{
				title: "ページを開く",
				body: "再生して初めて動画が現れるページは、Fetchlyの内蔵ブラウザで開いてください。Fetchlyがストリームを捕捉し、ログイン状態のまま保存します。",
			},
		],
		featuresTitle: "詳しい特徴",
		features: [
			{
				title: "QuickTime や iPhone で再生できる MP4",
				body: "互換性の高いH.264とAACで保存されるため、QuickTimeやiPhoneですぐに再生できます。音声のみをMP3として抽出することも可能です。字幕をファイルに埋め込めます。",
			},
			{
				title: "一時停止・終了しても続きから",
				body: "複数のダウンロードを同時に実行できます。一時停止したり Fetchly を終了したりしても、中断したところから再開できます。残りの件数はメニューバーに表示されます。",
			},
			{
				title: "ログイン状態をそのまま活用",
				body: "ログインが必要な限定動画も保存できます。内蔵ブラウザでログインするか、Safari、Chrome、Firefoxのログイン状態をFetchlyに引き継ぐことも可能です。",
			},
			{
				title: "Macの外には何も送信されません",
				body: "動画はサイトからMacの「ダウンロード」フォルダへ直接保存されます。Fetchly専用サーバーはなく、アカウント登録もトラッキングも一切ありません。",
			},
			{
				title: "完全オープンソース",
				body: "GPL-3.0ライセンスのオープンソースとしてGitHubで公開。内蔵のyt-dlpエンジンは、各サイトの仕様変更に合わせて毎日自動更新されます。",
			},
			{
				title: "保存できないコンテンツについて",
				body: "NetflixやDisney+などのDRM（著作権保護技術）で暗号化されたストリームは保存できません。対象ページで保護が検出された場合、Fetchlyがお知らせします。",
			},
		],
		firstOpenIntro:
			"GitHub の公式リリースでは、Fetchly に Developer ID で署名し、ディスクイメージは Apple の公証を受けてから公開します。",
		firstOpenSteps: [
			"Fetchly.dmg を開き、Fetchly を「アプリケーション」フォルダにドラッグ＆ドロップします。",
			"「アプリケーション」フォルダからFetchlyを開きます。",
			"macOS が Fetchly の起動をブロックした場合は、上のダウンロードボタンから入手し直してください。",
			"Fetchly は yt-dlp と QuickJS をインストールする前に確認します。初めて動画を保存するときは、ffmpeg のインストールについても確認します。",
		],
		legal:
			"保存する正当な権利を持つ動画のみをダウンロードし、各サイトの利用規約を遵守してください。",
	},
};
