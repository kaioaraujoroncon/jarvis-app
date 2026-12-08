# KRBC v2 · torre circular futurista (inspirada em BMW Welt + Niemeyer): garagem na base, 12 andares com funções,
# fachada de vidro curva com aletas torcidas, heliponto e antena. Rodar: python3 krbc_blender.py (pacote bpy)
import bpy, bmesh, math, os, json
from mathutils import Vector, Matrix

bpy.ops.wm.read_factory_settings(use_empty=True)
OUT = os.path.dirname(os.path.abspath(__file__)); 

def hexc(h):
    h = h.lstrip('#'); c = tuple(int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    return tuple((x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4) for x in c)

def mat(nome, cor, metal=0.0, rough=0.5, alpha=1.0, emis=None):
    m = bpy.data.materials.new(nome); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*hexc(cor), 1)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    if alpha < 1:
        b.inputs['Alpha'].default_value = alpha
        try: m.blend_method = 'BLEND'
        except Exception: pass
        try: m.surface_render_method = 'BLENDED'
        except Exception: pass
    if emis:
        b.inputs['Emission Color'].default_value = (*hexc(emis), 1); b.inputs['Emission Strength'].default_value = 1.2
    return m

M = {
 'branco': mat('branco', '#f8fafc', .05, .45), 'prata': mat('prata', '#cfd8e0', .35, .35),
 'grafite': mat('grafite', '#334155', .1, .6), 'vidro': mat('vidro', '#7fb2e5', .1, .08, alpha=.38),
 'praca': mat('praca', '#e7e5e4', 0, .85), 'madeira': mat('madeira', '#b08968', 0, .6),
 'verde': mat('verde', '#22c55e', 0, .5), 'azul': mat('azul', '#3b82f6', 0, .4), 'amarelo': mat('amarelo', '#f59e0b', 0, .5),
 'vermelho': mat('vermelho', '#e11d48', 0, .45), 'roxo': mat('roxo', '#8b5cf6', 0, .5),
 'luz': mat('luz', '#bfe6ff', 0, .3, emis='#7dd3fc'), 'asfalto': mat('asfalto', '#475569', 0, .9),
}

def novo(nome, material, smooth=False):
    me = bpy.data.meshes.new(nome); o = bpy.data.objects.new(nome, me)
    bpy.context.collection.objects.link(o); o.data.materials.append(material)
    return o, bmesh.new(), smooth

def fecha(trio):
    o, bm, smooth = trio
    bm.to_mesh(o.data); bm.free()
    for p in o.data.polygons: p.use_smooth = smooth
    o.data.update()

def box(bm, cx, cy, cz, sx, sy, sz, rz=0):
    r = bmesh.ops.create_cube(bm, size=1.0)
    verts = r['verts']
    bmesh.ops.scale(bm, vec=(sx, sy, sz), verts=verts)
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(rz, 3, 'Z'), verts=verts)
    bmesh.ops.translate(bm, vec=(cx, cy, cz), verts=verts)

def frustum(bm, r0, r1, z0, z1, lados=48, aberto=False, off=0.0):
    a = [bm.verts.new((r0*math.cos(2*math.pi*i/lados+off), r0*math.sin(2*math.pi*i/lados+off), z0)) for i in range(lados)]
    b = [bm.verts.new((r1*math.cos(2*math.pi*i/lados+off), r1*math.sin(2*math.pi*i/lados+off), z1)) for i in range(lados)]
    for i in range(lados):
        j = (i+1) % lados; bm.faces.new((a[i], a[j], b[j], b[i]))
    if not aberto:
        bm.faces.new(list(reversed(a))); bm.faces.new(b)

def disco(bm, r, z0, h, lados=48): frustum(bm, r, r, z0, z0+h, lados)

# ---------- parâmetros ----------
N = 12; PISO = 2.4; Z_BASE = 3.4
ANDARES = [  # nome, material do detalhe
 ('Garagem e recepção', 'vermelho'), ('Recepção e lobby', 'azul'), ('Escritório aberto', 'madeira'), ('Salas de reunião', 'grafite'),
 ('Estúdio de criação', 'roxo'), ('Academia', 'verde'), ('Biblioteca', 'madeira'), ('Sala de jogos', 'amarelo'),
 ('Lounge e cozinha', 'vermelho'), ('Sala do Kaio', 'azul'), ('Mirante', 'prata'), ('Heliponto', 'branco')]
def raio(i): return 13.2 + 3.0*math.sin(math.pi*(i+.5)/N)   # silhueta que "respira"

# ---------- praça e base ----------
o = novo('praca', M['praca']); disco(o[1], 31, -.2, .25, 64); fecha(o)
o = novo('garagem', M['grafite']); frustum(o[1], 19.5, 19.0, 0, Z_BASE, 64); disco(o[1], 19.8, Z_BASE-.35, .35, 64); fecha(o)
o = novo('garagem_portas', M['luz'])
for k in range(14):
    a = 2*math.pi*k/14 + .12; box(o[1], 19.55*math.cos(a), 19.55*math.sin(a), 1.15, 3.0, .25, 2.0, a+math.pi/2)
fecha(o)
# rampa em espiral (Niemeyer) subindo ao redor da garagem
o = novo('rampa', M['branco']); bm = o[1]; seg = 60; ri, re = 20.3, 24.3; top, bot = [], []
for k in range(seg+1):
    t = k/seg; a = math.radians(-20 + 320*t); z = .25 + (Z_BASE-.1)*t
    top.append((bm.verts.new((ri*math.cos(a), ri*math.sin(a), z)), bm.verts.new((re*math.cos(a), re*math.sin(a), z))))
    bot.append((bm.verts.new((ri*math.cos(a), ri*math.sin(a), z-.35)), bm.verts.new((re*math.cos(a), re*math.sin(a), z-.35))))
for k in range(seg):
    (a0, b0), (a1, b1) = top[k], top[k+1]; (c0, d0), (c1, d1) = bot[k], bot[k+1]
    bm.faces.new((a0, b0, b1, a1)); bm.faces.new((c1, d1, d0, c0)); bm.faces.new((a0, a1, c1, c0)); bm.faces.new((b1, b0, d0, d1))
fecha(o)
# carros na praça
o = novo('carros', M['azul']); carros_b = novo('carros_vermelhos', M['vermelho']); carros_c = novo('carros_prata', M['prata'])
for k, (alvo) in enumerate([o, carros_b, carros_c, o, carros_b, carros_c, o, carros_b]):
    a = math.radians(210 + k*14); r = 28
    cx, cy = r*math.cos(a), r*math.sin(a)
    box(alvo[1], cx, cy, .9, 1.9, 4.2, .8, a+math.pi/2); box(alvo[1], cx, cy, 1.55, 1.6, 2.2, .6, a+math.pi/2)
fecha(o); fecha(carros_b); fecha(carros_c)
# copa de entrada (disco leve)
o = novo('copa_entrada', M['branco']); frustum(o[1], 8.5, 8.5, 5.0, 5.35, 48); fecha(o)
o = novo('copa_pilares', M['prata'])
for sx in (-4.5, 4.5): box(o[1], sx, -23.5, 2.5, .45, .45, 5.0)
fecha(o)

# ---------- torre ----------
nuc = novo('nucleo', M['branco']); frustum(nuc[1], 3.3, 3.3, Z_BASE, Z_BASE+N*PISO+2, 32); fecha(nuc)
lajes = {k: novo('laje_'+k, M[k]) for k in ('branco', 'azul', 'verde', 'amarelo', 'vermelho', 'roxo', 'madeira', 'grafite', 'prata')}
vidro = novo('vidro_fachada', M['vidro'], smooth=True); aletas = novo('aletas', M['branco'])
luz = novo('faixas_luz', M['luz'])
moveis = {k: novo('moveis_'+k, M[k]) for k in ('madeira', 'grafite', 'verde', 'azul', 'amarelo', 'vermelho', 'roxo', 'prata')}
for i in range(N):
    z0 = Z_BASE + i*PISO; r0 = raio(i); r1 = raio(i+1) if i+1 < N else r0-1.2
    acento = ANDARES[i][1]; lajes['branco' if acento not in lajes else acento][1]
    frustum(lajes['branco'][1], r0+.45, r0+.45, z0, z0+.32, 48)
    frustum(lajes[acento if acento in lajes else 'branco'][1], r0+.5, r0+.5, z0+.32, z0+.42, 48)  # faixa colorida da função
    frustum(vidro[1], r0, r1, z0+.42, z0+PISO, 48, aberto=True)
    frustum(luz[1], r0+.02, r0+.02, z0+.42, z0+.58, 48, aberto=True)
    tw = math.radians(i*5)
    for k in range(24):
        a = 2*math.pi*k/24 + tw; rr = (r0+r1)/2 + .12
        box(aletas[1], rr*math.cos(a), rr*math.sin(a), z0+.42+(PISO-.42)/2, .16, .42, PISO-.42, a)
    # mobiliário por função (visto através do vidro)
    mm = moveis[acento if acento in moveis else 'prata']; zz = z0+.42
    if i == 0:
        for k in range(10):
            a = 2*math.pi*k/10; box(moveis['vermelho'][1], 9*math.cos(a), 9*math.sin(a), zz+.4, 2.2, 1.2, .8, a)
    elif i == 1:
        for k in range(8):
            a = math.radians(200+k*17); box(mm[1], 8*math.cos(a), 8*math.sin(a), zz+.5, 2.6, .9, 1.0, a+math.pi/2)
    elif i in (2, 4):
        for k in range(14):
            a = 2*math.pi*k/14; box(mm[1], 8.8*math.cos(a), 8.8*math.sin(a), zz+.4, 1.6, .8, .8, a+math.pi/2)
    elif i == 3:
        box(moveis['grafite'][1], 0, 8.0, zz+.4, 4.0, 2.4, .8); box(moveis['grafite'][1], 0, -8.0, zz+.4, 4.0, 2.4, .8)
    elif i == 5:
        for k in range(8): box(mm[1], -9+k*2.5, 7.5, zz+.45, 1.0, 2.2, .9); 
    elif i == 6:
        for k in range(12):
            a = 2*math.pi*k/12; box(mm[1], 10*math.cos(a), 10*math.sin(a), zz+1.0, .5, 2.4, 2.0, a+math.pi/2)
    elif i == 7:
        box(moveis['verde'][1], 6, 0, zz+.45, 3.0, 1.7, .9); box(mm[1], -7, 5, zz+.5, 2.0, 1.2, 1.0); box(moveis['roxo'][1], -7, -5, zz+.5, 2.0, 1.2, 1.0)
    elif i == 8:
        for k in range(7):
            a = math.radians(150+k*22); box(mm[1], 9*math.cos(a), 9*math.sin(a), zz+.4, 2.4, 1.0, .8, a+math.pi/2)
    elif i == 9:
        box(moveis['azul'][1], 0, 7.5, zz+.5, 3.4, 1.5, 1.0); box(moveis['madeira'][1], 0, 5.0, zz+.35, 1.4, 1.4, .7)
for d in list(lajes.values()) + [vidro, aletas, luz] + list(moveis.values()): fecha(d)

# ---------- cobertura ----------
zt = Z_BASE + N*PISO
o = novo('cobertura', M['branco']); frustum(o[1], raio(N-1)+.6, raio(N-1)+.6, zt, zt+.5, 48); frustum(o[1], 8.5, 8.5, zt+.5, zt+.62, 48); fecha(o)
o = novo('heliponto_anel', M['amarelo']); frustum(o[1], 8.5, 8.5, zt+.62, zt+.7, 48); fecha(o)
o = novo('heliponto_H', M['grafite']); box(o[1], -1.6, 0, zt+.75, .5, 4.2, .06); box(o[1], 1.6, 0, zt+.75, .5, 4.2, .06); box(o[1], 0, 0, zt+.75, 3.2, .5, .06); fecha(o)
o = novo('domo', M['vidro'], smooth=True); bm = o[1]; bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=16, radius=5.2); 
bmesh.ops.translate(bm, vec=(0, 0, zt+.62), verts=bm.verts); fecha(o)
o = novo('antena', M['prata']); frustum(o[1], .45, .12, zt+.5, zt+13, 12); fecha(o)
o = novo('antena_luz', M['luz']); bm = o[1]; bmesh.ops.create_uvsphere(bm, u_segments=12, v_segments=8, radius=.45); bmesh.ops.translate(bm, vec=(0, 0, zt+13), verts=bm.verts); fecha(o)

# ---------- exportação ----------
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'krbc.blend'))
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'krbc.glb'), export_format='GLB', export_yup=True, export_apply=True)
json.dump({'altura_total': zt+13.5, 'z_base': Z_BASE, 'piso': PISO, 'andares': [{'n': i+1, 'nome': ANDARES[i][0], 'z': Z_BASE+i*PISO} for i in range(N)]},
          open(os.path.join(OUT, 'krbc_andares.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', os.path.getsize(os.path.join(OUT, 'krbc.glb'))//1024, 'KB')
