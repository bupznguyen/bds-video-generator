"""
Download and stitch multi-tile high-resolution satellite imagery using Esri World Imagery service.
Usage: python scripts/download_map.py <lat> <lon> <zoom> <output_path> [--grid 3]
"""
import sys
import math
import urllib.request
from pathlib import Path
from PIL import Image

def lat_lon_to_tile(lat_deg: float, lon_deg: float, zoom: int):
    lat_rad = math.radians(lat_deg)
    n = 2.0 ** zoom
    xtile = int((lon_deg + 180.0) / 360.0 * n)
    ytile = int((1.0 - math.asinh(math.tan(lat_rad)) / math.pi) / 2.0 * n)
    return xtile, ytile

def download_tile(x: int, y: int, z: int) -> Image.Image:
    url = f"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
    headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=10) as resp:
        return Image.open(resp).convert("RGB")

def stitch_satellite_map(lat: float, lon: float, zoom: int, output_path: str, grid_w: int = 3, grid_h: int = 5):
    center_x, center_y = lat_lon_to_tile(lat, lon, zoom)
    half_w = grid_w // 2
    half_h = grid_h // 2

    canvas = Image.new("RGB", (grid_w * 256, grid_h * 256))
    print(f"[*] Downloading {grid_w}x{grid_h} satellite grid at zoom {zoom}...")

    for i, dx in enumerate(range(-half_w, half_w + 1)):
        for j, dy in enumerate(range(-half_h, half_h + 1)):
            tx = center_x + dx
            ty = center_y + dy
            try:
                tile = download_tile(tx, ty, zoom)
                canvas.paste(tile, (i * 256, j * 256))
            except Exception as e:
                print(f"[!] Warning: failed tile ({tx}, {ty}): {e}")

    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    canvas.save(output_path, quality=92)
    print(f"[+] Satellite map saved to {output_path} ({canvas.size[0]}x{canvas.size[1]})")

def main():
    if len(sys.argv) < 5:
        print("Usage: python download_map.py <lat> <lon> <zoom> <output_file.jpg> [grid_w] [grid_h]")
        print("Example: python download_map.py 12.684 108.038 15 public/assets/satellite_map.jpg 3 5")
        sys.exit(1)

    lat = float(sys.argv[1])
    lon = float(sys.argv[2])
    zoom = int(sys.argv[3])
    out = sys.argv[4]
    gw = int(sys.argv[5]) if len(sys.argv) > 5 else 3
    gh = int(sys.argv[6]) if len(sys.argv) > 6 else 5

    stitch_satellite_map(lat, lon, zoom, out, gw, gh)

if __name__ == "__main__":
    main()
