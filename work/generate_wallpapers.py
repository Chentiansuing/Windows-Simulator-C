# -*- coding: utf-8 -*-
"""生成 7 张原版 Windows 11 Bloom 风格 SVG 壁纸（项目内原创近似，不引用外部图片）。"""
import os
from urllib.parse import quote

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets', 'wallpapers')

PALETTES = [
    ('#061a33', '#0f3f72', ['#65b8ff', '#ffffff', '#8b6cff']),
    ('#10193a', '#3a3172', ['#ff9ec4', '#ffffff', '#7c8cff']),
    ('#031424', '#0b4a5a', ['#54e0d0', '#ffffff', '#2b8ad6']),
    ('#1b0f22', '#5a2348', ['#ff8fb8', '#ffffff', '#c06bff']),
    ('#061c2e', '#145b7d', ['#6fd8ff', '#ffffff', '#3a7bd5']),
    ('#120f24', '#33245c', ['#9aa8ff', '#ffffff', '#e08bff']),
    ('#1a1208', '#5b3a12', ['#ffc978', '#ffffff', '#ff7f6b']),
]


def svg(i, dark, mid, colors):
    a, b, c = colors
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{dark}"/>
      <stop offset="1" stop-color="{mid}"/>
    </linearGradient>
    <linearGradient id="r1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{a}" stop-opacity=".08"/>
      <stop offset=".45" stop-color="{a}" stop-opacity=".95"/>
      <stop offset=".7" stop-color="{b}" stop-opacity=".72"/>
      <stop offset="1" stop-color="{c}" stop-opacity=".18"/>
    </linearGradient>
    <linearGradient id="r2" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="{c}" stop-opacity=".12"/>
      <stop offset=".55" stop-color="{c}" stop-opacity=".7"/>
      <stop offset="1" stop-color="{a}" stop-opacity=".28"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="46%" r="60%">
      <stop offset="0" stop-color="{b}" stop-opacity=".38"/>
      <stop offset="1" stop-color="{b}" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="46"/>
    </filter>
  </defs>
  <rect width="1920" height="1080" fill="url(#bg)"/>
  <ellipse cx="960" cy="500" rx="820" ry="600" fill="url(#glow)"/>
  <path d="M-180 860 C 260 560, 620 980, 1010 560 S 1640 170, 2100 430"
        stroke="url(#r1)" stroke-width="330" fill="none" filter="url(#soft)" opacity=".86"/>
  <path d="M-140 780 C 330 470, 700 860, 1080 470 S 1680 130, 2070 350"
        stroke="url(#r1)" stroke-width="150" fill="none" opacity=".88"/>
  <path d="M-100 1010 C 420 720, 760 1090, 1160 720 S 1730 420, 2040 610"
        stroke="url(#r2)" stroke-width="110" fill="none" filter="url(#soft)" opacity=".7"/>
  <path d="M80 1080 C 560 820, 890 1120, 1300 820 S 1740 600, 1940 720"
        stroke="url(#r2)" stroke-width="46" fill="none" opacity=".55"/>
</svg>
'''


def apply():
    os.makedirs(OUT, exist_ok=True)
    css = []
    for i, (dark, mid, colors) in enumerate(PALETTES, 1):
        content = svg(i, dark, mid, colors)
        path = os.path.join(OUT, 'bloom-%d.svg' % i)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(os.path.basename(path), os.path.getsize(path))
        data_uri = 'data:image/svg+xml,' + quote(content, safe='')
        css.append('.wall{background-image:url("%s") !important;}' % data_uri)
        css.append('#wall[data-wall="%d"]{background-image:url("%s") !important;}' % (i, data_uri))
        css.append('.set-wall[data-wall="%d"]{background-image:url("%s") !important;}' % (i, data_uri))
        css.append('.set-preview-wall[data-wall="%d"]{background-image:url("%s") !important;}' % (i, data_uri))
    css_path = os.path.join(OUT, 'wallpapers-data.css')
    with open(css_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(css) + '\n')
    print('wallpapers-data.css', os.path.getsize(css_path))


if __name__ == '__main__':
    apply()
