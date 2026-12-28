# KRBC v5 · estilo Tencent Helix (Büro Ole Scheeren, Shenzhen)
# Gera modelos/krbc_helix.glb (Y para cima) e krbc_helix_preview.png.
# Usa bpy em modo headless (pip install bpy). Rodar: python3 krbc_helix.py
#
# Convenção: os números deste arquivo são as coordenadas do campus (x, z do three.js; altura = y).
# No Blender cada ponto (x, z) vira (x, -z). Assim a torre, o heliponto, a quadra e a garagem caem
# nos lugares de krbc_planta.json / campus/src.js (KRBC_ZONAS, KRBC_FOOT, KRBC_QUADRA).
import bpy, bmesh, math, os

OUT = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)

def P(x, z):
    """Coordenada do campus (x, z) -> coordenada do Blender (x, y)."""
    return (x, -z)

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
    'vidro':  mat('vidro', '#a9bccc', .0, .22),                            # vidro prateado
    'vidro2': mat('vidro2', '#7f97ab', .0, .25),
    'branco': mat('branco', '#f5f7fa', .05, .38),
    'teal':   mat('teal', '#2bb3a3', .1, .2, emis='#2bb3a3', es=.25),
    'verde':  mat('verde', '#3c9d4a', 0, .85),
    'verde2': mat('verde2', '#6cbf5a', 0, .8),
    'cinza':  mat('cinza', '#cdd3da', .1, .5),
    'agua':   mat('agua', '#1e88c7', .2, .04),
    'navy':   mat('navy', '#0a1f5c', .3, .4),
    'quadra': mat('quadra', '#2563eb', 0, .6),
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
    return link(bpy.data.objects.new(nome, cu))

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
    return apply(bpy.context.active_object, m)

def dome(nome, sx, sy, sz, loc, m, seg=32, rings=16):
    """Meia elipsoide para cima, com a base no plano z = loc[2]."""
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, location=loc)
    o = bpy.context.active_object; o.name = nome; o.scale = (sx, sy, sz)
    bpy.ops.object.transform_apply(scale=True)
    bm = bmesh.new(); bm.from_mesh(o.data)
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:]+bm.edges[:]+bm.faces[:],
                           plane_co=loc, plane_no=(0, 0, 1), clear_inner=False, clear_outer=True)
    bm.to_mesh(o.data); bm.free()
    return apply(o, m)

# ---------- 1. Quatro torres de vidro que nascem juntas e giram até o topo ----------
TORRES = [(40, 72.2, 'vidro'), (130, 60.5, 'vidro2'), (220, 66.0, 'vidro'), (310, 50.0, 'vidro2')]

def caminho_torre(ang, h, tw, n=90):
    pts = []
    for i in range(n+1):
        s = i/n
        rho = 3.4 + 5.6*(s**1.1)                    # base junta no centro, abre até o topo
        th = math.radians(ang) + tw*s                # giro em espiral
        x, z = rho*math.cos(th), rho*math.sin(th)
        bx, by = P(x, z)
        pts.append((bx, by, h*s))
    return pts

# perfil facetado (16 lados, cantos alternados): a fachada com malha fina
prof_torre = poly_profile('perfil_torre', [
    (4.0*math.cos(a)*(1.0 if k % 2 == 0 else .93), 3.0*math.sin(a)*(1.0 if k % 2 == 0 else .93))
    for k, a in enumerate([2*math.pi*i/16 for i in range(16)])])

for idx, (ang, h, mk) in enumerate(TORRES):
    tw = 1.4 if idx % 2 == 0 else -1.1
    path = caminho_torre(ang, h, tw)
    sweep(f'torre{idx}', path, prof_torre, MAT[mk])
    tx, ty, _ = path[-1]
    box(f'coroa{idx}', (6.2, 5.2, 1.0), (tx, ty, h+0.4), MAT['branco'], rot=(0.18, 0, math.radians(ang)+tw))
    mx, my, _ = path[len(path)//2]
    box(f'faixa{idx}', (6.0, 5.0, .35), (mx, my, h*.5), MAT['branco'], rot=(0, 0, math.radians(ang)+tw*.5))

# ---------- 2. Cinco asas em gota (r≈13.5) com teto branco inteiro e claraboia ----------
ASAS = [(0, 15.5, 11.0), (72, 15.8, 12.5), (144, 15.0, 9.5), (216, 15.6, 11.5), (288, 15.2, 10.0)]
for idx, (ang, r, h) in enumerate(ASAS):
    bx, by = P(r*math.cos(math.radians(ang)), r*math.sin(math.radians(ang)))
    dome(f'asa{idx}', 6.2, 4.4, h, (bx, by, 0), MAT['vidro2'])
    dome(f'asaTeto{idx}', 6.9, 5.1, 1.0, (bx, by, h-0.2), MAT['branco'])
    dome(f'claraboia{idx}', 2.6, 1.6, 0.15, (bx+.5, by, h+0.6), MAT['teal'])
    for k, zd in enumerate([2.5, 5.5]):
        dome(f'degrau{idx}_{k}', 5.2-.3*k, 3.7-.3*k, .2, (bx, by, zd), MAT['branco'])

# ---------- 3. Praça: podium em degraus, caminhos curvos e espelho d'água ----------
cylinder('podio1', 16.5, .9, (0, 0, .45), MAT['verde'], 64)
cylinder('podio2', 12.0, .7, (0, 0, 1.25), MAT['verde2'], 64)
cylinder('podio3', 8.2, .4, (0, 0, 1.75), MAT['verde'], 64)
ax, ay = P(-8.0, -7.5)
cylinder('borda_agua', 3.9, .12, (ax, ay, 1.95), MAT['cinza'], 48)
cylinder('agua', 3.6, .08, (ax, ay, 1.99), MAT['agua'], 48)
for k, (r0, r1, a0) in enumerate([(8.8, 15.2, 0.2), (10.5, 15.0, 3.3)]):
    pts = []
    for i in range(61):
        s = i/60; r = r0 + (r1-r0)*s; th = a0 + 2.2*s
        px, py = P(r*math.cos(th), r*math.sin(th))
        pts.append((px, py, 2.0))
    sweep(f'caminho{k}', pts, poly_profile(f'perfil_caminho{k}', [(-.35, -.06), (.35, -.06), (.35, .06), (-.35, .06)]), MAT['cinza'])

# ---------- 4. Heliponto em balanço, ligado à torre de 310°, no ponto da planta (18.0, -12.6) ----------
hx, hy = P(18.0, -12.6)
box('heliponto', (8.0, 8.0, .6), (hx, hy, 44.2), MAT['branco'])
box('heliponto_h', (3.2, .5, .06), (hx, hy, 44.2+.33), MAT['navy'])
x0, y0 = P(4.4, -4.4)                               # sai da torre de 310°, no nível 44 m
x1, y1 = hx-3.0, hy+2.0                              # borda do deck
box('viga', (math.hypot(x1-x0, y1-y0), 1.1, 1.1), ((x0+x1)/2, (y0+y1)/2, 43.8), MAT['vidro'],
    rot=(0, 0, math.atan2(y1-y0, x1-x0)))

# ---------- 5. Quadra de tênis no lugar da planta (37.6, -13.7), girada -20° no campus ----------
qx, qy = P(37.6, -13.7)
RQ = math.radians(20)                                # -20° no campus = +20° no plano
def rel(dx, dy):
    return qx + dx*math.cos(RQ) - dy*math.sin(RQ), qy + dx*math.sin(RQ) + dy*math.cos(RQ)
box('quadra_base', (23.8, 11.0, .08), (qx, qy, .04), MAT['quadra'], rot=(0, 0, RQ))
for (w, d, dx, dy) in [(23.8, .1, 0, -5.5), (23.8, .1, 0, 5.5), (.1, 11, -11.9, 0), (.1, 11, 11.9, 0), (12.8, .1, 0, 0)]:
    lx, ly = rel(dx, dy)
    box('linha', (w, d, .02), (lx, ly, .1), MAT['branco'], rot=(0, 0, RQ))
for dx in (-11.9, 11.9):
    for dy in (-3.0, 3.0):
        lx, ly = rel(dx, dy)
        cylinder('poste', .08, 3.0, (lx, ly, 1.5), MAT['navy'], 8)

# ---------- 6. Garagem (carros) no lugar da planta (8.3, 39.1) ----------
gx, gy = P(8.3, 39.1)
box('garagem', (12.0, 8.0, 4.2), (gx, gy, 2.1), MAT['vidro2'])
box('garagem_teto', (12.6, 8.6, .3), (gx, gy, 4.3), MAT['branco'])
box('garagem_portao', (4.0, .2, 3.4), (gx, gy-4.05, 1.7), MAT['navy'])

# ---------- 7. Sala de estoque e relógios, ao sul da torre ----------
sx, sy = P(-4.0, -14.5)
box('estoque_relogios', (4.5, 3.5, 2.8), (sx, sy, 1.4), MAT['navy'])

# ---------- Exporta GLB (Y para cima, sistema do campus) ----------
bpy.ops.object.select_all(action='SELECT')
glb = os.path.join(OUT, 'krbc_helix.glb')
bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', use_selection=False, export_yup=True, export_apply=True)
mesh_objs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
print('GLB:', glb, os.path.getsize(glb), 'bytes;', len(mesh_objs), 'objetos;',
      sum(len(o.data.polygons) for o in mesh_objs), 'faces')
