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
		unsignedNote: "無料・オープンソース。GitHubからダウンロードできます。",
		closingTitle: "最初のリンクを貼り付けてみましょう。",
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
				body: "動画ページ、投稿、動画の直リンクのいずれでも貼り付けてください。Fetchlyがリンクを読み取り、見つかったすべての解像度を一覧表示してMP4で保存します。音声だけをMP3で保存することもできます。M4A 音声、再生リストやチャンネル丸ごと、複数リンクの同時貼り付けにも対応。",
			},
			{
				title: "ページを開く",
				body: "再生して初めて動画が現れるページは、Fetchlyの内蔵ブラウザで開いてください。Fetchlyがストリームを捕捉し、ログイン状態のまま保存します。",
			},
		],
		featuresTitle: "詳しい特徴",
		features: [
			{
				title: "どこでも再生できるMP4",
				body: "互換性の高いH.264とAACで保存されるため、QuickTimeやiPhoneですぐに再生できます。音声のみをMP3として抽出することも可能です。字幕をファイルに埋め込めます。",
			},
			{
				title: "一時停止・終了しても続きから",
				body: "複数本の同時ダウンロードに対応。一時停止やFetchlyの終了を行っても、次回起動時に止まった箇所から再開できます。残りの数はメニューバーに表示されます。",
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
			"Fetchlyを「アプリケーション」フォルダに移し、案内に沿ってダウンロードに必要なツールをインストールします。",
		firstOpenSteps: [
			"Fetchly.dmg を開き、Fetchly を「アプリケーション」フォルダにドラッグ＆ドロップします。",
			"「アプリケーション」フォルダからFetchlyを開きます。",
			"初回起動がブロックされた場合は、「システム設定」→「プライバシーとセキュリティ」で「このまま開く」をクリックします。",
			"Fetchly が yt-dlp（約 55 MB）のインストールを案内します。初めて動画を保存する際には ffmpeg のインストールも案内されます。",
		],
		legal:
			"保存する正当な権利を持つ動画のみをダウンロードし、各サイトの利用規約を遵守してください。",
	},
};
