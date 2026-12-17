"""Make journal cover files: python3 scripts/tip-image.py <source image> <cover-name>"""
import sys
from PIL import Image, ImageOps
src, name = sys.argv[1], sys.argv[2]
out = 'public/images'
im = Image.open(src).convert('RGB')
for w in (800, 1600):
    im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(f'{out}/{name}-{w}.webp', quality=80)
ImageOps.fit(im, (1200, 630), Image.LANCZOS).save(f'{out}/og-{name}.jpg', quality=82)
print('wrote', name)
