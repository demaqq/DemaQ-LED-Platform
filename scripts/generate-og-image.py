#!/usr/bin/env python3
"""Generate public/og-image.jpg, the 1200x630 picture shown when a page is shared.

It crops the hero photo to 1200x630, darkens the lower third and puts the on-dark logo on it.
Usage: python3 scripts/generate-og-image.py   (requires Pillow with WebP support)
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PHOTO = ROOT / "src" / "assets" / "images" / "led_hero_stage_real_1790853027067.webp"
LOGO = ROOT / "src" / "assets" / "brand" / "demaq-logo-on-dark.webp"
OUT = ROOT / "public" / "og-image.jpg"
SIZE = (1200, 630)


def main() -> None:
    with Image.open(PHOTO) as photo:
        photo = photo.convert("RGB")
        scale = max(SIZE[0] / photo.width, SIZE[1] / photo.height)
        photo = photo.resize((round(photo.width * scale), round(photo.height * scale)), Image.LANCZOS)
        left = (photo.width - SIZE[0]) // 2
        top = (photo.height - SIZE[1]) // 2
        canvas = photo.crop((left, top, left + SIZE[0], top + SIZE[1])).convert("RGBA")

    shade = Image.new("RGBA", SIZE, (0, 0, 0, 0))
    start = SIZE[1] * 55 // 100
    for y in range(start, SIZE[1]):
        alpha = round(200 * (y - start) / (SIZE[1] - start))
        for x in range(SIZE[0]):
            shade.putpixel((x, y), (8, 12, 24, alpha))
    canvas = Image.alpha_composite(canvas, shade)

    with Image.open(LOGO) as logo:
        logo = logo.convert("RGBA")
        width = 420
        logo = logo.resize((width, round(logo.height * width / logo.width)), Image.LANCZOS)
        canvas.alpha_composite(logo, (48, SIZE[1] - logo.height - 40))

    canvas.convert("RGB").save(OUT, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
