"""
Generate natural Vietnamese neural voiceover using VieNeu-TTS (48kHz).
Usage: python scripts/generate_vieneu_voice.py <text_file_or_string> <output_wav> [--voice "Hải Đăng"]
"""
import sys
import os
import argparse
from pathlib import Path

def generate_voice(text: str, output_path: str, voice_name: str = "Hải Đăng"):
    from vieneu import Vieneu
    import soundfile as sf
    import numpy as np

    print(f"[*] Initializing VieNeu-TTS with voice '{voice_name}'...")
    tts = Vieneu()

    # Split text into natural paragraphs/sentences
    lines = [l.strip() for l in text.split("\n") if l.strip()]
    if not lines:
        lines = [text.strip()]

    all_audio = []
    sample_rate = 48000

    for i, line in enumerate(lines):
        print(f"    [{i+1}/{len(lines)}] Voicing: '{line[:45]}...'")
        audio = tts.synthesize(text=line, voice=voice_name)
        if hasattr(audio, "numpy"):
            audio = audio.numpy()
        elif hasattr(audio, "cpu"):
            audio = audio.cpu().numpy()
        audio = np.squeeze(audio)

        all_audio.append(audio)
        # 0.4s pause between sentences
        all_audio.append(np.zeros(int(sample_rate * 0.4)))

    combined = np.concatenate(all_audio)
    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    sf.write(output_path, combined, sample_rate)
    duration_s = len(combined) / sample_rate
    print(f"[+] Audio generated successfully: {output_path} ({duration_s:.2f}s, 48kHz)")

def main():
    parser = argparse.ArgumentParser(description="VieNeu-TTS Vietnamese voice generator")
    parser.add_argument("input", help="Text string or path to a .txt file")
    parser.add_argument("output", help="Output .wav path")
    parser.add_argument("--voice", default="Hải Đăng", help="Voice preset ('Hải Đăng', 'Trúc Ly', 'Thiện Minh')")
    args = parser.parse_args()

    if os.path.exists(args.input):
        with open(args.input, "r", encoding="utf-8") as f:
            text = f.read()
    else:
        text = args.input

    generate_voice(text, args.output, args.voice)

if __name__ == "__main__":
    main()
