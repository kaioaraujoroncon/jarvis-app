# KRBC v4 (planta do complexo) · base de helpers herdada da v3
# KRBC v3 · projeto novo do mundo pessoal: torre elíptica navy com plataforma em balanço (heliponto), emblema "K",
# base de discos brancos com telhado verde, supertrees, cúpulas de vidro, anfiteatro laranja->azul.
# Paleta: nebulosa (laranja/azul/preto) + azul marinho + muito verde. Rodar: python3 krbc_blender.py (pacote bpy)
import bpy, bmesh, math, os, json, random
from mathutils import Vector, Matrix
bpy.ops.wm.read_factory_settings(use_empty=True)
OUT = os.path.dirname(os.path.abspath(__file__)); random.seed(7)

def hexc(h):
    h = h.lstrip('#'); c = tuple(int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    return tuple((x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4) for x in c)
def mat(nome, cor, metal=0.0, rough=0.5, alpha=1.0, emis=None, es=1.5):
    m = bpy.data.materials.new(nome); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*hexc(cor), 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough
    if alpha < 1:
        b.inputs['Alpha'].default_value = alpha
        try: m.blend_method = 'BLEND'
        except Exception: pass
        try: m.surface_render_method = 'BLENDED'
        except Exception: pass
    if emis: b.inputs['Emission Color'].default_value = (*hexc(emis), 1); b.inputs['Emission Strength'].default_value = es
    return m
M = {
 'branco': mat('branco', '#f4f7fb', .05, .45), 'navy': mat('navy', '#0a1f5c', .3, .35), 'preto': mat('preto', '#0b0f1e', .2, .6),
 'vidro': mat('vidro', '#0a1f5c', .5, .15, alpha=.85), 'vidroclaro': mat('vidroclaro', '#9fd0f5', .1, .05, alpha=.3),
 'laranja': mat('laranja', '#ff7a1a', 0, .45, emis='#ff7a1a', es=1.2), 'laranja2': mat('laranja2', '#f25c05', 0, .5),
 'azul': mat('azul', '#2a6df4', 0, .4), 'azulluz': mat('azulluz', '#4da3ff', 0, .3, emis='#4da3ff', es=2.0),
 'verde': mat('verde', '#2f9e44', 0, .7), 'verde2': mat('verde2', '#3dbb5d', 0, .7), 'verde3': mat('verde3', '#166534', 0, .7),
 'tronco': mat('tronco', '#5b3a29', 0, .8), 'agua': mat('agua', '#38b6e8', 0, .1, alpha=.8), 'cascata': mat('cascata', '#e8f6ff', 0, .1, alpha=.55),
 'prata': mat('prata', '#cfd8e0', .4, .35), 'carro1': mat('carro1', '#ff7a1a', .3, .4), 'carro2': mat('carro2', '#2a6df4', .3, .4), 'carro3': mat('carro3', '#e8edf3', .3, .4),
}
def novo(nome, m, smooth=False):
    me = bpy.data.meshes.new(nome); o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o); o.data.materials.append(m)
    return o, bmesh.new(), smooth
def fecha(t):
    o, bm, s = t; bm.to_mesh(o.data); bm.free()
    for p in o.data.polygons: p.use_smooth = s
    o.data.update()
class G:  # agrupa por material
    def __init__(s, smooth=False): s.d = {}; s.smooth = smooth
    def __call__(s, k):
        if k not in s.d: s.d[k] = novo('g_'+k, M[k], s.smooth)
        return s.d[k][1]
    def fim(s):
        for t in s.d.values(): fecha(t)
def box(bm, cx, cy, cz, sx, sy, sz, rz=0):
    v = bmesh.ops.create_cube(bm, size=1.0)['verts']; bmesh.ops.scale(bm, vec=(sx, sy, sz), verts=v)
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(rz, 3, 'Z'), verts=v); bmesh.ops.translate(bm, vec=(cx, cy, cz), verts=v)
def beam(bm, p0, p1, w, h):
    p0 = Vector(p0); p1 = Vector(p1); d = p1-p0; L = d.length
    v = bmesh.ops.create_cube(bm, size=1.0)['verts']; bmesh.ops.scale(bm, vec=(L, w, h), verts=v)
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=d.to_track_quat('X', 'Z').to_matrix(), verts=v); bmesh.ops.translate(bm, vec=(p0+p1)/2, verts=v)
def elip(bm, cx, cy, a, b, z0, z1, n=48, aberto=False, a1=None, b1=None):
    a1 = a if a1 is None else a1; b1 = b if b1 is None else b1
    A = [bm.verts.new((cx+a*math.cos(2*math.pi*i/n), cy+b*math.sin(2*math.pi*i/n), z0)) for i in range(n)]
    B = [bm.verts.new((cx+a1*math.cos(2*math.pi*i/n), cy+b1*math.sin(2*math.pi*i/n), z1)) for i in range(n)]
    for i in range(n): j = (i+1) % n; bm.faces.new((A[i], A[j], B[j], B[i]))
    if not aberto: bm.faces.new(list(reversed(A))); bm.faces.new(B)
def cil(bm, cx, cy, r, z0, z1, n=32, r1=None): elip(bm, cx, cy, r, r, z0, z1, n, False, r1, r1)
def arco(bm, cx, cy, r0, r1, a0, a1, z0, z1, n=24):
    P = []
    for i in range(n+1):
        a = a0+(a1-a0)*i/n; c, s = math.cos(a), math.sin(a)
        P.append([bm.verts.new((cx+r0*c, cy+r0*s, z0)), bm.verts.new((cx+r1*c, cy+r1*s, z0)), bm.verts.new((cx+r0*c, cy+r0*s, z1)), bm.verts.new((cx+r1*c, cy+r1*s, z1))])
    for i in range(n):
        p, q = P[i], P[i+1]
        bm.faces.new((p[2], p[3], q[3], q[2])); bm.faces.new((p[0], q[0], q[1], p[1])); bm.faces.new((p[0], p[2], q[2], q[0])); bm.faces.new((p[1], q[1], q[3], p[3]))
    for p, rev in ((P[0], 0), (P[-1], 1)):
        f = (p[0], p[1], p[3], p[2]); bm.faces.new(f if not rev else tuple(reversed(f)))
def bola(bm, cx, cy, cz, r, sub=1, esc=(1, 1, 1)):
    try: v = bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)['verts']
    except TypeError: v = bmesh.ops.create_icosphere(bm, subdivisions=sub, diameter=r)['verts']
    bmesh.ops.scale(bm, vec=esc, verts=v); bmesh.ops.translate(bm, vec=(cx, cy, cz), verts=v)
def domo(bm, cx, cy, r, n=20):
    try: v = bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=10, radius=r)['verts']
    except TypeError: v = bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=10, diameter=r)['verts']
    bmesh.ops.delete(bm, geom=[x for x in v if x.co.z < -.01], context='VERTS'); bmesh.ops.translate(bm, vec=(cx, cy, 0), verts=[x for x in bm.verts])


g = G(); gs = G(smooth=True)
# Coordenadas pensadas no campus (three.js): x, z. No Blender: (x, -z).
def P(x, z): return (x, -z)
def polar(ang_deg, r):
    a = math.radians(ang_deg); return (r*math.cos(a), r*math.sin(a))  # (x, z) do three
def via(a_deg, r0, r1, w=3.2):  # caminho radial
    x0, z0 = polar(a_deg, r0); x1, z1 = polar(a_deg, r1)
    beam(g('praca'), (*P(x0, z0), .06), (*P(x1, z1), .06), w, .1)
M['praca'] = mat('praca', '#e9e4dc', 0, .9); M['quadra'] = mat('quadra', '#2a6df4', 0, .8); M['quadra2'] = mat('quadra2', '#0a1f5c', 0, .85)
M['linha'] = mat('linha', '#ffffff', 0, .6); M['rede'] = mat('rede', '#111827', 0, .7, alpha=.75); M['flor1'] = mat('flor1', '#f472b6', 0, .8); M['flor2'] = mat('flor2', '#facc15', 0, .8)
M['palco'] = mat('palco', '#1e293b', 0, .6); M['piscina'] = mat('piscina', '#22c3ee', 0, .05, alpha=.9); M['madeira'] = mat('madeira', '#b08968', 0, .6)
FOOT = []  # (x, z, raio, nome) para o campus evitar colisões

# ---------- praça central ----------
cil(g('praca'), 0, 0, 19, 0, .1, 64); arco(g('laranja'), 0, 0, 19, 19.6, 0, 2*math.pi-.001, 0, .16, 64)
arco(g('navy'), 0, 0, 16.6, 17.0, 0, 2*math.pi-.001, .1, .14, 64)

# ---------- 1. TORRE KRBC (escritório) ----------
N = 18; PISO = 2.8; ZB = 5.0; ZT = ZB+N*PISO
def ab(i): t = i/N; return 12.2*(1-.30*t**1.4), 8.8*(1-.26*t**1.4)
elip(g('branco'), 0, 0, 15.5, 11.5, 0, ZB, 56); elip(g('vidro'), 0, 0, 15.6, 11.6, .4, ZB-.6, 56, True)   # lobby
elip(g('verde'), 0, 0, 15.0, 11.0, ZB, ZB+.35, 56)
cil(g('preto'), 0, 0, 3.2, ZB, ZT+3, 24)
for i in range(N):
    z0 = ZB+i*PISO; a0, b0 = ab(i); a1, b1 = ab(i+1)
    elip(gs('vidro'), 0, 0, a0, b0, z0, z0+PISO, 56, True, a1, b1)
    elip(g('branco'), 0, 0, a0+.45, b0+.45, z0-.05, z0+.25, 56)
    if i % 2 == 1: elip(g('azulluz' if i % 4 == 1 else 'laranja'), 0, 0, a0+.5, b0+.5, z0+.25, z0+.36, 56, True)
    if i in (4, 9):
        elip(g('verde2'), 0, 0, a0+2.0, b0+2.0, z0+.25, z0+.45, 56); elip(g('branco'), 0, 0, a0+2.1, b0+2.1, z0-.1, z0+.25, 56)
for k in range(24):
    a = 2*math.pi*k/24; a0, b0 = ab(0); a1, b1 = ab(N)
    beam(g('branco'), ((a0+.2)*math.cos(a), (b0+.2)*math.sin(a), ZB), ((a1+.2)*math.cos(a), (b1+.2)*math.sin(a), ZT), .14, .14)
a1, b1 = ab(N); elip(g('branco'), 0, 0, a1+.9, b1+.9, ZT, ZT+.6, 56)
elip(g('navy'), 0, 0, a1*.7, b1*.7, ZT+.6, ZT+2.4, 40, False, a1*.45, b1*.45)
cil(g('prata'), 0, 0, .35, ZT+2.4, ZT+16, 12, .1); bola(g('azulluz'), 0, 0, ZT+16.3, .8, 1)
FOOT.append((0, 0, 17.5, 'torre'))

# ---------- 2. HELIPONTO (plataforma em balanço da torre) ----------
hx, hz = polar(-35, 22); ZH = ZB+14*PISO
cil(g('branco'), *P(hx, hz), 7.6, ZH, ZH+.6, 56); arco(g('laranja'), *P(hx, hz), 6.9, 7.3, 0, 2*math.pi-.001, ZH+.6, ZH+.72, 56)
cil(g('preto'), *P(hx, hz), 5.0, ZH+.6, ZH+.67, 40)
bx, by = P(hx, hz); ang = math.atan2(by, bx)
for d in (-1.4, 1.4):
    beam(g('branco'), (bx+d*math.cos(ang), by+d*math.sin(ang), ZH+.68), (bx+d*math.cos(ang), by+d*math.sin(ang), ZH+.68), .01, .01)
box(g('laranja'), bx, by, ZH+.7, .55, 4.0, .06, ang); box(g('laranja'), bx+1.4*math.cos(ang), by+1.4*math.sin(ang), ZH+.7, .55, 3.0, .06, ang+math.pi/2)
box(g('laranja'), bx-1.4*math.cos(ang), by-1.4*math.sin(ang), ZH+.7, .55, 3.0, .06, ang+math.pi/2)
tx, ty = ab(14)[0]*.85*math.cos(ang), ab(14)[1]*.85*math.sin(ang)
beam(g('navy'), (tx, ty, ZH-1.2), (bx-3*math.cos(ang), by-3*math.sin(ang), ZH-.1), 3.0, 1.0)
t5x, t5y = ab(8)[0]*math.cos(ang), ab(8)[1]*math.sin(ang)
beam(g('branco'), (t5x, t5y, ZB+8*PISO), (bx+2.5*math.cos(ang), by+2.5*math.sin(ang), ZH-.5), 1.2, .8)
for k in range(14): a = 2*math.pi*k/14; bola(g('azulluz'), bx+7.4*math.cos(a), by+7.4*math.sin(a), ZH+.85, .25, 1)

# ---------- 3. CASA (estilo discos em balanço, virada pro mar) ----------
cx, cz = polar(40, 47)
for (dx, dz, r, z0, h) in ((0, 0, 10, 0, 3.4), (7, 6.5, 8, 2.6, 3.2), (-5, 6, 6, 3.8, 3.0), (3, -4, 5.5, 6.0, 2.6)):
    x, z = cx+dx, cz+dz; elip(g('branco'), *P(x, z), r, r, z0+h-.45, z0+h, 48); elip(g('branco'), *P(x, z), r-.3, r-.3, z0, z0+.4, 48)
    elip(g('vidroclaro'), *P(x, z), r-.6, r-.6, z0+.4, z0+h-.45, 48, True)
    elip(g('verde'), *P(x, z), r-.9, r-.9, z0+h, z0+h+.2, 40)
for (dx, dz) in ((9, 10), (5, 12), (11, 4)):   # pilares do balanço descendo pela rocha
    cil(g('branco'), *P(cx+dx, cz+dz), .45, -12, 2.6, 12)
px_, pz_ = cx-9, cz+2; box(g('madeira'), *P(px_, pz_), .1, 9, 5, .2); box(g('piscina'), *P(px_, pz_), .22, 7.6, 3.6, .1)
for k in range(4): box(g('branco'), *P(px_-3+2*k, pz_+3.6), .4, 1.0, 2.0, .4)
FOOT.append((cx, cz, 13, 'casa'))

# ---------- 4. GARAGEM (torre-vitrine com rampa em espiral) ----------
gx, gz = polar(78, 40); GX, GY = P(gx, gz)
for nv in range(3):
    z0 = nv*3.2; elip(g('branco'), GX, GY, 7.5, 7.5, z0, z0+.35, 40); elip(g('vidroclaro'), GX, GY, 7.0, 7.0, z0+.35, z0+3.2, 40, True)
    for k in range(5):
        a = 2*math.pi*k/5+nv; x, y = GX+4.2*math.cos(a), GY+4.2*math.sin(a); c = ['carro1', 'carro2', 'carro3'][(k+nv) % 3]
        box(g(c), x, y, z0+.85, 1.8, 3.8, .7, a); box(g(c), x, y, z0+1.45, 1.5, 2.0, .55, a)
elip(g('verde'), GX, GY, 7.5, 7.5, 9.6, 10.0, 40); cil(g('navy'), GX, GY, 1.6, 0, 9.6, 16)
bm = g('branco'); seg = 70; ri, re = 7.9, 10.4; T, B = [], []
for k in range(seg+1):
    t = k/seg; a = math.radians(-60+520*t); z = .15+9.4*t
    T.append((bm.verts.new((GX+ri*math.cos(a), GY+ri*math.sin(a), z)), bm.verts.new((GX+re*math.cos(a), GY+re*math.sin(a), z))))
    B.append((bm.verts.new((GX+ri*math.cos(a), GY+ri*math.sin(a), z-.3)), bm.verts.new((GX+re*math.cos(a), GY+re*math.sin(a), z-.3))))
for k in range(seg):
    (a0, b0), (a1_, b1_) = T[k], T[k+1]; (c0, d0), (c1, d1) = B[k], B[k+1]
    bm.faces.new((a0, b0, b1_, a1_)); bm.faces.new((c1, d1, d0, c0)); bm.faces.new((a0, a1_, c1, c0)); bm.faces.new((b1_, b0, d0, d1))
arco(g('azulluz'), GX, GY, 10.4, 10.6, 0, 2*math.pi-.001, 0, .3, 40)
FOOT.append((gx, gz, 11.5, 'garagem'))

# ---------- 5. QUADRA DE TÊNIS (tangente, padrão oficial 23,77 x 10,97) ----------
qx, qz = polar(-20, 40); QX, QY = P(qx, qz); qa = math.atan2(QY, QX)+math.pi/2   # comprimento na tangente
def qbox(m, u, v, z, su, sv, sz):  # u ao longo da quadra, v na largura
    x = QX+u*math.cos(qa)-v*math.sin(qa); y = QY+u*math.sin(qa)+v*math.cos(qa); box(g(m), x, y, z, su, sv, sz, qa)
qbox('quadra2', 0, 0, .08, 36, 18, .12); qbox('quadra', 0, 0, .15, 23.77, 10.97, .04)
L, W, S = 23.77/2, 10.97/2, 8.23/2
for v in (-W, W, -S, S): qbox('linha', 0, v, .18, 23.77, .08, .02)
for u in (-L, L): qbox('linha', u, 0, .18, .08, 10.97, .02)
for u in (-6.4, 6.4): qbox('linha', u, 0, .18, .08, 8.23, .02)
qbox('linha', 0, 0, .18, 12.8, .08, .02); qbox('rede', 0, 0, .6, .06, 12.8, .9); qbox('linha', 0, 0, 1.07, .08, 12.8, .06)
for v in (-6.4, 6.4): qbox('prata', 0, v, .6, .15, .15, 1.1)
for (u, sv) in ((-18, 18), (18, 18)): qbox('verde3', u, 0, 1.1, .2, sv, 2.0)
for v in (-9, 9): qbox('verde3', 0, v, 1.1, 36, .2, 2.0)
FOOT.append((qx, qz, 19.5, 'quadra'))

# ---------- 6. ANFITEATRO (briefing do dia) ----------
ax, az = polar(120, 37); AX, AY = P(ax, az); aa = math.atan2(-AY, -AX)  # degraus olhando para o palco (lado de fora)
cores = ['laranja', 'laranja2', 'laranja', 'azul', 'azulluz', 'navy']
pal = (AX+4*math.cos(aa+math.pi), AY+4*math.sin(aa+math.pi))
for k in range(6): arco(g(cores[k]), *pal, 5.5+k*1.25, 6.6+k*1.25, aa-1.05, aa+1.05, 0, .45+k*.42, 26)
cil(g('palco'), *pal, 4.6, 0, .5, 32)
bm = g('branco'); n = 20
for k in range(n):  # concha do palco
    a0 = aa+math.pi-1.3+2.6*k/n; a1_ = aa+math.pi-1.3+2.6*(k+1)/n
    for (r0, z0) in ((4.8, 6.0),):
        v = [bm.verts.new((pal[0]+r0*math.cos(a0), pal[1]+r0*math.sin(a0), z0)), bm.verts.new((pal[0]+r0*math.cos(a1_), pal[1]+r0*math.sin(a1_), z0)),
             bm.verts.new((pal[0]+.5*math.cos(a1_), pal[1]+.5*math.sin(a1_), z0+.9)), bm.verts.new((pal[0]+.5*math.cos(a0), pal[1]+.5*math.sin(a0), z0+.9))]
        bm.faces.new(v)
for d in (-1, 1): cil(g('prata'), pal[0]+3.6*math.cos(aa+math.pi+d*1.1), pal[1]+3.6*math.sin(aa+math.pi+d*1.1), .2, 0, 6.2, 8)
FOOT.append((ax, az, 13.5, 'anfiteatro'))

# ---------- 7. LAGO com ponte ----------
lx, lz = polar(158, 41); elip(g('agua'), *P(lx, lz), 9, 6, .03, .14, 40)
beam(g('madeira'), (*P(lx-9.5, lz+2), .5), (*P(lx+9.5, lz-2), .5), 1.8, .25)
FOOT.append((lx, lz, 10, 'lago'))

# ---------- 8. JARDINS (supertrees + cúpulas) ----------
def supertree(x, z, h, r):
    X, Y = P(x, z)
    cil(g('tronco'), X, Y, .8, 0, h*.55, 12, .5); cil(g('verde3'), X, Y, 1.0, 0, h*.5, 12, .75)
    elip(g('verde2'), X, Y, r, r, h*.55, h*.8, 28, False, r*1.35, r*1.35)
    arco(g('azulluz'), X, Y, r*1.3, r*1.38, 0, 2*math.pi-.001, h*.8, h*.8+.25, 36); arco(g('laranja'), X, Y, r*.9, r*.97, 0, 2*math.pi-.001, h*.55, h*.55+.2, 28)
    cil(g('verde'), X, Y, r*1.3, h*.8, h*.86, 28, r*.9)
    for k in range(6): a = 2*math.pi*k/6; beam(g('tronco'), (X, Y, h*.55), (X+r*1.2*math.cos(a), Y+r*1.2*math.sin(a), h*.8), .2, .2)
    FOOT.append((x, z, r*1.4, 'supertree'))
ST = [(*polar(190, 28), 22, 4.4), (*polar(212, 47), 18, 3.6), (*polar(236, 27), 20, 4.0), (*polar(262, 46), 16, 3.2), (*polar(180, 49), 14, 3.0)]
for s in ST: supertree(*s)
beam(g('branco'), (*P(ST[0][0], ST[0][1]), 16), (*P(ST[2][0], ST[2][1]), 16), .7, .35)
beam(g('branco'), (*P(ST[2][0], ST[2][1]), 15), (*P(ST[3][0], ST[3][1]), 12.5), .7, .35)
def cupula(x, z, r, cascata=False):
    X, Y = P(x, z); domo(gs('vidroclaro'), X, Y, r); cil(g('verde'), X, Y, r-.2, 0, .2, 32)
    for k in range(8): a = 2*math.pi*k/8; bola(g('verde3' if k % 2 else 'flor1'), X+r*.6*math.cos(a), Y+r*.6*math.sin(a), 1.0, r*.16, 1, (1, 1, .9))
    if cascata: cil(g('cascata'), X, Y, .9, .2, r*.92, 16); cil(g('agua'), X, Y, 2.8, .2, .45, 24)
    FOOT.append((x, z, r+1, 'cupula'))
cupula(*polar(205, 37), 7.5, True); cupula(*polar(250, 39), 6.5)

# ---------- LOTE DE EXPANSÃO (onde o Construir coloca novas alas) ----------
LX, LZ = 12.0, -38.0
cil(g('praca'), *P(LX, LZ), 14.5, 0, .05, 48)
for k in range(24):
    if k % 2 == 0: arco(g('laranja'), *P(LX, LZ), 14.2, 14.7, 2*math.pi*k/24, 2*math.pi*(k+1)/24, .05, .14, 4)
for (dx, dz) in ((-10, -7), (10, -7), (-10, 7), (10, 7)): cil(g('azulluz'), *P(LX+dx, LZ+dz), .35, 0, 1.2, 8)
FOOT_LOTE = (LX, LZ, 14.5)
# ---------- caminhos ----------
for a, r1 in ((40, 36), (78, 31), (-20, 31), (120, 27), (158, 32), (205, 29), (250, 32), (-72, 25)): via(a, 19, r1)
arco(g('praca'), 0, 0, 30.5, 33, math.radians(160), math.radians(290), 0, .08, 40)   # alameda dos jardins

# ---------- canteiros e árvores ----------
def livre(x, z, folga=2.0):
    if x*x+z*z < 20.5**2 or x*x+z*z > 55**2: return False
    if (x-FOOT_LOTE[0])**2+(z-FOOT_LOTE[1])**2 < (FOOT_LOTE[2]+1.5)**2: return False
    for (fx, fz, r, _) in FOOT:
        if (x-fx)**2+(z-fz)**2 < (r+folga)**2: return False
    for a in (40, 78, -20, 120, 158, 205, 250, -72):
        ux, uz = math.cos(math.radians(a)), math.sin(math.radians(a)); t = x*ux+z*uz
        if 19 < t < 50 and abs(-x*uz+z*ux) < 2.6: return False
    return True
pts = []; tries = 0
while len(pts) < 60 and tries < 8000:
    tries += 1; a = random.random()*6.283; r = 21+random.random()*33; x, z = r*math.cos(a), r*math.sin(a)
    if livre(x, z) and all((x-p[0])**2+(z-p[1])**2 > 8 for p in pts): pts.append((x, z))
for i, (x, z) in enumerate(pts):
    X, Y = P(x, z)
    if i % 5 == 0:
        cil(g(['flor1', 'flor2', 'laranja2'][i % 3]), X, Y, 1.6, 0, .35, 12)
    else:
        h = 1.6+random.random()*1.6; cil(g('tronco'), X, Y, .25, 0, h, 8)
        bola(g(random.choice(['verde', 'verde2', 'verde3'])), X, Y, h+1.0, 1.2+random.random()*.9, 1, (1, 1, 1.1))

g.fim(); gs.fim()
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'krbc.blend'))
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'krbc.glb'), export_format='GLB', export_apply=True)
info = {'altura_torre': round(ZT+16.8, 1), 'andares': N, 'piso': PISO, 'zb': ZB,
        'heliponto': {'x': round(hx, 2), 'z': round(hz, 2), 'y': round(ZH, 2)},
        'zonas': {'casa': [round(cx, 1), round(cz, 1)], 'garagem': [round(gx, 1), round(gz, 1)], 'quadra': [round(qx, 1), round(qz, 1)],
                  'anfiteatro': [round(ax, 1), round(az, 1)], 'lago': [round(lx, 1), round(lz, 1)]},
        'lote': [12.0, -38.0, 14.5], 'quadra_ret': [round(qx, 2), round(qz, 2), -20, 18, 9], 'vias': [[40, 33], [78, 28], [-20, 29], [120, 25], [158, 30], [205, 28], [250, 30], [-72, 25]],
        'foot': [[round(a, 1), round(b, 1), round(c, 1), d] for (a, b, c, d) in FOOT]}
json.dump(info, open(os.path.join(OUT, 'krbc_planta.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', os.path.getsize(os.path.join(OUT, 'krbc.glb'))//1024, 'KB', len(pts), 'arvores')
