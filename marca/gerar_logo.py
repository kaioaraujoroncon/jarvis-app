"""Gera a logo KRBC em vetor (SVG), a partir da prancha "Grade preto e off-white" enviada pelo Kaio em 28/12/2026.
As letras são traços de ponta redonda, medidos na prancha (800 x 800). O nome usa a fonte Manrope (licença OFL) convertida em curvas.
Uso: python3 gerar_logo.py <pasta com manrope-latin-300-normal.woff2 e manrope-latin-500-normal.woff2>"""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
PRETO, OFF = '#0e0e10', '#f2efe8'
# K, R, B, C com origem em (307,157); traço 10.7
KRBC = ('M5.4 5.4V83.6M65.5 5.4L5.4 48.6M23.4 35.6L65.5 83.6'
        'M120.6 83.6V5.4H157.4A21.8 21.8 0 0 1 157.4 49H120.6M155 49L184.7 83.6'
        'M5.4 198.6V120.6H38A19.5 19.5 0 0 1 38 159.6H5.4M38 159.6H42.4A19.5 19.5 0 0 1 42.4 198.6H5.4'
        'M182.6 131.9A39 39 0 1 0 182.6 187.1')
def nome(fonte, t, x0, x1, base, corpo):
    f = TTFont(fonte); gs, cm = f.getGlyphSet(), f.getBestCmap(); e = corpo / f['OS/2'].sCapHeight
    adv = [gs[cm[ord(c)]].width * e for c in t]; esp = (x1 - x0 - sum(adv)) / (len(t) - 1); p = SVGPathPen(gs, ntos=lambda v: f'{v:.2f}'.rstrip('0').rstrip('.')); x = x0
    for c, a in zip(t, adv): gs[cm[ord(c)]].draw(TransformPen(p, (e, 0, 0, -e, x, base))); x += a + esp
    return p.getCommands()
def simbolo(cor, x, y, k=1, t=10.7): return f'<path transform="translate({x} {y}) scale({k})" d="{KRBC}" fill="none" stroke="{cor}" stroke-width="{t}" stroke-linecap="round" stroke-linejoin="round"/>'
def svg(arq, vb, *partes): open(arq, 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{"".join(partes)}</svg>\n')
if __name__ == '__main__':
    d = sys.argv[1]; L, M = (os.path.join(d, f'manrope-latin-{w}-normal.woff2') for w in (300, 500))
    vert = nome(L, 'KAIO RONCON BUSINESS COMPANY', 172, 624, 430, 12.8)
    hz = nome(M, 'KAIO RONCON', 333, 510.6, 682.3, 16) + nome(M, 'BUSINESS COMPANY', 333, 592.3, 715.3, 16)
    for n, c in (('claro', OFF), ('escuro', PRETO)):
        svg(f'krbc_simbolo_{n}.svg', '0 0 190 204', simbolo(c, 0, 0)); svg(f'krbc_vertical_{n}.svg', '160 145 477 297', simbolo(c, 307, 157), f'<path d="{vert}" fill="{c}"/>')
        svg(f'krbc_horizontal_{n}.svg', '204 634 399 112', simbolo(c, 213.8, 644.7, .443, 12.6), f'<path d="{hz}" fill="{c}"/>')
    svg('krbc_prancha.svg', '0 0 800 800', f'<path fill="{PRETO}" d="M0 0H800V580H0z"/><path fill="{OFF}" d="M0 580H800V800H0z"/>', simbolo(OFF, 307, 157), f'<path d="{vert}" fill="{OFF}"/>', simbolo(PRETO, 213.8, 644.7, .443, 12.6), f'<path d="{hz}" fill="{PRETO}"/>')
