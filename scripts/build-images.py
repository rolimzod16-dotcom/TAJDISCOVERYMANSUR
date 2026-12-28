"""Make responsive WebP copies of tour photos.
Usage: python scripts/build-images.py <folder with originals>
Writes public/img/<id>-<width>.webp and server/site/images.json."""
import json, os, sys
from PIL import Image, ImageFile, ImageOps
ImageFile.LOAD_TRUNCATED_IMAGES = True
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
out = os.path.join(root, 'public', 'img'); mf = os.path.join(root, 'server', 'site', 'images.json')
manifest = json.load(open(mf)) if os.path.exists(mf) else {}
for f in sorted(os.listdir(sys.argv[1])):
    key = f.split('.')[0]
    if len(key) != 36: continue
    try: im = ImageOps.exif_transpose(Image.open(os.path.join(sys.argv[1], f))).convert('RGB')
    except Exception as e: print('skip', f, type(e).__name__); continue
    w, h = im.size; widths = [x for x in (480, 960, 1600) if x < w] or []
    if w < 1600: widths.append(w)
    for x in widths:
        im.resize((x, round(h * x / w)), Image.LANCZOS).save(os.path.join(out, f'{key}-{x}.webp'), quality=76, method=6)
    manifest[key] = {'w': w, 'h': h, 'widths': widths}
    if key.startswith('f23d9912'):
        ImageOps.fit(im, (1200, 630)).save(os.path.join(out, 'og.jpg'), quality=82)
json.dump(manifest, open(mf, 'w'), indent=1); print(len(manifest), 'photos')
