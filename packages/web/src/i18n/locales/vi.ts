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
		homeTitle: "Fetchly – Ứng dụng tải video miễn phí cho Mac",
		homeDescription:
			"Tải video dưới dạng MP4 hoặc chỉ lưu âm thanh dưới dạng MP3. Fetchly miễn phí, có mã nguồn mở và hỗ trợ liên kết từ hơn 1.800 trang web.",
	},
	home: {
		tagline: "Dán liên kết. Giữ lại video.",
		subtitle:
			"Dán liên kết từ một trong hơn 1.800 trang được hỗ trợ hoặc phát video trong trình duyệt tích hợp của Fetchly. Bạn có thể lưu video dưới dạng MP4 hoặc chỉ lấy âm thanh dưới dạng MP3. Không thể tải video được bảo vệ bằng DRM.",
		download: "Tải về cho Mac",
		requirements: "Miễn phí, dành cho macOS 14 trở lên trên Apple Silicon.",
		unsignedNote: "Bản GitHub: hướng dẫn mở lần đầu",
		closingTitle: "Bạn đã sẵn sàng lưu video đầu tiên?",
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
		waysTitle: "Hai cách tải video",
		ways: [
			{
				title: "Dán liên kết",
				body: "Dán liên kết tới trang video, bài đăng hoặc URL trực tiếp của video. Chọn một trong các độ phân giải Fetchly tìm được rồi lưu video dưới dạng MP4, hoặc chỉ lưu âm thanh dưới dạng MP3 hay M4A. Bạn cũng có thể tải cả danh sách phát hoặc kênh, hoặc dán nhiều liên kết cùng lúc.",
			},
			{
				title: "Mở trang",
				body: "Nếu trang chỉ hiện video sau khi phát, hãy mở trang đó trong trình duyệt tích hợp của Fetchly. Fetchly sẽ bắt luồng phát và tải xuống bằng phiên đăng nhập của bạn.",
			},
		],
		featuresTitle: "Chi tiết",
		features: [
			{
				title: "MP4 phát được trên QuickTime và iPhone",
				body: "Video được lưu dưới dạng H.264 và AAC, nên mở trực tiếp trong QuickTime và trên iPhone. Hoặc chỉ giữ âm thanh, dưới dạng MP3. Có thể nhúng phụ đề vào tệp.",
			},
			{
				title: "Tạm dừng, thoát, tiếp tục sau",
				body: "Tải nhiều mục cùng lúc. Nếu tạm dừng một lượt tải hoặc thoát Fetchly, bạn có thể tiếp tục từ chỗ đã dừng. Thanh menu cho biết còn bao nhiêu lượt tải chưa xong.",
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
				body: "Giấy phép GPL-3.0 trên GitHub. Công cụ cốt lõi yt-dlp được cập nhật tự động mỗi ngày theo sự thay đổi của các nền tảng.",
			},
			{
				title: "Nội dung không hỗ trợ",
				body: "Các luồng phát được bảo vệ bản quyền DRM (như Netflix, Disney+) luôn được mã hóa và không thể tải về. Fetchly sẽ thông báo nếu trang web sử dụng chuẩn bảo vệ này.",
			},
		],
		firstOpenIntro:
			"Với các bản phát hành chính thức trên GitHub, Fetchly được ký bằng Developer ID, còn ảnh đĩa được Apple công chứng trước khi phát hành.",
		firstOpenSteps: [
			"Mở tệp Fetchly.dmg và kéo biểu tượng Fetchly vào thư mục Ứng dụng (Applications).",
			"Mở Fetchly từ thư mục Ứng dụng.",
			"Nếu macOS chặn Fetchly, hãy dùng nút tải ở trên để tải lại ứng dụng.",
			"Fetchly xin phép cài đặt yt-dlp và QuickJS. Khi bạn lưu video lần đầu, ứng dụng cũng sẽ hỏi trước khi cài ffmpeg.",
		],
		legal: "Chỉ tải những video bạn có quyền lưu giữ và tôn trọng điều khoản của từng trang.",
	},
};
