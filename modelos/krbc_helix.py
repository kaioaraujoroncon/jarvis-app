# KRBC v5 · estilo Tencent Helix (Büro Ole Scheeren, Shenzhen)
# Gera modelos/krbc_helix.glb (Y para cima, como o exportador do Blender) e krbc_helix_preview.png.
# Usa bpy em modo headless (pip install bpy). Rodar: python3 krbc_helix.py
# Pegada da v4 mantida (raio ≈17 m, heliponto em y≈44.2) para o campus (campus/src.js) continuar encaixando.
import bpy, bmesh, math, os

OUT = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple((x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4) for x in c) + (1,)

def mat(nome, cor, metal=0.0, rough=0.5, emis=None, es=0.0):
    m = bpy.data.materials.new(nome); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = srgb(cor)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    if emis:
        b.inputs['Emission Color'].default_value = srgb(emis)
        b.inputs['Emission Strength'].default_value = es
    return m

MAT = {
    'vidro':   mat('vidro', '#4a6d92', .12, .22),        # vidro escuro facetado
    'vidro2':  mat('vidro2', '#6b8aa8', .1, .25),
    'branco':  mat('branco', '#f5f7fa', .05, .38),
    'teal':    mat('teal', '#2bb3a3', .1, .2, emis='#2bb3a3', es=.15),
    'verde':   mat('verde', '#3c9d4a', 0, .85),
    'verde2':  mat('verde2', '#6cbf5a', 0, .8),
    'cinza':   mat('cinza', '#cdd3da', .1, .5),
    'agua':    mat('agua', '#1e88c7', .2, .04),
    'navy':    mat('navy', '#0a1f5c', .3, .4),
}

def apply(obj, m):
    obj.data.materials.clear(); obj.data.materials.append(m)
    for p in obj.data.polygons: p.use_smooth = False
    return obj

def link(obj):
    bpy.context.collection.objects.link(obj); return obj

def to_mesh(obj):
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True); bpy.context.view_layer.objects.active = obj
    bpy.ops.object.convert(target='MESH')
    return bpy.context.view_layer.objects.active

def poly_profile(nome, pts):
    cu = bpy.data.curves.new(nome, 'CURVE'); cu.dimensions = '2D'
    sp = cu.splines.new('POLY'); sp.points.add(len(pts)-1)
    for i, (x, y) in enumerate(pts): sp.points[i].co = (x, y, 0, 1)
    sp.use_cyclic_u = True
    return bpy.data.objects.new(nome, cu)

def sweep(nome, pts3, profile, m):
    cu = bpy.data.curves.new(nome, 'CURVE'); cu.dimensions = '3D'; cu.fill_mode = 'FULL'
    sp = cu.splines.new('POLY'); sp.points.add(len(pts3)-1)
    for i, p in enumerate(pts3): sp.points[i].co = (p[0], p[1], p[2], 1)
    cu.bevel_mode = 'OBJECT'; cu.bevel_object = profile; cu.use_fill_caps = True
    obj = link(bpy.data.objects.new(nome, cu))
    return apply(to_mesh(obj), m)

def box(nome, size, loc, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.active_object; o.name = nome; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    return apply(o, m)

def cylinder(nome, r, h, loc, m, verts=48):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=h, location=loc)
    o = bpy.context.active_object; o.name = nome
    return apply(o, m)

def ellipsoid(nome, sx, sy, sz, loc, m, seg=32, rings=16, keep_top=True):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, location=loc)
    o = bpy.context.active_object; o.name = nome; o.scale = (sx, sy, sz)
    bpy.ops.object.transform_apply(scale=True)
    bm = bmesh.new(); bm.from_mesh(o.data)
    cut = [v for v in bm.verts]
    plane_no = (0, 0, 1) if keep_top else (0, 0, -1)
    # corta metade: mantém só a parte acima (ou abaixo) do centro
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:]+bm.edges[:]+bm.faces[:],
                           plane_co=(0, 0, loc[2]), plane_no=plane_no,
                           clear_outer=not keep_top, clear_inner=keep_top)
    bm.to_mesh(o.data); bm.free()
    return apply(o, m)

# ---------- 1. Quatro torres de vidro que nascem juntas e giram até o topo ----------
# (ângulo inicial, altura, espessura, material)
TORRES = [
    (40,  72.2, 'vidro'),
    (130, 60.5, 'vidro2'),
    (220, 66.0, 'vidro'),
    (310, 50.0, 'vidro2'),
]
def caminho_torre(ang, h, tw=1.5, n=90):
    pts = []
    for i in range(n+1):
        s = i/n
        rho = 1.2 + 5.2*(s**1.15)           # perto do centro na base, abre para o topo
        th = math.radians(ang) + tw*s       # giro em espiral
        pts.append((rho*math.cos(th), rho*math.sin(th), h*s))
    return pts

# perfil facetado (16 lados, cantos alternados) = fachada com malha fina
prof_torre = poly_profile('perfil_torre', [
    (2.5*math.cos(a)*(1.0 if k % 2 == 0 else .92), 1.9*math.sin(a)*(1.0 if k % 2 == 0 else .92))
    for k, a in enumerate([2*math.pi*i/16 for i in range(16)])])
bpy.context.collection.objects.link(prof_torre)

for idx, (ang, h, mk) in enumerate(TORRES):
    tw = 1.5 if idx % 2 == 0 else -1.2
    sweep(f'torre{idx}', caminho_torre(ang, h, tw), prof_torre, MAT[mk])
    # coroa branca recortada em ângulo no topo
    tx, ty, _ = caminho_torre(ang, h, tw)[-1]
    rot = (0.18, 0, math.radians(ang) + tw)
    box(f'coroa{idx}', (5.2, 4.6, 1.0), (tx, ty, h+0.4), MAT['branco'], rot=rot)
    # faixa branca de andar ao meio (linha horizontal da referência)
    mx, my, _ = caminho_torre(ang, h, tw)[len(caminho_torre(ang, h, tw))//2]
    box(f'faixa{idx}', (5.0, 4.4, .35), (mx, my, h*.5), MAT['branco'], rot=(0, 0, math.radians(ang)+tw*.5))

# ---------- 2. Cinco asas em gota com teto branco e claraboia verde-água ----------
ASAS = [(0, 12.5, 11.0), (72, 12.8, 12.5), (144, 12.0, 9.5), (216, 12.6, 11.5), (288, 12.3, 10.0)]
for idx, (ang, r, h) in enumerate(ASAS):
    x = r*math.cos(math.radians(ang)); y = r*math.sin(math.radians(ang))
    ellipsoid(f'asa{idx}', 4.0, 2.8, h/2.0, (x, y, 0), MAT['cinza'], keep_top=True)
    # corpo de vidro: a parte de cima da asa, com andares marcados por faixas brancas
    ellipsoid(f'asaVidro{idx}', 3.85, 2.65, (h-1.0)/2.0, (x, y, 0.0), MAT['vidro2'], keep_top=True)
    ellipsoid(f'asaTeto{idx}', 4.4, 3.1, 0.5, (x, y, h-0.3), MAT['branco'], keep_top=True)
    ellipsoid(f'claraboia{idx}', 2.3, 1.4, 0.12, (x+.4, y-.2, h+0.18), MAT['teal'], keep_top=True)
    # terraço em degraus: faixas brancas
    for k, z in enumerate([2.5, 5.5]):
        ellipsoid(f'degrau{idx}_{k}', 4.25 - .2*k, 2.95 - .2*k, .18, (x, y, z), MAT['branco'], keep_top=True)

# ---------- 3. Praça: podium em degraus, gramado, caminhos curvos e espelho d'água ----------
cylinder('podio1', 16.5, .9, (0, 0, .45), MAT['verde'], 64)
cylinder('podio2', 12.0, .7, (0, 0, 1.25), MAT['verde2'], 64)
cylinder('podio3', 8.2, .4, (0, 0, 1.75), MAT['verde'], 64)
# espelho d'água com borda branca
cylinder('agua', 3.6, .08, (-8.0, -7.5, 1.99), MAT['agua'], 48)
cylinder('borda_agua', 3.9, .12, (-8.0, -7.5, 1.95), MAT['cinza'], 48)
# caminhos curvos (faixas cinzas em espiral sobre o podium)
for k, (r0, r1, a0) in enumerate([(8.8, 15.2, 0.2), (10.5, 15.0, 3.3)]):
    pts = []
    for i in range(61):
        s = i/60; r = r0 + (r1-r0)*s; th = a0 + 2.2*s
        pts.append((r*math.cos(th), r*math.sin(th), 2.0))
    prof_caminho = poly_profile(f'perfil_caminho{k}', [(-.35, -.06), (.35, -.06), (.35, .06), (-.35, .06)])
    bpy.context.collection.objects.link(prof_caminho)
    sweep(f'caminho{k}', pts, prof_caminho, MAT['cinza'])

# ---------- 4. Heliponto em balanço, ligado à torre de 310° ----------
deck_c = (11.6, -7.6, 44.2)
box('heliponto', (8.0, 8.0, .6), deck_c, MAT['branco'])
box('heliponto_h', (3.2, .5, .06), (deck_c[0], deck_c[1], deck_c[2]+.33), MAT['navy'])
# viga que sai da torre (sai do centro da torre de 310°, no nível 44 m)
x0, y0 = 4.0, -4.0; x1, y1 = deck_c[0]-3.0, deck_c[1]+2.0
L = math.hypot(x1-x0, y1-y0)
# garagem (carros) a oeste e sala de estoque/relógios ao sul, fora da torre e das asas
box('garagem', (5.0, 6.0, 3.2), (-13.5, 0.0, 1.6), MAT['vidro2'])
box('garagem_teto', (5.4, 6.4, .3), (-13.5, 0.0, 3.35), MAT['branco'])
box('estoque_relogios', (4.5, 3.5, 2.8), (-4.0, -14.5, 1.4), MAT['navy'])
box('viga', (L, 1.1, 1.1), ((x0+x1)/2, (y0+y1)/2, 43.8), MAT['vidro'], rot=(0, 0, math.atan2(y1-y0, x1-x0)))

# ---------- Exporta GLB ----------
bpy.ops.object.select_all(action='SELECT')
glb = os.path.join(OUT, 'krbc_helix.glb')
bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', use_selection=False, export_yup=True, export_apply=True)
mesh_objs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
faces = sum(len(o.data.polygons) for o in mesh_objs)
print('GLB:', glb, os.path.getsize(glb), 'bytes;', len(mesh_objs), 'objetos;', faces, 'faces')
