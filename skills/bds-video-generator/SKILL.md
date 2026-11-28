---
name: bds-video-generator
description: Tự động hóa sản xuất video ngắn Bất Động Sản (TikTok, Reels, Shorts) tỷ lệ dọc 9:16 từ URL dự án (Cafeland, Batdongsan) hoặc thông số dự án: Tự động crawl dữ liệu, tải bản đồ vệ tinh đa tầng (Esri), tạo giọng đọc AI tiếng Việt tự nhiên (VieNeu-TTS 48kHz), làm chủ âm thanh (Audio Ducking -22dB), và render video đồ họa chuyển động Remotion chuyên nghiệp (Camera 3D perspective tilt, đường laser neon, radar sóng quét 360°, AR pin kiến trúc, bộ đếm số động kinetic).
---

# BĐS Video Generator AI - Programmatic Video Production Skill

Skill này cung cấp quy trình sản xuất video ngắn Bất Động Sản định dạng dọc 9:16 hoàn toàn tự động từ A đến Z, tích hợp mã nguồn mở tiếng Việt chất lượng cao và engine đồ họa Remotion React.

## 🎯 Khi nào kích hoạt Skill này?
* Khi người dùng yêu cầu: "làm video ngắn BĐS", "tạo video TikTok/Reels giới thiệu dự án BĐS", "làm video từ link Cafeland/Batdongsan".
* Khi cần tạo video bản đồ vệ tinh 3D, quy hoạch, vị trí kết nối giao thông và tiện ích dự án.
* Khi cần thuyết minh tiếng Việt giọng đọc AI tự nhiên (không robot, không tốn phí API bên thứ 3) với hiệu ứng Motion Graphics 2.0.

---

## 🏗️ Kiến Trúc Quy Trình 6 Giai Đoạn (Pipeline)

```mermaid
flowchart TD
    A["1. Thu thập dữ liệu dự án<br/>(Cafeland URL / BĐS data)"] --> B["2. Bản đồ vệ tinh đa tầng<br/>(Esri World Imagery multi-tile)"]
    A --> C["3. Giọng đọc AI Tiếng Việt<br/>(VieNeu-TTS 48kHz Neural Model)"]
    C --> D["4. Studio Audio Mastering<br/>(FFmpeg Sidechain Ducking -22dB)"]
    B --> E["5. Engine Đồ Họa Remotion<br/>(Motion Graphics 2.0 React Components)"]
    D --> E
    E --> F["6. Render Video MP4<br/>(H.264 720x1280 30fps)"]
```

---

## 📂 Cấu Trúc Thư Mục Gói Skill

```text
bds-video-generator/
├── plugin.json                 # Cấu hình plugin Antigravity
├── README.md                   # Hướng dẫn chi tiết cho người dùng
├── package.json                # Remotion & React dependencies
├── remotion.config.ts          # Cấu hình render Remotion
├── scripts/
│   ├── pipeline.py             # Script chạy toàn bộ quy trình tự động 1 lệnh
│   ├── crawl_cafeland.py       # Cào dữ liệu & hình ảnh từ URL Cafeland
│   ├── download_map.py         # Ghép bản đồ vệ tinh độ phân giải cao Esri
│   ├── generate_vieneu_voice.py# Sinh giọng đọc tiếng Việt VieNeu 48kHz
│   └── master_audio.py         # Xử lý EQ, nén động & ducking âm thanh BGM
├── src/
│   ├── Root.tsx                # Khai báo Composition Remotion
│   ├── components/
│   │   ├── TechHUD.tsx         # HUD viền ngắm, GPS, la bàn xoay, tia laser
│   │   └── NeonGlowStyles.ts   # Bộ filter SVG phát sáng neon ánh kim
│   └── ecopalace/              # Mẫu video hoàn chỉnh (6 cảnh tiêu chuẩn)
│       ├── EcoScene1Macro.tsx      # Cảnh 1: Vệ tinh vĩ mô & ranh giới đô thị
│       ├── EcoScene2Roads.tsx      # Cảnh 2: Bản đồ 3D nghiêng & laser đường
│       ├── EcoScene3Amenities.tsx  # Cảnh 3: Radar quét 360° & tia laser tiện ích
│       ├── EcoScene4Masterplan.tsx # Cảnh 4: Phối cảnh 3D & AR Pin định vị
│       ├── EcoScene5Products.tsx   # Cảnh 5: Bộ đếm số động & thẻ tiện ích
│       ├── EcoScene6Outro.tsx      # Cảnh 6: Logo thương hiệu & nút CTA
│       └── EcoPalaceVideo.tsx      # Tổ hợp Series video 23.5 giây
└── public/
    └── assets/                 # Bản đồ, hình ảnh 3D, BGM và voiceover
```

---

## ⚡ Hướng Dẫn Sử Dụng Nhanh (1 Command)

### 1. Chạy toàn bộ quy trình từ URL
```bash
python scripts/pipeline.py --url "https://cafeland.vn/du-an/du-an-nha-o-xa-hoi-thuoc-ecopalace-dak-lak-5078.html" --output "video_bds_ecopalace.mp4"
```

### 2. Xem trực tiếp & chỉnh sửa visual theo thời gian thực (Remotion Studio)
```bash
npm start
# Hoặc chạy file: START_STUDIO_PREVIEW.bat
# Mở trình duyệt tại: http://localhost:3000
```

### 3. Tùy chọn giọng đọc AI tiếng Việt (VieNeu-TTS)
Mô hình `VieNeu-TTS` (`pip install vieneu`) chạy hoàn toàn local, offline, không phụ thuộc API key:
* **`Hải Đăng`** *(Mặc định)*: Giọng nam miền Bắc, ngữ điệu truyền cảm, đĩnh đạc, chuẩn quảng cáo BĐS.
* **`Trúc Ly`**: Giọng nữ miền Bắc, nhẹ nhàng, thanh thoát.
* **`Thiện Minh`**: Giọng nam miền Trung, trầm ấm, phong cách kể chuyện.

Lệnh đổi giọng:
```bash
python scripts/generate_vieneu_voice.py script.txt public/assets/voice.wav --voice "Trúc Ly"
```

---

## 🎨 Bộ Thư Viện Đồ Họa Motion Graphics 2.0

| Hiệu ứng | Component | Đặc điểm kỹ thuật |
| :--- | :--- | :--- |
| **Góc quay 3D Tilt** | `EcoScene2Roads.tsx` | Bản đồ vệ tinh nghiêng 28° (`rotateX(28deg)`), tạo chiều sâu không gian như trực thăng bay. |
| **Đường Laser Neon & Comet** | `EcoScene2Roads.tsx` | SVG Path với SVG Filter `feGaussianBlur`, hạt năng lượng `strokeDasharray` di chuyển liên tục theo thời gian. |
| **Radar Sóng Quét 360°** | `EcoScene3Amenities.tsx` | Nón quét radar conic gradient xoay 360 độ, các vòng tròn bán kính 500m - 2km và tia laser nối đến tiện ích. |
| **AR Architectural Pins** | `EcoScene4Masterplan.tsx` | Thẻ kính mờ Glassmorphism định vị thẳng vào nóc từng tòa nhà, vạch quét laser lướt qua thân công trình. |
| **Bộ đếm số động Kinetic** | `EcoScene5Products.tsx` | Số căn hộ nhảy mượt mà từ `0` đến `158` qua hàm `interpolate`, kèm các khối thông tin tiện ích và CĐT. |
| **Tech HUD Sci-Fi** | `TechHUD.tsx` | Khung ngắm 4 góc, tọa độ GPS thời gian thực, độ cao vệ tinh ALT, la bàn xoay định hướng. |

---

## 🔊 Quy Chuẩn Âm Thanh Phòng Thu (Mastering)

1. **Nhạc nền BGM**: Phải dùng nhạc khí không lời (Clean Instrumental Corporate Ambient), không sử dụng bài hát có giọng nói để tránh bị đè thoại.
2. **Sidechain Ducking**:
   - Khi có lời thoại: Nhạc nền tự động giảm xuống **`-22dB`**.
   - Khi hết câu: Nhạc nền tự động hồi lại mức chuẩn sau **`300ms`**.
   - Tần số giọng đọc: Cắt tần số thấp dưới 80Hz, tăng nhẹ +2dB ở dải 3kHz để giọng sáng và rõ trên loa điện thoại.

---

## 📤 Cách Chia Sẻ Cho Người Khác

Người nhận chỉ cần:
1. Giải nén thư mục hoặc file `.zip`.
2. Cài đặt môi trường một lần duy nhất:
   ```bash
   npm install
   pip install vieneu soundfile numpy Pillow opencv-python
   ```
3. Chạy `python scripts/pipeline.py` hoặc mở `npm start` để tự do sáng tạo video cho bất kỳ dự án BĐS nào!
