# Ôn Hán ngữ

Ứng dụng Expo Web để ôn Giáo trình Hán ngữ, tập 1, quyển hạ (bài 16–30). Dùng Node.js 22 trở lên.

```sh
npm ci
npm run web
```

Chạy `npm run build` để tạo bản tĩnh trong `dist`.

## Triển khai Vercel

Import repo hoặc fork vào Vercel và dùng thư mục gốc của repo làm **Root Directory**. Tệp `vercel.json` cấu hình lệnh build `npm run build` và thư mục xuất bản `dist`.

Khi mở bằng Safari trên iPhone, chọn **Chia sẻ → Thêm vào màn hình chính** và bật **Mở dưới dạng ứng dụng web**.

## Phạm vi

- 154 thẻ chia theo từ mới, cấu trúc và câu bài khóa. Bài 16 có 30 mục từ mới chính. Các bài 17–30 dùng bộ thẻ chọn lọc theo chủ điểm.
- Mỗi flashcard có nút nghe giọng tổng hợp tiếng Phổ thông, kể cả khi chưa lật thẻ. Tệp MP3 được tạo sẵn và phát khi bấm nút.
- 135 chữ Hán có hoạt ảnh thứ tự nét và ô tập viết. Dữ liệu nét dùng giấy phép đi kèm trong `public/strokes/LICENSE.txt`.
- Bản đọc OCR bao phủ các phần bài học tại trang PDF 10–232. OCR chạy cục bộ và có thể nhận sai dấu thanh, chữ hoặc thứ tự cột.
- Tiến độ tính theo số thẻ đã đánh giá ít nhất một lần. Lịch ôn và tiến độ lưu riêng trong trình duyệt của mỗi thiết bị. Cần mạng để tải app và dữ liệu. App không gọi API AI.
