#!/usr/bin/env python3
"""Generate responsive WebP variants for bundled photos.

For every src/assets/images/<name>.webp this writes
src/assets/images/responsive/<name>-<width>.webp for each width in WIDTHS.
The frontend (src/lib/imageAssets.ts) picks these up automatically and serves them via srcset.

Usage: python3 scripts/generate-responsive-images.py   (requires Pillow with WebP support)
Re-run after adding or replacing images; unchanged variants are skipped.
"""
from pathlib import Path
from PIL import Image

WIDTHS = (320, 640, 960)
QUALITY = 68
ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "src" / "assets" / "images"
TARGET = SOURCE / "responsive"


def main() -> None:
    TARGET.mkdir(exist_ok=True)
    expected = set()
    for source in sorted(SOURCE.glob("*.webp")):
        with Image.open(source) as image:
            image = image.convert("RGB")
            for width in WIDTHS:
                if width >= image.width:
                    continue
                out = TARGET / f"{source.stem}-{width}.webp"
                expected.add(out.name)
                if out.exists() and out.stat().st_mtime >= source.stat().st_mtime:
                    continue
                height = round(image.height * width / image.width)
                image.resize((width, height), Image.LANCZOS).save(out, "WEBP", quality=QUALITY, method=6)
                print(f"wrote {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)")
    for stale in TARGET.glob("*.webp"):
        if stale.name not in expected:
            stale.unlink()
            print(f"removed stale {stale.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
