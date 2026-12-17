"""Build SankalpPrep promo videos from real dashboard screenshots.

Usage: python promo/make_promo.py
Outputs (in promo/):
  sankalpprep-promo-portrait.mp4   1080x1920  ~18.6s  (Reels / Shorts)
  sankalpprep-promo-landscape.mp4  1920x1080  ~18.6s  (YouTube / X / LinkedIn)
  sankalpprep-promo-square.mp4     1080x1080  ~13.6s  (Feed teaser)
"""
import os
import subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter

BASE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(BASE, 'raw')
FRAMES = os.path.join(BASE, 'frames')
CLIPS = os.path.join(BASE, 'clips')
FONT_B = os.path.join(BASE, 'fonts', 'Bricolage.ttf')
FONT_J = os.path.join(BASE, 'fonts', 'Jakarta.ttf')
for d in (FRAMES, CLIPS):
    os.makedirs(d, exist_ok=True)

INK = (22, 33, 55)
INK2 = (86, 95, 112)
INK3 = (138, 145, 159)
PRIMARY = (41, 102, 255)
CORAL = (255, 140, 103)
TEAL = (0, 170, 182)
WHITE = (255, 255, 255)

FEATURES = [
    {
        'tag': '01 · Study',
        'lines': ['Plan your', 'day in seconds.'],
        'sub': 'Live tests, daily practice problems and a plan that keeps your streak alive.',
        'img': 'study',
        'nav': 'Study',
    },
    {
        'tag': '02 · Progress',
        'lines': ['Track every', 'mock test.'],
        'sub': 'Score, all-India rank, subject split and mastery, always up to date.',
        'img': 'progress-card',
        'nav': 'Progress',
    },
    {
        'tag': '03 · Explore',
        'lines': ['Find the right', 'questions.'],
        'sub': 'Search and filter NEET & JEE practice sets, PYQs and mock tests.',
        'img': 'explore',
        'nav': 'Explore',
    },
    {
        'tag': '04 · Test History',
        'lines': ['See the whole', 'picture.'],
        'sub': 'Nine mock tests, accuracy trends and a 12-week study heatmap.',
        'img': 'test-history',
        'nav': 'Test History',
    },
    {
        'tag': '05 · Question Review',
        'lines': ['Learn from', 'every mistake.'],
        'sub': 'Step-by-step solutions, doubt threads and mentor replies in minutes.',
        'img': 'review',
        'nav': 'Review',
    },
]
NAV = ['Study', 'Progress', 'Explore', 'Doubts', 'Profile']


def font(kind, size, weight):
    f = ImageFont.truetype(FONT_B if kind == 'b' else FONT_J, size)
    try:
        if kind == 'b':
            # Bricolage Grotesque axes: Optical size, Weight, Width
            f.set_variation_by_axes([96, weight, 100])
        else:
            f.set_variation_by_axes([weight])
    except Exception:
        pass
    return f


def fb(size, weight=800):
    return font('b', size, weight)


def fj(size, weight=500):
    return font('j', size, weight)


def wrap(draw, text, fnt, max_w):
    words = text.split()
    lines, cur = [], ''
    for w in words:
        test = (cur + ' ' + w).strip()
        if draw.textlength(test, font=fnt) <= max_w or not cur:
            cur = test
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def text_w(draw, text, fnt):
    return draw.textlength(text, font=fnt)


def background(w, h, seed=0):
    img = Image.new('RGB', (w, h))
    d = ImageDraw.Draw(img)
    top = (240, 246, 255)
    bot = (219, 233, 255)
    for y in range(h):
        t = y / max(1, h - 1)
        c = tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3))
        d.line([(0, y), (w, y)], fill=c)

    blobs = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    bd = ImageDraw.Draw(blobs)
    r1 = int(w * 0.42)
    ox = int(w * (0.86 if seed % 2 == 0 else 0.72))
    bd.ellipse([ox - r1, -r1 + int(h * 0.10), ox + r1, r1 + int(h * 0.10)], fill=(41, 102, 255, 46))
    r2 = int(w * 0.36)
    bd.ellipse([-r2 + int(w * 0.06), h - int(r2 * 1.15), r2 + int(w * 0.06), h + int(r2 * 0.65)], fill=(255, 140, 103, 62))
    r3 = int(w * 0.28)
    bd.ellipse([w - r3 - int(w * 0.02), h - int(r3 * 1.2), w + r3 - int(w * 0.02), h + int(r3 * 0.8)], fill=(219, 199, 248, 115))
    blobs = blobs.filter(ImageFilter.GaussianBlur(int(w * 0.075)))
    img.paste(blobs, (0, 0), blobs)

    grid = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    step = max(36, int(w * 0.042))
    for x in range(0, w, step):
        gd.line([(x, 0), (x, h)], fill=(22, 33, 55, 11), width=1)
    for y in range(0, h, step):
        gd.line([(0, y), (w, y)], fill=(22, 33, 55, 11), width=1)
    img.paste(grid, (0, 0), grid)
    return img.convert('RGBA')


def draw_logo(img, x, y, size):
    layer = Image.new('RGBA', img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.rounded_rectangle([x, y, x + size, y + size], radius=int(size * 0.32), fill=PRIMARY + (255,))
    f = fb(int(size * 0.56), 800)
    sw = text_w(d, 'S', f)
    bbox = d.textbbox((0, 0), 'S', font=f)
    th = bbox[3] - bbox[1]
    d.text((x + (size - sw) / 2, y + (size - th) / 2 - bbox[1] + 1), 'S', font=f, fill=WHITE)
    dot = int(size * 0.2)
    d.ellipse([x + size - dot + 2, y - 3, x + size + 2, y + dot - 3], fill=CORAL + (255,), outline=WHITE + (255,), width=max(2, size // 24))
    img.alpha_composite(layer)


def brand(img, x, y, scale=1.0):
    size = int(64 * scale)
    draw_logo(img, x, y, size)
    d = ImageDraw.Draw(img)
    tx = x + size + int(18 * scale)
    d.text((tx, y - int(4 * scale)), 'SankalpPrep', font=fb(int(40 * scale), 800), fill=INK)
    d.text((tx + 2, y + int(46 * scale)), 'NEET · JEE 2027', font=fj(int(23 * scale), 600), fill=INK3)


def pill(img, cx, cy, text, fnt, fg, bg, px=32, py=16, center=True, left=None):
    layer = Image.new('RGBA', img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    tw = text_w(d, text, fnt)
    bbox = d.textbbox((0, 0), text, font=fnt)
    th = bbox[3] - bbox[1]
    w = int(tw + px * 2)
    h = int(th + py * 2 + 4)
    x = int(cx - w / 2) if center else int(left)
    y = int(cy - h / 2)
    d.rounded_rectangle([x, y, x + w, y + h], radius=h // 2, fill=bg)
    d.text((x + px, y + py - bbox[1] + 1), text, font=fnt, fill=fg)
    img.alpha_composite(layer)
    return w, h


def paste_screenshot(canvas, key, box_w, center, angle=0.0, radius=26, border=10, shadow=True):
    shot = Image.open(os.path.join(RAW, key + '.png')).convert('RGB')
    ratio = box_w / shot.width
    h = round(shot.height * ratio)
    shot = shot.resize((box_w, h), Image.LANCZOS)
    card_w, card_h = box_w + border * 2, h + border * 2
    card = Image.new('RGBA', (card_w, card_h), (0, 0, 0, 0))
    d = ImageDraw.Draw(card)
    d.rounded_rectangle([0, 0, card_w - 1, card_h - 1], radius=radius + border, fill=WHITE + (255,))
    mask = Image.new('L', (box_w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, box_w - 1, h - 1], radius=radius, fill=255)
    card.paste(shot, (border, border), mask)

    pad = 110
    shadow_img = Image.new('RGBA', (card_w + pad * 2, card_h + pad * 2), (0, 0, 0, 0))
    if shadow:
        sd = ImageDraw.Draw(shadow_img)
        sd.rounded_rectangle([pad, pad + 18, pad + card_w, pad + card_h + 18], radius=radius + border, fill=(22, 33, 55, 82))
        shadow_img = shadow_img.filter(ImageFilter.GaussianBlur(34))
    layer = Image.new('RGBA', (card_w + pad * 2, card_h + pad * 2), (0, 0, 0, 0))
    layer.alpha_composite(shadow_img)
    layer.alpha_composite(card, (pad, pad))
    if angle:
        layer = layer.rotate(angle, resample=Image.BICUBIC, expand=True)
    cw, ch = layer.size
    canvas.alpha_composite(layer, (int(center[0] - cw / 2), int(center[1] - ch / 2)))


def draw_headline(img, draw, lines, x, y, size, line_h, center_w=None, accent_last=True):
    f = fb(size, 800)
    for i, line in enumerate(lines):
        color = PRIMARY if (accent_last and i == len(lines) - 1) else INK
        if center_w is not None:
            tw = text_w(draw, line, f)
            draw.text((center_w / 2 - tw / 2, y + i * line_h), line, font=f, fill=color)
        else:
            draw.text((x, y + i * line_h), line, font=f, fill=color)


def draw_sub(img, draw, text, x, y, max_w, size, center_w=None):
    f = fj(size, 500)
    lines = wrap(draw, text, f, max_w)
    lh = int(size * 1.5)
    for i, line in enumerate(lines):
        if center_w is not None:
            tw = text_w(draw, line, f)
            draw.text((center_w / 2 - tw / 2, y + i * lh), line, font=f, fill=INK2)
        else:
            draw.text((x, y + i * lh), line, font=f, fill=INK2)
    return len(lines) * lh


def nav_chips(img, cx, y, active, scale=1.0):
    d = ImageDraw.Draw(img)
    f = fj(int(27 * scale), 700)
    widths = [text_w(d, t, f) + int(56 * scale) for t in NAV]
    gap = int(16 * scale)
    total = sum(widths) + gap * (len(NAV) - 1)
    x = int(cx - total / 2)
    for t, w in zip(NAV, widths):
        fg = WHITE if t == active else INK2
        bg = PRIMARY + (255,) if t == active else WHITE + (235,)
        pill(img, 0, 0, t, f, fg, bg, px=int(28 * scale), py=int(14 * scale), center=False, left=x)
        # pill() centers vertically around cy=0, so redo position via manual draw below instead
        x += w + gap
    return total


def chips_row(img, cx, cy, active, scale=1.0):
    layer = Image.new('RGBA', img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    f = fj(int(27 * scale), 700)
    pad_x = int(28 * scale)
    pad_y = int(14 * scale)
    widths = [int(text_w(d, t, f) + pad_x * 2) for t in NAV]
    gap = int(14 * scale)
    h = int(int(f.size * 1.35) + pad_y * 2)
    total = sum(widths) + gap * (len(NAV) - 1)
    x = int(cx - total / 2)
    y = int(cy - h / 2)
    for t, w in zip(NAV, widths):
        fg = WHITE if t == active else INK2
        bg = PRIMARY + (255,) if t == active else WHITE + (238,)
        d.rounded_rectangle([x, y, x + w, y + h], radius=h // 2, fill=bg)
        tw = text_w(d, t, f)
        bbox = d.textbbox((0, 0), t, font=f)
        th = bbox[3] - bbox[1]
        d.text((x + (w - tw) / 2, y + (h - th) / 2 - bbox[1]), t, font=f, fill=fg)
        x += w + gap
    img.alpha_composite(layer)


STATS = [
    'Live tests & daily practice',
    'Mock score 540/720',
    'All-India cohort rank',
    'Every doubt answered',
    'Light & dark mode',
]


def header_pill(img, x, y, text, fg=PRIMARY, bg=(221, 233, 255, 255), size=27):
    layer = Image.new('RGBA', img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    f = fj(size, 700)
    tw = text_w(d, text, f)
    bbox = d.textbbox((0, 0), text, font=f)
    th = bbox[3] - bbox[1]
    pad_x, pad_y = 26, 14
    w, h = int(tw + pad_x * 2), int(th + pad_y * 2 + 4)
    d.rounded_rectangle([x, y, x + w, y + h], radius=h // 2, fill=bg)
    d.text((x + pad_x, y + pad_y - bbox[1] + 1), text, font=f, fill=fg)
    img.alpha_composite(layer)


def footer_url(img, w, h, center=True):
    d = ImageDraw.Draw(img)
    f = fj(int(h * 0.018), 600)
    url = 'github.com/aadithere/sankalpprep-dashboard'
    tw = text_w(d, url, f)
    x = (w - tw) / 2 if center else w * 0.06
    d.text((x, h - int(h * 0.05)), url, font=f, fill=INK3)


# ---------------------------------------------------------------- frames

def frame_intro(w, h, layout):
    img = background(w, h, seed=0)
    d = ImageDraw.Draw(img)
    if layout == 'portrait':
        brand(img, 64, 64, 1.0)
        d = ImageDraw.Draw(img)
        size = 118
        draw_logo(img, w / 2 - 72, 580, 144)
        f = fb(size + 18, 800)
        t = 'SankalpPrep'
        d.text((w / 2 - text_w(d, t, f) / 2, 770), t, font=f, fill=INK)
        draw_headline(img, d, ['Your NEET & JEE 2027', 'command center.'], 0, 970, 72, 88, center_w=w)
        y = 970 + 2 * 88 + 40
        y += draw_sub(img, d, 'Plan your day, track every mock, ask doubts and learn from every mistake.', 110, y, w - 220, 34, center_w=w) + 46
        chips_row(img, w / 2, y + 34, None)
        footer_url(img, w, h)
    elif layout == 'landscape':
        brand(img, 84, 70, 1.0)
        d = ImageDraw.Draw(img)
        draw_headline(img, d, ['Your NEET & JEE 2027', 'command center.'], 88, 290, 104, 122)
        y = 290 + 2 * 122 + 36
        y += draw_sub(img, d, 'Plan your day, track every mock test, ask doubts and learn from every mistake.', 120, y, 740, 34) + 44
        chips_row(img, 490, y + 40, None, 1.05)
        footer_url(img, w, h, center=False)
        paste_screenshot(img, 'progress', 900, (1370, 470), angle=2.4)
        paste_screenshot(img, 'study', 860, (1320, 700), angle=-2.0)
    else:
        brand(img, 56, 50, 0.82)
        d = ImageDraw.Draw(img)
        draw_logo(img, w / 2 - 60, 150, 120)
        f = fb(96, 800)
        t = 'SankalpPrep'
        d.text((w / 2 - text_w(d, t, f) / 2, 300), t, font=f, fill=INK)
        draw_headline(img, d, ['Your NEET & JEE 2027', 'command center.'], 0, 430, 66, 80, center_w=w)
        draw_sub(img, d, 'Plan. Practice. Track. Ask. Repeat.', 80, 620, w - 160, 42, center_w=w)
        chips_row(img, w / 2, 968, None, 0.95)
    return img.convert('RGB')


def frame_feature(w, h, layout, idx):
    feat = FEATURES[idx]
    img = background(w, h, seed=idx + 1)
    d = ImageDraw.Draw(img)
    if layout == 'portrait':
        brand(img, 64, 64, 1.0)
        header_pill(img, 84, 196, feat['tag'])
        d = ImageDraw.Draw(img)
        draw_headline(img, d, feat['lines'], 84, 282, 100, 114)
        draw_sub(img, d, feat['sub'], 84, 282 + 2 * 114 + 26, w - 168, 36)
        angle = 2.2 if idx % 2 == 0 else -2.2
        if feat['img'] == 'progress-card':
            paste_screenshot(img, feat['img'], 960, (w / 2, 1300), angle=angle)
        else:
            paste_screenshot(img, feat['img'], 912, (w / 2, 1230), angle=angle)
        active = feat['nav'] if feat['nav'] in NAV else None
        chips_row(img, w / 2, 1770, active, 1.0)
        footer_url(img, w, h)
    elif layout == 'landscape':
        brand(img, 84, 66, 1.0)
        header_pill(img, 88, 236, feat['tag'])
        d = ImageDraw.Draw(img)
        draw_headline(img, d, feat['lines'], 88, 312, 92, 106)
        draw_sub(img, d, feat['sub'], 88, 312 + 2 * 106 + 24, 700, 32)
        active = feat['nav'] if feat['nav'] in NAV else None
        chips_row(img, 490, 950, active, 1.0)
        footer_url(img, w, h, center=False)
        angle = 2.4 if idx % 2 == 0 else -2.4
        if feat['img'] == 'progress-card':
            paste_screenshot(img, feat['img'], 1000, (1340, 575), angle=angle)
        else:
            paste_screenshot(img, feat['img'], 980, (1340, 550), angle=angle)
        header_pill(img, 1520, 44, 'SankalpPrep dashboard', fg=INK2, bg=(255, 255, 255, 235))
    else:
        brand(img, 56, 46, 0.78)
        header_pill(img, 60, 150, feat['tag'], size=25)
        d = ImageDraw.Draw(img)
        draw_headline(img, d, feat['lines'], 60, 214, 76, 86)
        draw_sub(img, d, feat['sub'], 60, 214 + 2 * 86 + 14, w - 120, 28)
        angle = 1.8 if idx % 2 == 0 else -1.8
        if feat['img'] == 'progress-card':
            paste_screenshot(img, feat['img'], 960, (w / 2, 800), angle=angle)
        else:
            paste_screenshot(img, feat['img'], 940, (w / 2, 800), angle=angle)
    return img.convert('RGB')


def frame_outro(w, h, layout):
    img = background(w, h, seed=1)
    d = ImageDraw.Draw(img)
    if layout == 'portrait':
        brand(img, 64, 64, 1.0)
        d = ImageDraw.Draw(img)
        draw_headline(img, d, ['Built for', 'NEET & JEE 2027.'], 0, 380, 104, 120, center_w=w)
        draw_sub(img, d, 'A calmer way to plan, practise and track your preparation every single day.', 110, 700, w - 220, 36, center_w=w)
        stats_y = 900
        f = fj(30, 600)
        for i, s in enumerate(STATS):
            col = i % 2
            row = i // 2
            cx = w / 2 + (-235 if col == 0 else 235) if i < 4 else w / 2
            cy = stats_y + row * 86
            pill(img, cx, cy, s, f, INK, WHITE + (238,), px=28, py=16)
        pill(img, w / 2, 1320, 'Open the dashboard on GitHub', fj(34, 700), WHITE, PRIMARY + (255,), px=44, py=26)
        d = ImageDraw.Draw(img)
        url = 'github.com/aadithere/sankalpprep-dashboard'
        uf = fj(30, 600)
        d.text((w / 2 - text_w(d, url, uf) / 2, 1420), url, font=uf, fill=INK2)
        draw_logo(img, w / 2 - 48, 1600, 96)
    elif layout == 'landscape':
        brand(img, 84, 66, 1.0)
        d = ImageDraw.Draw(img)
        draw_headline(img, d, ['Built for', 'NEET & JEE 2027.'], 0, 250, 100, 114, center_w=w)
        draw_sub(img, d, 'A calmer way to plan, practise and track your preparation every single day.', 300, 520, w - 600, 32, center_w=w)
        pill(img, w / 2, 660, 'Open the dashboard on GitHub', fj(32, 700), WHITE, PRIMARY + (255,), px=44, py=24)
        d = ImageDraw.Draw(img)
        url = 'github.com/aadithere/sankalpprep-dashboard'
        uf = fj(28, 600)
        d.text((w / 2 - text_w(d, url, uf) / 2, 742), url, font=uf, fill=INK2)
        chips_row(img, w / 2, 860, None, 1.0)
        footer_url(img, w, h)
    else:
        brand(img, 56, 46, 0.8)
        d = ImageDraw.Draw(img)
        draw_headline(img, d, ['Built for', 'NEET & JEE 2027.'], 0, 230, 88, 100, center_w=w)
        pill(img, w / 2, 520, 'Open the dashboard on GitHub', fj(30, 700), WHITE, PRIMARY + (255,), px=40, py=22)
        d = ImageDraw.Draw(img)
        url = 'github.com/aadithere/sankalpprep-dashboard'
        uf = fj(28, 600)
        d.text((w / 2 - text_w(d, url, uf) / 2, 592), url, font=uf, fill=INK2)
        chips_row(img, w / 2, 760, None, 0.95)
        draw_logo(img, w / 2 - 42, 880, 84)
    return img.convert('RGB')


# ---------------------------------------------------------------- video

def run(cmd):
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError('ffmpeg failed:\n' + '\n'.join(cmd) + '\n' + res.stderr[-2000:])
    return res


def build_video(name, w, h, layout, dur, trans, scenes):
    clip_paths = []
    for i, (kind, idx) in enumerate(scenes):
        if kind == 'intro':
            frame = frame_intro(w, h, layout)
        elif kind == 'outro':
            frame = frame_outro(w, h, layout)
        else:
            frame = frame_feature(w, h, layout, idx)
        frame_path = os.path.join(FRAMES, f'{name}-{i:02d}.png')
        frame.save(frame_path)
        clip_path = os.path.join(CLIPS, f'{name}-{i:02d}.mp4')
        frames = int(round(dur * 30))
        zoom_in = i % 2 == 0
        if zoom_in:
            zexpr = "min(1+0.0009*on,1.08)"
        else:
            zexpr = "max(1.08-0.0009*on,1.0)"
        vf = (
            f"scale={w * 2}:{h * 2}:flags=lanczos,"
            f"zoompan=z='{zexpr}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={w}x{h}:fps=30,"
            f"format=yuv420p"
        )
        run([
            'ffmpeg', '-y', '-loglevel', 'error', '-loop', '1', '-i', frame_path,
            '-t', f'{dur + 0.2:.2f}', '-vf', vf, '-r', '30',
            '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', clip_path,
        ])
        clip_paths.append(clip_path)

    out = os.path.join(BASE, name + '.mp4')
    n = len(clip_paths)
    inputs = []
    for p in clip_paths:
        inputs += ['-i', p]
    parts = []
    prev = '0:v'
    for k in range(1, n):
        offset = k * (dur - trans)
        label = f'vx{k}'
        parts.append(f'[{prev}][{k}:v]xfade=transition=fade:duration={trans}:offset={offset:.3f}[{label}]')
        prev = label
    total = n * dur - (n - 1) * trans
    parts.append(f'[{prev}]fade=t=in:st=0:d=0.35,fade=t=out:st={total - 0.55:.3f}:d=0.55[vout]')
    run([
        'ffmpeg', '-y', '-loglevel', 'error', *inputs,
        '-filter_complex', ';'.join(parts), '-map', '[vout]',
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart', '-r', '30', out,
    ])
    return out


def main():
    feature_scenes = [('intro', 0)] + [('feature', i) for i in range(len(FEATURES))] + [('outro', 0)]

    portrait = build_video('sankalpprep-promo-portrait', 1080, 1920, 'portrait', 3.0, 0.4, feature_scenes)
    landscape = build_video('sankalpprep-promo-landscape', 1920, 1080, 'landscape', 3.0, 0.4, feature_scenes)
    square = build_video('sankalpprep-promo-square', 1080, 1080, 'square', 2.2, 0.3, feature_scenes)

    print('built:', portrait)
    print('built:', landscape)
    print('built:', square)


if __name__ == '__main__':
    main()
