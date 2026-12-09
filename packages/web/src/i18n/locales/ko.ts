import type { Messages } from "./en";

export const ko: Messages = {
	language: {
		label: "언어",
	},
	nav: {
		features: "기능 소개",
		setup: "첫 실행",
		download: "다운로드",
		menu: "메뉴",
		skip: "본문으로 이동",
		issues: "문제 신고",
	},
	errors: {
		generic: "문제가 발생했습니다. 다시 시도해 주세요.",
	},
	errorBoundary: {
		title: "문제가 발생했습니다",
		retry: "다시 시도",
		reload: "페이지 새로고침",
		details: "오류 세부정보",
	},
	seo: {
		homeTitle: "Fetchly – Mac용 무료 동영상 다운로더",
		homeDescription:
			"동영상은 MP4로, 소리만 저장할 때는 MP3로 받으세요. Fetchly는 1,800개가 넘는 사이트의 링크를 지원하는 무료 오픈 소스 Mac 앱입니다.",
	},
	home: {
		tagline: "링크를 붙여넣고,\n영상을 저장하세요.",
		subtitle:
			"1,800개가 넘는 지원 사이트에서 동영상 링크를 복사해 붙여넣거나 Fetchly의 내장 브라우저에서 영상을 재생하세요. 영상은 MP4로, 소리만 필요하면 MP3로 저장할 수 있어요. DRM으로 보호된 영상은 저장할 수 없습니다.",
		download: "Mac용 다운로드",
		requirements: "무료, Apple Silicon 탑재 macOS 14 이상 지원.",
		unsignedNote: "GitHub 배포판 첫 실행 안내",
		closingTitle: "첫 동영상을 저장해 볼까요?",
		demo: {
			get: "가져오기",
			downloadVideo: "동영상 저장",
			stream: "동영상 1",
			allDownloads: "모든 다운로드",
			inProgress: "진행 중",
			finished: "완료됨",
			browse: "둘러보기",
			general: "일반",
		},
		waysTitle: "동영상을 저장하는 두 가지 방법",
		ways: [
			{
				title: "링크 붙여넣기",
				body: "동영상 페이지나 게시물의 링크 또는 동영상의 직접 URL을 붙여넣으세요. Fetchly가 찾은 해상도 중 하나를 선택해 MP4로 저장하거나, 오디오만 MP3 또는 M4A로 저장할 수 있습니다. 재생목록이나 채널 전체를 다운로드하거나 링크 여러 개를 한 번에 붙여넣을 수도 있습니다.",
			},
			{
				title: "페이지 열기",
				body: "재생해야만 동영상이 나타나는 페이지는 Fetchly 내장 브라우저에서 여세요. Fetchly가 스트림을 포착해 로그인 상태 그대로 저장합니다.",
			},
		],
		featuresTitle: "주요 특징",
		features: [
			{
				title: "QuickTime과 iPhone에서 재생되는 MP4",
				body: "호환성이 뛰어난 H.264 및 AAC 코덱으로 저장되어 QuickTime과 iPhone에서 바로 재생할 수 있습니다. 오디오만 MP3로 추출하여 보관할 수도 있습니다. 자막을 파일에 포함할 수 있습니다.",
			},
			{
				title: "일시 정지, 종료 후 이어서 다운로드",
				body: "여러 항목을 동시에 다운로드할 수 있습니다. 다운로드를 일시 정지하거나 Fetchly를 종료해도 중단한 부분부터 다시 시작할 수 있습니다. 메뉴 막대에 남은 다운로드 수가 표시됩니다.",
			},
			{
				title: "로그인 상태 유지",
				body: "내 계정으로만 볼 수 있는 비공개 영상도 다운로드할 수 있습니다. 내장 브라우저에서 직접 로그인하거나, Fetchly가 Safari, Chrome, Firefox의 로그인 세션을 활용하도록 설정할 수 있습니다.",
			},
			{
				title: "Mac 외부로 데이터가 전송되지 않습니다",
				body: "영상은 웹사이트에서 Mac의 '다운로드' 폴더로 바로 저장됩니다. Fetchly 중계 서버도, 회원가입도, 사용자 추적도 없습니다.",
			},
			{
				title: "완전한 오픈 소스",
				body: "GPL-3.0 라이선스 기반의 오픈 소스로 GitHub에 공개되어 있습니다. 핵심 엔진인 yt-dlp는 사이트 변경 사항에 맞춰 매일 자동 업데이트됩니다.",
			},
			{
				title: "저장할 수 없는 콘텐츠 안내",
				body: "Netflix, Disney+ 등 DRM(디지털 저작권 관리) 복제 방지 기술이 적용된 스트림은 암호화되어 저장할 수 없습니다. 웹페이지가 DRM을 사용하는 경우 Fetchly가 미리 알려 드립니다.",
			},
		],
		firstOpenIntro:
			"GitHub 공식 릴리스에서는 Fetchly를 Developer ID로 서명하고 디스크 이미지를 Apple 공증을 거쳐 게시합니다.",
		firstOpenSteps: [
			"Fetchly.dmg를 열고 Fetchly를 '응용 프로그램' 폴더로 드래그합니다.",
			"응용 프로그램 폴더에서 Fetchly를 여세요.",
			"macOS가 Fetchly 실행을 차단하면 위의 다운로드 버튼으로 다시 내려받으세요.",
			"Fetchly는 yt-dlp와 QuickJS를 설치하기 전에 동의를 구합니다. 처음 동영상을 저장할 때는 ffmpeg 설치 여부도 묻습니다.",
		],
		legal: "저장할 권리가 있는 영상만 다운로드하고, 각 사이트의 이용약관을 준수해 주세요.",
	},
};
