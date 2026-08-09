from pathlib import Path
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "tmp" / "cave-assets"
BACKGROUNDS = ROOT / "public" / "images" / "games" / "cave-explorer" / "backgrounds"
OBJECTS = ROOT / "public" / "images" / "games" / "cave-explorer" / "objects"
BACKGROUNDS.mkdir(parents=True, exist_ok=True)
OBJECTS.mkdir(parents=True, exist_ok=True)

backgrounds = {
    "cave-main.png": "cave-main.webp",
    "cave-painting-chamber.png": "cave-painting-chamber.webp",
    "cave-hidden-chamber.png": "cave-hidden-chamber.webp",
    "camp-reconstruction.png": "camp-reconstruction.webp",
}

for source_name, output_name in backgrounds.items():
    image = Image.open(SOURCE / source_name).convert("RGB")
    image.thumbnail((1920, 1080), Image.Resampling.LANCZOS)
    image.save(BACKGROUNDS / output_name, "WEBP", quality=86, method=6)

def chroma_alpha(image: Image.Image, painting: bool = False) -> Image.Image:
    rgba = image.convert("RGBA")
    pixels = list(rgba.getdata())
    result = []
    for r, g, b, _ in pixels:
        green_score = g - max(r, b)
        if g > 105 and green_score > 22:
            alpha = max(0, min(255, 255 - int((green_score - 22) * 3.5)))
        else:
            alpha = 255
        if painting and alpha > 0:
            red_pigment = r > 92 and g < 108 and (r - g) > 34 and (r - b) > 34
            alpha = alpha if red_pigment else 0
        result.append((r, g, b, alpha))
    rgba.putdata(result)
    bbox = rgba.getchannel("A").getbbox()
    if bbox:
        rgba = rgba.crop(bbox)
    canvas = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    rgba.thumbnail((440, 440), Image.Resampling.LANCZOS)
    canvas.alpha_composite(rgba, ((512 - rgba.width) // 2, (512 - rgba.height) // 2))
    return canvas

sheet = Image.open(SOURCE / "objects-sheet-1.png")
names = [
    "stone-tool.png", "animal-bones.png", "fire-stones.png", "ash.png",
    "charcoal.png", "handprints.png", "wood.png", "camp-food.png",
]
cell_w, cell_h = sheet.width // 4, sheet.height // 2
for index, name in enumerate(names):
    x, y = index % 4, index // 4
    crop = sheet.crop((x * cell_w, y * cell_h, (x + 1) * cell_w, (y + 1) * cell_h))
    chroma_alpha(crop).save(OBJECTS / name, optimize=True)

sheet = Image.open(SOURCE / "objects-sheet-2.png")
names = [
    "sleeping-material.png", "small-stones.png", "cave-painting-part-1.png",
    "cave-painting-part-2.png", "cave-painting-part-3.png",
]
cell_w = sheet.width // 5
for index, name in enumerate(names):
    crop = sheet.crop((index * cell_w, 0, (index + 1) * cell_w, sheet.height))
    chroma_alpha(crop, painting=index >= 2).save(OBJECTS / name, optimize=True)

print(f"Created {len(backgrounds)} backgrounds and {len(names) + 8} transparent objects")
