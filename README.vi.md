# Fetchly

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Русский](README.ru.md) · **Tiếng Việt** · [Bahasa Indonesia](README.id.md)

Ứng dụng Mac miễn phí, mã nguồn mở, lưu video từ một liên kết thành MP4 hoặc MP3.

**[Tải Fetchly.dmg](https://github.com/youming-ai/fetchly/releases/latest/download/Fetchly.dmg)** · macOS 14 trở lên, Apple silicon · [fetchly.um1ng.me](https://fetchly.um1ng.me)

## Tính năng

- **Dán liên kết**: [yt-dlp](https://github.com/yt-dlp/yt-dlp) đọc liên kết (hơn 1.800 trang); chọn độ phân giải hoặc MP3. Cũng hỗ trợ âm thanh M4A, cả danh sách phát hoặc kênh, hay nhiều liên kết cùng lúc.
- **Mở trang**: với trang chỉ hiện video sau khi phát hoặc đăng nhập, trình duyệt tích hợp sẽ bắt luồng HLS/DASH.
- **MP4 phát được ở mọi nơi**: H.264 + AAC, mở được trong QuickTime và trên iPhone. Có thể nhúng phụ đề vào tệp.
- **Hàng đợi**: tải nhiều video cùng lúc; tạm dừng, tiếp tục, kể cả sau khi thoát ứng dụng. Thanh menu cho biết còn lại bao nhiêu.
- **Đăng nhập**: đăng nhập trong trình duyệt tích hợp, hoặc dùng cookie từ Safari, Chrome, Firefox và các trình duyệt khác.
- **Chỉ chạy trên máy**: không máy chủ, không tài khoản, không theo dõi. 13 ngôn ngữ, giao diện sáng và tối.
- **Tự cập nhật**: yt-dlp mỗi ngày, ứng dụng qua bản cập nhật Sparkle có chữ ký.

Không thể lưu các luồng được bảo vệ bằng DRM (Netflix, Disney+…).

## Lần mở đầu tiên

Với các bản phát hành chính thức trên GitHub, Fetchly được ký bằng Developer ID, còn ảnh đĩa được Apple công chứng trước khi phát hành.

1. Mở `Fetchly.dmg` đã tải từ liên kết ở trên.
2. Kéo Fetchly vào thư mục Ứng dụng, rồi mở ứng dụng từ đó.

Khi cần một công cụ (yt-dlp, QuickJS hoặc ffmpeg), Fetchly xin phép trước khi tải vào `~/Library/Application Support/Fetchly/bin`. Fetchly đối chiếu mã SHA-256 của từng tệp tải về trước khi chạy công cụ.

## Phát triển

Xem [CONTRIBUTING.md](CONTRIBUTING.md). Kiến trúc: [AGENTS.md](AGENTS.md). Bảo mật: [SECURITY.md](SECURITY.md).

## Giấy phép và miễn trừ trách nhiệm

[GPL-3.0](LICENSE). yt-dlp, ffmpeg và QuickJS giữ giấy phép riêng và được tải trực tiếp từ nguồn, không được phân phối lại ở đây.

Chỉ tải những video bạn có quyền lưu giữ. Bạn chịu trách nhiệm về cách sử dụng; tải nội dung có bản quyền khi chưa được phép có thể vi phạm pháp luật và điều khoản của trang web. Fetchly không vượt qua DRM, không lưu trữ hay phân phối video, và không liên kết với YouTube, Google hay bất kỳ trang nào khác. Phần mềm được cung cấp "nguyên trạng", không kèm bảo đảm.
