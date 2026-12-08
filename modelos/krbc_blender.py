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
# ---------- chão ----------
cil(g('verde'), 0, 0, 33, -.35, .05, 64)
cil(g('preto'), 0, 0, 18, .05, .25, 64); arco(g('laranja'), 0, 0, 18, 18.5, 0, 2*math.pi-.001, .06, .3, 64)
arco(g('navy'), 0, 0, 14.5, 15.0, 0, 2*math.pi-.001, .25, .32, 64)
# lago + ponte
cil(g('agua'), 15, -23, 7.5, .06, .16, 40); cil(g('agua'), 21, -19, 4.5, .06, .16, 32)
beam(g('branco'), (8, -17, 1.2), (19, -27, 1.2), 2.0, .35)
# ---------- torre elíptica ----------
N = 16; PISO = 2.7; ZB = 4.0; ZT = ZB+N*PISO
def ab(i): t = i/N; return 12.2*(1-.34*t**1.35), 8.6*(1-.30*t**1.35)
FUN = ['Garagem e acesso', 'Recepção e lobby', 'Café e jardim', 'Escritório aberto', 'Salas de reunião', 'Estúdio de criação', 'Biblioteca', 'Academia',
       'Sala de jogos', 'Lounge e cozinha', 'Jardim suspenso', 'Laboratório de ideias', 'Sala do Kaio', 'Sala de estratégia', 'Mirante', 'Cobertura']
andares = []
cil(g('preto'), 0, 0, 3.2, ZB, ZT+3, 24)  # núcleo
for i in range(N):
    z0 = ZB+i*PISO; a0, b0 = ab(i); a1, b1 = ab(i+1)
    elip(gs('vidro'), 0, 0, a0, b0, z0, z0+PISO, 56, True, a1, b1)
    elip(g('branco'), 0, 0, a0+.5, b0+.5, z0-.05, z0+.28, 56)              # laje branca (borda)
    if i % 3 == 1: elip(g('laranja'), 0, 0, a0+.55, b0+.55, z0+.28, z0+.42, 56, True)  # faixa de luz laranja
    if i % 3 == 2: elip(g('azulluz'), 0, 0, a0+.55, b0+.55, z0+.28, z0+.42, 56, True)
    if i in (2, 5, 10):  # terraços verdes em balanço
        elip(g('verde2'), 0, 0, a0+2.2, b0+2.2, z0+.28, z0+.5, 56); elip(g('branco'), 0, 0, a0+2.3, b0+2.3, z0-.1, z0+.28, 56)
        for k in range(10):
            a = 2*math.pi*k/10+i; bola(g('verde3'), (a0+1.6)*math.cos(a), (b0+1.6)*math.sin(a), z0+.9, .7, 1, (1, 1, .8))
    andares.append({'i': i+1, 'nome': FUN[i], 'z': round(z0, 2)})
# aletas verticais (colunas brancas finas) nos dois lados
for k in range(20):
    a = 2*math.pi*k/20; 
    for (z0, z1, ia, ib) in ((ZB, ZT, 0, N),):
        a0, b0 = ab(0); a1, b1 = ab(N)
        beam(g('branco'), ((a0+.25)*math.cos(a), (b0+.25)*math.sin(a), z0), ((a1+.25)*math.cos(a), (b1+.25)*math.sin(a), z1), .16, .16)
# cobertura e antena
a1, b1 = ab(N); elip(g('branco'), 0, 0, a1+.9, b1+.9, ZT, ZT+.5, 56); elip(g('navy'), 0, 0, a1*.6, b1*.6, ZT+.5, ZT+1.6, 40, False, a1*.5, b1*.5)
cil(g('prata'), 0, 0, .35, ZT+1.6, ZT+14, 12, .12); bola(g('azulluz'), 0, 0, ZT+14.3, .8, 1)
# plataforma em balanço (heliponto / Quinjet) com braço curvo
ZP = ZB+12*PISO; px = 20
cil(g('branco'), px, 0, 8.2, ZP, ZP+.6, 56); arco(g('laranja'), px, 0, 7.4, 7.8, 0, 2*math.pi-.001, ZP+.6, ZP+.75, 56)
cil(g('preto'), px, 0, 5.4, ZP+.6, ZP+.68, 40)
box(g('laranja'), px, 0, ZP+.72, .6, 4.4, .06); box(g('laranja'), px, 0, ZP+.72, 3.2, .6, .06); box(g('laranja'), px, 0, ZP+.72, 3.2, .6, .06, math.pi/2)
beam(g('navy'), (ab(12)[0]-.5, 0, ZP-1.5), (px-2, 0, ZP-.2), 3.2, 1.0)
beam(g('branco'), (ab(5)[0]+1, 0, ZB+4*PISO), (px+2, 0, ZP-.7), 1.4, .9)
cil(g('preto'), px+2, 0, 1.6, ZP-5, ZP-.5, 20, .9)
for k in range(16): a = 2*math.pi*k/16; bola(g('azulluz'), px+8.0*math.cos(a), 8.0*math.sin(a), ZP+.9, .28, 1)
# ---------- emblema K (original) na fachada frontal ----------
bpy.ops.mesh.primitive_torus_add(major_radius=4.6, minor_radius=.38, location=(0, -(ab(11)[1]+1.2), ZB+10.2*PISO), rotation=(math.pi/2, 0, 0), major_segments=48, minor_segments=12)
t = bpy.context.active_object; t.data.materials.append(M['laranja']); t.name = 'emblema_anel'
bpy.ops.mesh.primitive_cylinder_add(radius=4.3, depth=.3, location=(0, -(ab(11)[1]+.9), ZB+10.2*PISO), rotation=(math.pi/2, 0, 0), vertices=48)
t = bpy.context.active_object; t.data.materials.append(M['navy']); t.name = 'emblema_fundo'
ey = -(ab(11)[1]+1.25); ez = ZB+10.2*PISO; k_ = g('laranja')
box(k_, -1.3, ey, ez, .85, .5, 5.6); beam(k_, (-.8, ey, ez-.2), (2.4, ey, ez+2.9), .85, .5); beam(k_, (-.2, ey, ez+.4), (2.5, ey, ez-2.8), .85, .5)
beam(g('azulluz'), (-3.4, ey, ez-3.1), (3.6, ey, ez-3.1), .28, .3)
# ---------- base: discos brancos com telhado verde (Stark / Viettel) ----------
for (cx, cy, a, b, z0, h) in ((4, 14, 15, 8, 0, 3.6), (-7, 12, 11, 6.5, 3.6, 3.2), (11, 12.5, 8, 5.5, 3.6, 3.0)):
    elip(g('branco'), cx, cy, a, b, z0, z0+h, 56); elip(g('vidro'), cx, cy, a-.15, b-.15, z0+.4, z0+h-.4, 56, True)
    elip(g('verde'), cx, cy, a-.6, b-.6, z0+h, z0+h+.35, 56)
    for k in range(7): bola(g('verde3'), cx+(a-2)*math.cos(2*math.pi*k/7+z0), cy+(b-2)*math.sin(2*math.pi*k/7+z0), z0+h+.9, .8, 1)
# garagem com portas luminosas + carros
cil(g('navy'), -21, 3, 6.5, 0, 3.4, 40); cil(g('verde'), -21, 3, 6.0, 3.4, 3.8, 40)
for k in range(8):
    a = math.radians(-80+k*20); box(g('azulluz'), -21+6.5*math.cos(a), 3+6.5*math.sin(a), 1.1, 1.9, .2, 1.7, a+math.pi/2)
for k, (c, ang, r) in enumerate([('carro1', 200, 22), ('carro2', 208, 22), ('carro3', 216, 22), ('carro1', 224, 22), ('carro2', 232, 22), ('carro3', 192, 22)]):
    a = math.radians(ang); cx, cy = r*math.cos(a), r*math.sin(a)
    box(g(c), cx, cy, .9, 1.9, 4.2, .8, a+math.pi/2); box(g(c), cx, cy, 1.55, 1.6, 2.2, .6, a+math.pi/2)
# ---------- supertrees ----------
def supertree(x, y, h, r):
    cil(g('tronco'), x, y, .8, 0, h*.55, 12, .5); cil(g('verde3'), x, y, 1.0, 0, h*.5, 12, .75)
    elip(g('verde2'), x, y, r, r, h*.55, h*.8, 28, False, r*1.35, r*1.35)
    arco(g('azulluz'), x, y, r*1.3, r*1.38, 0, 2*math.pi-.001, h*.8, h*.8+.25, 36); arco(g('laranja'), x, y, r*.9, r*.97, 0, 2*math.pi-.001, h*.55, h*.55+.2, 28)
    cil(g('verde'), x, y, r*1.3, h*.8, h*.86, 28, r*.9)
    for k in range(6): a = 2*math.pi*k/6; beam(g('tronco'), (x, y, h*.55), (x+r*1.2*math.cos(a), y+r*1.2*math.sin(a), h*.8), .22, .22)
for (x, y, h, r) in ((24, 18, 20, 4.2), (14, 27, 16, 3.4), (-6, 28, 22, 4.6), (-26, 17, 17, 3.6), (-30, -8, 15, 3.0), (28, -3, 14, 3.0)): supertree(x, y, h, r)
beam(g('branco'), (24, 18, 15), (-6, 28, 15), .6, .35)  # passarela elevada
# ---------- cúpulas de vidro + cascata ----------
domo(gs('vidroclaro'), 30, 9, 7.5); cil(g('verde'), 30, 9, 7.2, 0, .2, 32)
for k in range(9): a = 2*math.pi*k/9; bola(g('verde3'), 30+4.5*math.cos(a), 9+4.5*math.sin(a), 1.1, 1.3, 1, (1, 1, .9))
cil(g('cascata'), 30, 9, 1.0, .2, 7.0, 16); cil(g('agua'), 30, 9, 3.2, .2, .45, 24)
domo(gs('vidroclaro'), -14, -29, 6.2); cil(g('verde'), -14, -29, 6.0, 0, .2, 32)
for k in range(7): a = 2*math.pi*k/7; bola(g('verde2'), -14+3.5*math.cos(a), -29+3.5*math.sin(a), 1.0, 1.1, 1)
# ---------- anfiteatro laranja -> azul ----------
cores = ['laranja', 'laranja2', 'laranja', 'azul', 'azulluz', 'navy']
ax, ay = -19, -19; ang = math.atan2(ay, ax)
cil(g('preto'), ax+2, ay+2, 4.4, 0, .3, 32)
for k in range(6): arco(g(cores[k]), ax, ay, 6+k*1.2, 7.2+k*1.2, ang-1.2, ang+1.2, 0, .5+k*.45, 26)
elip(g('branco'), ax+3, ay+3, 6, 3.4, 4.6, 5.0, 40); box(g('prata'), ax+0, ay+6, 2.3, .4, .4, 4.6); box(g('prata'), ax+6, ay, 2.3, .4, .4, 4.6)
# ---------- árvores ----------
pts = []
def livre(x, y):
    for (cx, cy, r) in ((0, 0, 21), (px, 0, 9), (-21, 3, 9), (30, 9, 10), (-14, -29, 8), (-19, -19, 13), (15, -23, 10), (21, -19, 7), (4, 14, 17), (-7, 12, 13), (11, 12.5, 10), (24, 18, 6), (14, 27, 5), (-6, 28, 6), (-26, 17, 5), (-30, -8, 5), (28, -3, 5)):
        if (x-cx)**2+(y-cy)**2 < r*r: return False
    return all((x-p[0])**2+(y-p[1])**2 > 9 for p in pts)
tries = 0
while len(pts) < 38 and tries < 4000:
    tries += 1; a = random.random()*6.283; r = 14+random.random()*18; x, y = r*math.cos(a), r*math.sin(a)
    if r < 32 and livre(x, y): pts.append((x, y))
for (x, y) in pts:
    h = 1.6+random.random()*1.6; cil(g('tronco'), x, y, .25, 0, h, 8)
    bola(g(random.choice(['verde', 'verde2', 'verde3'])), x, y, h+1.0, 1.3+random.random()*.9, 1, (1, 1, 1.1))
g.fim = g.fim; g.fim(); gs.fim()
# ---------- exporta ----------
for o in bpy.data.objects:
    if o.type == 'MESH': pass
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'krbc.blend'))
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'krbc.glb'), export_format='GLB', export_apply=True)
json.dump({'altura_total': round(ZT+14.8, 1), 'andares': andares, 'plataforma': {'x': px, 'z': round(ZP, 2)}}, open(os.path.join(OUT, 'krbc_andares.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', os.path.getsize(os.path.join(OUT, 'krbc.glb'))//1024, 'KB')
