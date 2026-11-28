"""
Studio mastering and audio ducking using FFmpeg.
Ducks background music by -22dB whenever voiceover is active.
Usage: python scripts/master_audio.py <voice_wav_or_mp3> <bgm_mp3> <output_mp3>
"""
import sys
import subprocess
from pathlib import Path

def master_and_duck(voice_path: str, bgm_path: str, output_path: str):
    print(f"[*] Mastering speech and mixing BGM with sidechain ducking...")
    # Filter complex explanation:
    # [0:a] Voiceover: highpass filter at 80Hz, EQ boost presence at 3kHz (+2dB), compression
    # [1:a] BGM: sidechaincompressed with voiceover as trigger:
    #       when voice is loud, BGM is reduced to ~0.08 (-22dB), attack 20ms, release 300ms
    # [v][bgm] amix merges the two streams into final mastered audio
    filter_complex = (
        "[0:a]highpass=f=80,equalizer=f=3000:t=q:w=1:g=2,acompressor=threshold=-18dB:ratio=3:attack=10:release=120[v];"
        "[1:a]volume=0.35[bgm_base];"
        "[bgm_base][v]sidechaincompress=threshold=0.04:ratio=8:attack=20:release=350[bgm_ducked];"
        "[v][bgm_ducked]amix=inputs=2:duration=first:dropout_transition=2[outa]"
    )

    cmd = [
        "ffmpeg", "-y",
        "-i", voice_path,
        "-stream_loop", "-1", "-i", bgm_path,
        "-filter_complex", filter_complex,
        "-map", "[outa]",
        "-c:a", "libmp3lame",
        "-b:a", "320k",
        "-ar", "48000",
        output_path
    ]

    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"[!] FFmpeg error: {res.stderr}")
        sys.exit(1)

    print(f"[+] Mastered audio written to {output_path} (48kHz, 320kbps MP3)")

def main():
    if len(sys.argv) < 4:
        print("Usage: python master_audio.py <voice_audio> <bgm_audio> <output_mixed.mp3>")
        sys.exit(1)

    master_and_duck(sys.argv[1], sys.argv[2], sys.argv[3])

if __name__ == "__main__":
    main()
