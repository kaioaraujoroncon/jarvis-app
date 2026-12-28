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
    'tronco': mat('tronco', '#6b4423', 0, .8),
    'copa':   mat('copa', '#2f9e44', 0, .7),
    'dourado': mat('dourado', '#d4a017', .8, .3),
    'vermelho': mat('vermelho', '#d62828', 0, .5),
    'central': mat('central', '#f5f7fa', .1, .3, emis='#4da3ff', es=1.2),
    'lago':   mat('lago', '#1e88c7', .2, .05),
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
        rho = 3.4 + 5.0*((1-s)**3)                    # base junta no centro, abre até o topo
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
    tw = 0.25 if idx % 2 == 0 else -0.2
    path = caminho_torre(ang, h, tw)
    sweep(f'torre{idx}', path, prof_torre, MAT[mk])
    tx, ty, _ = path[-1]
    box(f'coroa{idx}', (6.2, 5.2, 1.0), (tx, ty, h+0.4), MAT['branco'], rot=(0.18, 0, math.radians(ang)+tw))
    mx, my, _ = path[len(path)//2]
    box(f'faixa{idx}', (6.0, 5.0, .35), (mx, my, h*.5), MAT['branco'], rot=(0, 0, math.radians(ang)+tw*.5))

# ---------- 2. Cinco prédios em gota: contorno próprio extrudado do chão ao teto ----------
def gota(nome, xc, zc, R, z0, h, mats, dist=0.6):
    """Prédio de contorno em gota, com paredes do chão (z0) até z0+h e teto branco."""
    cx, cy = P(xc, zc)
    me = bpy.data.meshes.new(nome+'_m'); ob = link(bpy.data.objects.new(nome, me))
    bm = bmesh.new()
    vs = []
    for i in range(40):
        t = 2*math.pi*i/40
        x = R*math.cos(t); y = R*dist*math.sin(t)*(1+0.35*math.cos(t))
        vs.append(bm.verts.new((cx+x, cy+y, z0)))
    f = bm.faces.new(vs)
    res = bmesh.ops.extrude_face_region(bm, geom=[f])
    topv = [g for g in res['geom'] if isinstance(g, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, vec=(0, 0, h), verts=topv)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    for face in bm.faces:
        face.material_index = 1 if all(abs(v.co.z-(z0+h)) < 1e-6 for v in face.verts) else 0
    bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(m)
    ob.data.update()
    return ob

ASAS = [(15.5, 0.0, 11.0), (4.8, 14.8, 12.5), (-7.5, 13.0, 9.5), (-7.8, -13.5, 11.5), (5.4, -13.4, 10.0)]
for idx, (xc, zc, h) in enumerate(ASAS):
    gota(f'predio{idx}', xc, zc, 5.4, 0, h, [MAT['vidro2'], MAT['branco']])
    gota(f'claraboia{idx}', xc+.5, zc, 2.4, h, .15, [MAT['teal'], MAT['teal']], dist=.6)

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

# ---------- 6. Garagem larga com vagas para vários carros, no lugar da planta (8.3, 39.1) ----------
gx, gy = P(8.3, 39.1)
box('garagem', (16.0, 8.0, 4.2), (gx, gy, 2.1), MAT['vidro2'])
box('garagem_teto', (16.6, 8.6, .3), (gx, gy, 4.3), MAT['branco'])
box('garagem_portao', (9.0, .2, 3.4), (gx, gy-4.05, 1.7), MAT['navy'])
for k, m in enumerate(['branco', 'teal', 'cinza']):
    box(f'carro{k}', (2.4, 1.2, 1.4), (gx-4.0+k*4.0, gy-7.2, .7), MAT[m])

# ---------- 7. Sala de estoque e relógios, ao sul da torre ----------
sx, sy = P(-4.0, -14.5)
box('estoque_relogios', (4.5, 3.5, 2.8), (sx, sy, 1.4), MAT['navy'])

# ---------- 8. Zonas da planta que os rótulos apontam: lago, anfiteatro, jardins com supertrees e cúpulas ----------
def arvore(nome, campus_x, campus_z, h, copa):
    bx, by = P(campus_x, campus_z)
    cylinder(nome+'_tronco', .35, h, (bx, by, h/2), MAT['tronco'], 8)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, location=(bx, by, h+copa*.6), radius=copa)
    apply(bpy.context.active_object, MAT['copa'])

# lago (planta: -38, 15.4, raio 10)
lx, ly = P(-38.0, 15.4)
cylinder('lago', 10.0, .15, (lx, ly, .08), MAT['lago'], 48)
# anfiteatro (planta: -18.5, 32.0), degraus laranja -> azul
ax_, ay_ = P(-18.5, 32.0)
for k, cor in enumerate(['#ff7a1a', '#f0a050', '#7fb8e8', '#4da3ff']):
    m = mat(f'anf{k}', cor, 0, .5)
    cylinder(f'anf{k}', 13.5-2.4*k, .5, (ax_, ay_, .25+.5*k), m, 40)
# jardins: supertrees e cúpulas de vidro (planta)
for (x, z, r) in [(-27.6, -4.9, 6.2), (-39.9, -24.9, 5.0), (-15.1, -22.4, 5.6), (-6.4, -45.6, 4.5), (-49.0, 0.0, 4.2)]:
    arvore(f'super{x}_{z}', x, z, 7.0, r*.45)
for (x, z, r) in [(-33.5, -15.6, 8.5), (-13.3, -36.6, 7.5)]:
    cx_, cy_ = P(x, z)
    dome(f'cupula{x}_{z}', r*.9, r*.9, 4.0, (cx_, cy_, 0), MAT['vidro2'])
    cylinder(f'cupula_base{x}_{z}', r*.95, .2, (cx_, cy_, .1), MAT['verde'], 40)
# árvores extras em volta da praça e da casa (verde da referência)
for i, (x, z) in enumerate([(-22, 4), (-26, 18), (-10, 28), (28, 20), (30, -22), (48, -28), (60, 10), (-20, -28)]):
    arvore(f'arv{i}', x, z, 4.5, 2.2)

# ---------- 9. Central de IA do Jarvis (grande, em destaque), sala de metas e sala do Kaio ----------
# Central: no leste, perto da quadra e da casa, para ser vista de longe. Coroa dourada e anel azul luminoso.
cx_, cy_ = P(46.0, 6.0)
cylinder('central_base', 7.5, 1.0, (cx_, cy_, .5), MAT['branco'], 48)
cylinder('central_corpo', 6.2, 15.0, (cx_, cy_, 8.5), MAT['branco'], 48)
cylinder('central_anel', 6.6, .5, (cx_, cy_, 12.0), MAT['central'], 48)
cylinder('central_coroa', 4.2, 1.5, (cx_, cy_, 16.5), MAT['dourado'], 48)
dome('central_cupula', 4.2, 4.2, 3.0, (cx_, cy_, 17.25), MAT['vidro2'])
# Sala de metas 2027: volume baixo e vermelho/prata ao norte da central
mx_, my_ = P(28.0, 8.0)
box('sala_metas', (6.0, 5.0, 4.0), (mx_, my_, 2.0), MAT['cinza'])
box('sala_metas_faixa', (6.2, 5.2, .4), (mx_, my_, 4.2), MAT['vermelho'])
# Sala do Kaio (a sala pessoal fica no mesmo volume de metas; o interior é da thread de agenda)

# ---------- Exporta GLB (Y para cima, sistema do campus) ----------
bpy.ops.object.select_all(action='SELECT')
glb = os.path.join(OUT, 'krbc_helix.glb')
bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', use_selection=False, export_yup=True, export_apply=True)
mesh_objs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
print('GLB:', glb, os.path.getsize(glb), 'bytes;', len(mesh_objs), 'objetos;',
      sum(len(o.data.polygons) for o in mesh_objs), 'faces')
