# 🏢 Bộ Tự Động Hóa Sản Xuất Video Ngắn Bất Động Sản (BĐS Video Generator AI)

[![CI](https://github.com/bupznguyen/bds-video-generator/actions/workflows/ci.yml/badge.svg)](https://github.com/bupznguyen/bds-video-generator/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

> **Giải pháp sản xuất video ngắn BĐS (TikTok, Reels, Shorts) tỷ lệ dọc 9:16 hoàn toàn tự động bằng Code, AI Voice tiếng Việt mã nguồn mở, và đồ họa Motion Graphics 2.0.**

---

## 🌟 Tính Năng Nổi Bật

1. **Thu thập dữ liệu dự án tự động (Automated Crawling)**:
   * Trích xuất tên dự án, vị trí, chủ đầu tư, quy mô, pháp lý và bộ ảnh chất lượng cao từ đường link bài viết Cafeland / Batdongsan.
2. **Bản đồ vệ tinh đa tầng sắc nét (Esri Satellite)**:
   * Ghép nhiều mảnh ảnh vệ tinh (multi-tile) độ phân giải cao theo tọa độ GPS thực tế của dự án.
3. **Giọng đọc AI tiếng Việt tự nhiên 48kHz (VieNeu-TTS)**:
   * Tích hợp mô hình nơ-ron mã nguồn mở tiếng Việt chất lượng cao `VieNeu-TTS` (không tốn phí API, chạy offline 100%).
   * Đa dạng giọng đọc: `Hải Đăng` (Nam Bắc đĩnh đạc TVC), `Trúc Ly` (Nữ Bắc nhẹ nhàng), `Thiện Minh` (Nam Trung trầm ấm).
4. **Mastering âm thanh phòng thu (Audio Ducking -22dB)**:
   * Tự động giảm âm lượng nhạc nền khi có lời đọc và tăng lại khi hết câu, tuyệt đối không bị đè thoại.
5. **Đồ họa chuyển động Motion Graphics 2.0 (Remotion Engine)**:
   * **3D Perspective Camera**: Bản đồ nghiêng 28° tạo góc nhìn flycam từ trên cao.
   * **Đường Laser Neon & Comet Pulse**: Các tuyến đường huyết mạch phát sáng vàng kim với hạt năng lượng di chuyển.
   * **Radar 3D & Laser liên kết vùng**: Vòng quét radar 360° phát tia sáng đến các tiện ích trọng điểm (bệnh viện, trung tâm văn hóa, chợ).
   * **AR Architecture Pins**: Thẻ định vị kính mờ (Glassmorphism) gắn trực tiếp vào từng khối tòa nhà.
   * **Kinetic Counter**: Bộ đếm số động căn hộ nhảy mượt mà.
   * **Tech HUD Sci-Fi**: Viền ngắm mục tiêu, tọa độ GPS thời gian thực và vạch quét laser.

---

## 📁 Cấu Trúc Bộ Mã Nguồn

```text
bds-video-generator/
├── plugin.json                 # Cấu hình plugin Antigravity
├── README.md                   # Tài liệu hướng dẫn sử dụng
├── package.json                # Dependencies Remotion & React
├── remotion.config.ts          # Cấu hình render Remotion 4.0
├── QUICK_START.bat             # File click chạy ngay cho Windows
├── START_STUDIO_PREVIEW.bat    # Mở giao diện xem trước trực tiếp trên web
├── skills/
│   └── bds-video-generator/
│       └── SKILL.md            # Đặc tả quy trình dành cho AI Agent
├── scripts/
│   ├── pipeline.py             # Script chạy trọn gói 1 lệnh
│   ├── crawl_cafeland.py       # Cào dữ liệu từ link Cafeland
│   ├── download_map.py         # Ghép ảnh vệ tinh Esri
│   ├── generate_vieneu_voice.py# Sinh giọng đọc tiếng Việt 48kHz
│   └── master_audio.py         # FFmpeg Ducking & Studio Mastering
├── src/
│   ├── Root.tsx                # Đăng ký video composition
│   ├── components/             # Reusable HUD, Neon Glow & Effects
│   └── ecopalace/              # 6 Cảnh dựng video hoàn chỉnh
└── public/
    └── assets/                 # Video mẫu, ảnh vệ tinh, BGM, phối cảnh 3D
```

---

## 🚀 Hướng Dẫn Cài Đặt (Chỉ làm 1 lần)

### 1. Yêu cầu hệ thống
* **Node.js**: Phiên bản 18 trở lên (Khuyến nghị Node 20 LTS).
* **Python**: Phiên bản 3.10 trở lên.
* **FFmpeg**: Đã được thêm vào biến môi trường hệ thống (`PATH`).

### 2. Cài đặt thư viện
Mở Terminal hoặc PowerShell tại thư mục này và chạy:

```bash
# 1. Cài đặt các gói React & Remotion
npm install

# 2. Cài đặt các gói AI Voice & Xử lý ảnh Python
pip install vieneu soundfile numpy Pillow opencv-python
```

---

## 🎬 Cách Sử Dụng

### Cách 1: Chạy tự động toàn bộ quy trình qua 1 dòng lệnh
```bash
python scripts/pipeline.py --url "https://cafeland.vn/du-an/du-an-nha-o-xa-hoi-thuoc-ecopalace-dak-lak-5078.html" --output "ecopalace_final.mp4"
```

### Cách 2: Xem trực tiếp & kéo thanh timeline chỉnh sửa (Remotion Studio)
```bash
npm start
# Hoặc nhấp đúp vào file: START_STUDIO_PREVIEW.bat
```
Trình duyệt sẽ tự động mở tại `http://localhost:3000` với đầy đủ trình xem trước khung hình, thanh tua thời gian và âm thanh.

### Cách 3: Xuất video trực tiếp bằng Remotion CLI
```bash
npx remotion render EcoPalaceVideo video_xuat_ban.mp4
# Hoặc nhấp đúp vào file: RENDER_VIDEO.bat
```

---

## 🎙️ Tùy Chỉnh Giọng Đọc Thuyết Minh

Để thay đổi giọng đọc hoặc kịch bản thuyết minh:

```bash
# Giọng Nam miền Bắc (Mặc định)
python scripts/generate_vieneu_voice.py script.txt public/assets/voice.wav --voice "Hải Đăng"

# Giọng Nữ miền Bắc nhẹ nhàng
python scripts/generate_vieneu_voice.py script.txt public/assets/voice.wav --voice "Trúc Ly"

# Giọng Nam miền Trung truyền cảm
python scripts/generate_vieneu_voice.py script.txt public/assets/voice.wav --voice "Thiện Minh"
```

Sau khi có file voice mới, trộn nhạc nền tự động:
```bash
python scripts/master_audio.py public/assets/voice.wav public/assets/clean_bgm.mp3 public/assets/ecopalace_mixed_audio.mp3
```

---

## 📦 Cách Cài Đặt Làm Plugin Vào Antigravity AI

Để bất kỳ Agent nào trong Antigravity cũng tự động hiểu và sử dụng được skill này:
1. Sao chép toàn bộ thư mục `bds-video-generator` vào:  
   `C:\Users\<Tên_User>\.gemini\config\plugins\bds-video-generator`
2. Khởi động lại Antigravity hoặc mở trang **Customizations** để kích hoạt plugin.
3. Khi bạn yêu cầu: *"Tạo video TikTok từ link BĐS này cho tôi"*, Antigravity sẽ tự động thực thi toàn bộ quy trình trên!

---

*Phát triển bởi Đội ngũ Kỹ nghệ AI & Motion Graphics.*
