import type { Messages } from "./en";

export const vi: Messages = {
	language: {
		label: "Ngôn ngữ",
	},
	nav: {
		features: "Cách hoạt động",
		setup: "Lần chạy đầu",
		download: "Tải về",
		menu: "Menu",
		skip: "Chuyển đến nội dung",
		issues: "Sự cố",
	},
	errors: {
		generic: "Đã xảy ra lỗi. Hãy thử lại.",
	},
	errorBoundary: {
		title: "Đã xảy ra lỗi",
		retry: "Thử lại",
		reload: "Tải lại trang",
		details: "Chi tiết lỗi",
	},
	seo: {
		homeTitle: "Fetchly – Trình tải video miễn phí cho Mac | Mọi liên kết video",
		homeDescription:
			"Fetchly là ứng dụng Mac miễn phí, mã nguồn mở, lưu video đằng sau mọi liên kết không có DRM dưới dạng MP4 hoặc MP3 — liên kết dán, trang video và luồng phát trên trang.",
	},
	home: {
		tagline: "Dán liên kết. Giữ lại video.",
		subtitle:
			"Fetchly lưu video từ một liên kết về máy Mac dưới dạng MP4 hoặc MP3 — dán liên kết từ hơn 1.800 trang, hoặc mở trang và phát video. Các luồng được bảo vệ bằng DRM là ngoại lệ.",
		download: "Tải về cho Mac",
		requirements: "Miễn phí, dành cho macOS 14 trở lên trên Apple Silicon.",
		unsignedNote: "Bản dựng chưa ký số: macOS sẽ yêu cầu bạn xác nhận ở lần mở đầu tiên.",
		closingTitle: "Dán liên kết đầu tiên của bạn.",
		stepsToggle: "Xem các bước",
		demo: {
			get: "Lấy",
			downloadVideo: "Tải video",
			stream: "Video 1",
			allDownloads: "Tất cả tải xuống",
			inProgress: "Đang thực hiện",
			finished: "Đã xong",
			browse: "Duyệt",
			general: "Chung",
		},
		waysTitle: "Hai cách lưu mọi video",
		ways: [
			{
				title: "Dán liên kết",
				body: "Dán trang video, bài đăng hoặc URL video trực tiếp. Fetchly đọc liên kết, liệt kê mọi độ phân giải tìm được và lưu MP4 — hoặc chỉ âm thanh dưới dạng MP3. Cũng hỗ trợ âm thanh M4A, cả danh sách phát hoặc kênh, hay nhiều liên kết cùng lúc.",
			},
			{
				title: "Mở trang",
				body: "Nếu trang chỉ hiện video sau khi phát, hãy mở trang đó trong trình duyệt tích hợp của Fetchly. Fetchly sẽ bắt luồng phát và tải xuống bằng phiên đăng nhập của bạn.",
			},
		],
		featuresTitle: "Chi tiết",
		features: [
			{
				title: "MP4 phát được ở mọi nơi",
				body: "Video được lưu dưới dạng H.264 và AAC, nên mở trực tiếp trong QuickTime và trên iPhone. Hoặc chỉ giữ âm thanh, dưới dạng MP3. Có thể nhúng phụ đề vào tệp.",
			},
			{
				title: "Tạm dừng, thoát, tiếp tục sau",
				body: "Hỗ trợ tải nhiều tác vụ cùng lúc. Tạm dừng hoặc thoát Fetchly bất cứ lúc nào, quá trình tải sẽ tiếp tục từ đúng điểm dừng. Thanh menu cho biết còn lại bao nhiêu.",
			},
			{
				title: "Duy trì phiên đăng nhập",
				body: "Tải được cả những video riêng tư chỉ tài khoản của bạn xem được: đăng nhập trong trình duyệt tích hợp hoặc cấp quyền cho Fetchly sử dụng phiên đăng nhập từ Safari, Chrome hoặc Firefox.",
			},
			{
				title: "Dữ liệu không rời khỏi máy Mac",
				body: "Video tải trực tiếp từ trang web về thư mục Tải về trên máy Mac. Hoàn toàn không qua máy chủ Fetchly, không cần đăng ký tài khoản, không theo dõi dữ liệu.",
			},
			{
				title: "Mã nguồn mở hoàn toàn",
				body: "Giấy phép MIT trên GitHub. Công cụ cốt lõi yt-dlp được cập nhật tự động mỗi ngày theo sự thay đổi của các nền tảng.",
			},
			{
				title: "Nội dung không hỗ trợ",
				body: "Các luồng phát được bảo vệ bản quyền DRM (như Netflix, Disney+) luôn được mã hóa và không thể tải về. Fetchly sẽ thông báo nếu trang web sử dụng chuẩn bảo vệ này.",
			},
		],
		firstOpenIntro:
			"Fetchly miễn phí và chưa được Apple công chứng, nên macOS sẽ yêu cầu bạn xác nhận một lần.",
		firstOpenSteps: [
			"Mở tệp Fetchly.dmg và kéo biểu tượng Fetchly vào thư mục Ứng dụng (Applications).",
			"Mở Fetchly. Khi macOS thông báo không thể xác minh nhà phát triển, bấm “Xong”.",
			"Vào Cài đặt hệ thống → Quyền riêng tư & Bảo mật, bấm “Vẫn mở”.",
			"Fetchly sẽ yêu cầu cài đặt yt-dlp (khoảng 55 MB). Khi lưu video đầu tiên, ứng dụng sẽ tiếp tục yêu cầu cài đặt thêm ffmpeg.",
		],
		legal: "Chỉ tải những video bạn có quyền lưu giữ và tôn trọng điều khoản của từng trang.",
	},
};
