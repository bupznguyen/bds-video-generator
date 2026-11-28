#!/usr/bin/env python3
"""
BDS Video Generator - Automatic Real Estate Video Engine
Powered by Remotion, FFmpeg, and Edge-TTS
"""

import os
import sys
import json
import subprocess
import argparse

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))

def generate_voiceover(text: str, voice: str = "vi-VN-NamMinhNeural", output_path: str = None):
    if not output_path:
        output_path = os.path.join(SCRIPT_DIR, "public", "assets", "voiceover.mp3")
    print(f"[*] Generating Vietnamese AI voiceover ({voice})...")
    cmd = [
        "edge-tts",
        "--voice", voice,
        "--text", text,
        "--write-media", output_path
    ]
    subprocess.run(cmd, check=True)
    print(f"[+] Voiceover saved to: {output_path}")
    return output_path

def render_video(composition_id: str = "RealEstateVideo", output_file: str = "final_bds_video.mp4"):
    output_path = os.path.join(SCRIPT_DIR, output_file)
    print(f"[*] Rendering Remotion composition '{composition_id}' to: {output_path}...")
    
    cmd = [
        "npx", "remotion", "render",
        composition_id,
        output_path
    ]
    subprocess.run(cmd, cwd=SCRIPT_DIR, shell=True, check=True)
    print(f"[SUCCESS] Video rendered successfully at: {output_path}")
    return output_path

def main():
    parser = argparse.ArgumentParser(description="Auto-generate Real Estate Videos")
    parser.add_argument("--project-name", default="ELITE RESIDENCE", help="Project name")
    parser.add_argument("--location", default="HÀ TĨNH", help="Location")
    parser.add_argument("--voice-text", default="", help="Custom voiceover script")
    parser.add_argument("--output", default="bds_output.mp4", help="Output filename")
    args = parser.parse_args()

    print("=" * 60)
    print("🚀 BDS AUTO-VIDEO GENERATOR ENGINE")
    print(f"Project: {args.project_name} | Location: {args.location}")
    print("=" * 60)

    if args.voice_text:
        generate_voiceover(args.voice_text)

    render_video(output_file=args.output)

if __name__ == "__main__":
    main()
