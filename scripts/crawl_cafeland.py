"""
Crawl and extract structured project data from Cafeland project URLs.
Usage: python scripts/crawl_cafeland.py <URL> [output_json]
"""
import sys
import re
import json
import urllib.request
from pathlib import Path

def fetch_url(url: str) -> str:
    headers = {
        "User-Agent": (
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
            "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        )
    }
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return resp.read().decode("utf-8", errors="ignore")

def extract_project_data(html: str, url: str) -> dict:
    title_match = re.search(r"<h1[^>]*>(.*?)</h1>", html, re.DOTALL | re.IGNORECASE)
    title = re.sub(r"<[^>]+>", "", title_match.group(1)).strip() if title_match else "Dự Án Bất Động Sản"

    # Clean text to search keywords
    clean_text = re.sub(r"<script[^>]*>.*?</script>", "", html, flags=re.DOTALL | re.IGNORECASE)
    clean_text = re.sub(r"<style[^>]*>.*?</style>", "", clean_text, flags=re.DOTALL | re.IGNORECASE)
    clean_text = re.sub(r"<[^>]+>", " ", clean_text)
    clean_text = re.sub(r"\s+", " ", clean_text)

    # Extract info by patterns
    def search_pattern(pattern):
        m = re.search(pattern, clean_text, re.IGNORECASE)
        return m.group(1).strip() if m else ""

    location = search_pattern(r"Vị trí[:\s]+([^.]+?(?:phường|quận|huyện|tỉnh|thành phố|TP\.)[^.]+?\.)")
    developer = search_pattern(r"Chủ đầu tư[:\s]+([^.]+?\.)")
    scale = search_pattern(r"Quy mô[:\s]+([^.]+?\.)")
    legal = search_pattern(r"(giấy phép xây dựng[^.]+?\.)")

    # Extract all high-res project images
    img_urls = re.findall(r'https://cafeland\.vn/media/images/[^\s"\'<>]+\.(?:jpg|jpeg|png)', html, re.IGNORECASE)
    # Deduplicate while preserving order
    seen = set()
    unique_imgs = []
    for img in img_urls:
        if img not in seen:
            seen.add(img)
            unique_imgs.append(img)

    return {
        "source_url": url,
        "title": title,
        "location": location or "Trung tâm đô thị",
        "developer": developer or "Chủ đầu tư uy tín",
        "scale": scale or "Quy mô tiêu chuẩn",
        "legal": legal or "Pháp lý hoàn chỉnh",
        "images": unique_imgs[:6]
    }

def main():
    if len(sys.argv) < 2:
        print("Usage: python crawl_cafeland.py <cafeland_project_url> [output_file.json]")
        sys.exit(1)

    url = sys.argv[1]
    out_file = sys.argv[2] if len(sys.argv) > 2 else "project_data.json"

    print(f"[*] Crawling Cafeland: {url}...")
    html = fetch_url(url)
    data = extract_project_data(html, url)

    with open(out_file, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print(f"[+] Saved project data to {out_file}")
    print(f"    Title: {data['title']}")
    print(f"    Location: {data['location']}")
    print(f"    Images found: {len(data['images'])}")

if __name__ == "__main__":
    main()
