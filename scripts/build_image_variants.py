#!/usr/bin/env python3
"""Regenerate the WebP responsive-image variants listed in image_sizes.json."""

import json
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SIZES_FILE = ROOT / "_data/image_sizes.json"


def main():
    metadata = json.loads(SIZES_FILE.read_text(encoding="utf-8"))
    for source, entry in metadata.items():
        path = ROOT / source.lstrip("/")
        if path.suffix.lower() == ".svg":
            continue
        with Image.open(path) as original:
            original.load()
            entry["width"], entry["height"] = original.size
            image = original.convert("RGBA" if "A" in original.getbands() else "RGB")
            entry["webp"] = []
            for width in (480, 960, 1440):
                if original.width < width:
                    continue
                resized = image.copy() if original.width == width else image.resize(
                    (width, max(1, round(original.height * width / original.width))),
                    Image.Resampling.LANCZOS,
                )
                output = path.with_name(f"{path.stem}.{width}.webp")
                resized.save(output, "WEBP", quality=92, method=6)
                entry["webp"].append(
                    {
                        "src": "/" + output.relative_to(ROOT).as_posix(),
                        "width": resized.width,
                        "height": resized.height,
                    }
                )
    SIZES_FILE.write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    count = sum(len(entry["webp"]) for entry in metadata.values())
    print(f"Generated {count} responsive WebP files for {len(metadata)} source images.")


if __name__ == "__main__":
    main()
