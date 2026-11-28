"""
Unified End-to-End BĐS Video Generation Pipeline.
Runs all steps: Crawl -> Satellite Maps -> Neural TTS -> Studio Ducking -> Remotion Video Render.
Usage: python scripts/pipeline.py [--url <cafeland_url>] [--output <video_name.mp4>]
"""
import sys
import os
import argparse
import subprocess
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent

def run_step(title: str, cmd: list):
    print(f"\n{'='*60}\n>> {title}\n{'='*60}")
    res = subprocess.run(cmd, cwd=str(ROOT_DIR), check=True)
    return res

def main():
    parser = argparse.ArgumentParser(description="Programmatic Real Estate Video Generator")
    parser.add_argument("--url", default="https://cafeland.vn/du-an/du-an-nha-o-xa-hoi-thuoc-ecopalace-dak-lak-5078.html", help="Cafeland project URL")
    parser.add_argument("--output", default="final_bds_video.mp4", help="Output MP4 filename")
    parser.add_argument("--voice", default="Hải Đăng", help="VieNeu-TTS voice preset")
    parser.add_argument("--composition", default="EcoPalaceVideo", help="Remotion composition ID")
    args = parser.parse_args()

    # Step 1: Crawl Cafeland
    run_step(
        "Bước 1: Thu thập thông tin dự án từ Cafeland",
        [sys.executable, "scripts/crawl_cafeland.py", args.url, "public/assets/crawled_project.json"]
    )

    # Step 2: Ensure satellite map exists
    sat_map = ROOT_DIR / "public" / "assets" / "daklak_satellite_map.jpg"
    if not sat_map.exists():
        run_step(
            "Bước 2: Tải bản đồ vệ tinh độ phân giải cao (Esri)",
            [sys.executable, "scripts/download_map.py", "12.684", "108.038", "15", str(sat_map), "3", "5"]
        )
    else:
        print("[*] Satellite map already cached in public/assets/")

    # Step 3: Audio Mastering (Check or generate)
    mixed_audio = ROOT_DIR / "public" / "assets" / "ecopalace_mixed_audio.mp3"
    if not mixed_audio.exists():
        voice_wav = ROOT_DIR / "public" / "assets" / "voice_tts.wav"
        bgm_mp3 = ROOT_DIR / "public" / "assets" / "clean_bgm.mp3"
        script_text = (
            "Dự án Nhà ở xã hội EcoPalace Đắk Lắk tọa lạc tại số 02 Mai Hắc Đế, trung tâm Buôn Ma Thuột.\n"
            "Vị trí đắc địa kết nối trực tiếp các trục đường Giải Phóng, Lê Duẩn Quốc lộ 14.\n"
            "Bán kính vàng kết nối Bệnh viện Đa khoa Vùng, Quảng trường 10 tháng 3 và Chợ Buôn Ma Thuột.\n"
            "Quy mô dự án gồm 2 tòa nhà ở xã hội cao 5 tầng, cung cấp 158 căn hộ tiện nghi.\n"
            "Dự án đã có giấy phép xây dựng số 610 và chính thức động thổ ngày 31 tháng 12 năm 2025.\n"
            "Chủ đầu tư uy tín Ecopark Hải Dương cam kết pháp lý hoàn chỉnh và chất lượng vượt trội.\n"
            "EcoPalace Đắk Lắk - Tổ ấm an cư, nâng tầm chất lượng cuộc sống."
        )
        run_step(
            "Bước 3: Tạo giọng đọc AI tiếng Việt tự nhiên (VieNeu-TTS)",
            [sys.executable, "scripts/generate_vieneu_voice.py", script_text, str(voice_wav), "--voice", args.voice]
        )
        run_step(
            "Bước 4: Trộn âm thanh phòng thu (Mastering & Ducking -22dB)",
            [sys.executable, "scripts/master_audio.py", str(voice_wav), str(bgm_mp3), str(mixed_audio)]
        )
    else:
        print("[*] Mastered audio already available in public/assets/")

    # Step 5: Render Video via Remotion CLI
    run_step(
        f"Bước 5: Render video đồ họa chuyển động Remotion ({args.composition} -> {args.output})",
        ["npx", "remotion", "render", args.composition, args.output, "--overwrite"]
    )

    print(f"\n🎉 HOÀN THÀNH! Video xuất xưởng tại: {ROOT_DIR / args.output}")

if __name__ == "__main__":
    main()
