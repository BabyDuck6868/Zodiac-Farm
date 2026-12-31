# Zodiac Farm V1
Game nông trại isometric, chạy offline. Mở `index.html` để chơi.

## 1. Thử trên máy tính
Giải nén, mở `index.html` bằng Chrome. Kéo chuột để di chuyển, lăn chuột để zoom.

## 2. Đưa lên GitHub
1. Đăng nhập github.com, bấm **+** > **New repository**.
2. Đặt tên `Zodiac-Farm`, bấm **Create repository**.
3. Bấm dòng **uploading an existing file**.
4. Kéo mọi thứ BÊN TRONG thư mục `Zodiac-Farm` (kể cả css, js, data) vào trang.
5. Bấm **Commit changes**. `index.html` phải nằm ngay ngoài cùng.

## 3. Đóng gói APK (ToolDeck APK Maker)
Tên nút có thể khác vì hướng dẫn này chưa được đối chiếu với ứng dụng.
- Nguồn: file ZIP hoặc thư mục dự án, trang khởi đầu `index.html`.
- Tên app: Zodiac Farm. Package: `com.zodiacfarm.game`.
- Hướng: Landscape, toàn màn hình.
- Android tối thiểu: 6.0 (API 23).
- Bật JavaScript và DOM Storage. Không cần quyền Internet.
Nếu công cụ yêu cầu `index.html` ở gốc ZIP, hãy nén các file BÊN TRONG thư mục.

## 4. Kiểm tra trên Huawei BG2-W09
- [ ] Mở game khi tắt Wi-Fi
- [ ] Chạm chọn ô, vuốt, zoom 2 ngón
- [ ] Gieo, tưới, thu hoạch, bán kho, mở đất
- [ ] Đóng app 5 phút, mở lại: cây và trứng tăng
- [ ] Tắt hẳn app: tiến trình vẫn còn
- [ ] Bảng phải cuộn được, chữ dễ đọc

Lỗi màn hình trắng: cập nhật "Android System WebView" rồi thử lại.

## Ghi chú
Số liệu cân bằng ở `data/data.js` (dùng JS thay JSON vì WebView thường chặn đọc file JSON nội bộ).
Đồ họa hiện là hình vẽ bằng Canvas, chưa phải sprite.
