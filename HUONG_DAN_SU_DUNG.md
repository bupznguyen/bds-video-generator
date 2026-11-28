# Hướng Dẫn Sử Dụng: BDS Auto-Video Generator Engine

Hệ thống tự động hóa tạo video giới thiệu Bất Động Sản dạng dọc (9:16 - TikTok/Reels/Shorts) chuẩn Motion Graphics.

---

## 1. Cấu Trúc Dự Án

* **`src/config/projectData.ts`**: Nơi cấu hình thông tin dự án (Tên dự án, Vị trí, Danh sách đường, Tiện ích xung quanh, Sản phẩm).
* **`src/scenes/`**: Các phân cảnh được code tự động:
  * `Scene1MacroMap.tsx`: Bản đồ vệ tinh zoom + ranh giới neon cyan phát sáng.
  * `Scene2RoadNetwork.tsx`: Mạng lưới giao thông + đường phát sáng màu vàng + biển tên đường.
  * `Scene3Amenities.tsx`: Sóng radar bán kính + tia laser cong kết nối đến các tiện ích (BV Đa Khoa, Quảng Trường, UBND).
  * `Scene4DroneAR.tsx`: Cảnh flycam thực tế + huy hiệu tiến độ thi công.
  * `Scene5Products.tsx`: 3 thẻ phân tầng sản phẩm (Liền kề, Shophouse, Biệt thự) trượt mượt mà.
  * `Scene6Outro.tsx`: Hiệu ứng nét vẽ kiến trúc Blueprint + Logo dự án.
* **`public/assets/`**: Chứa ảnh nền vệ tinh, ảnh phối cảnh, âm thanh SFX và nhạc nền.
* **`generate_bds_video.py`**: Script Python tự động sinh giọng đọc AI tiếng Việt và kích hoạt render video.

---

## 2. Cách Chạy

### Cách 1: Xem trước & Chỉnh sửa trực tiếp trên Web (Live Preview)
* Nhấp đúp vào file **`START_STUDIO_PREVIEW.bat`** (hoặc gõ `npm run dev`).
* Trình duyệt sẽ mở giao diện Remotion Studio (thường là `http://localhost:3000`).
* Bạn có thể tua timeline, xem chuyển động từng frame, chỉnh sửa thông số code và thấy kết quả thay đổi ngay lập tức.

### Cách 2: Render video bằng 1-Click
* Nhấp đúp vào file **`RENDER_VIDEO.bat`** (hoặc chạy lệnh `python generate_bds_video.py`).
* Video thành phẩm định dạng `.mp4` chuẩn HD 9:16 sẽ được xuất ngay trong thư mục dự án.

---

## 3. Tùy Biến Thông Tin Dự Án Mới

Để làm video cho một dự án bất động sản khác:
1. Mở file [projectData.ts](src/config/projectData.ts).
2. Đổi tên dự án, tên đường, các tiện ích xung quanh (Bệnh viện, Trường học, Siêu thị...).
3. Bỏ ảnh vệ tinh và ảnh phối cảnh dự án mới vào thư mục `public/assets/`.
4. Bấm **`RENDER_VIDEO.bat`** để tạo video mới!
