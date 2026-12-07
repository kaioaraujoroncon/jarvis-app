import bpy, bmesh, math, os
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
OUT = '/home/claude/jarvis-app/modelos'
os.makedirs(OUT, exist_ok=True)

def mat(nome, cor, metal=0.0, rough=0.5, emis=None):
    m = bpy.data.materials.new(nome); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*cor, 1)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    return m

def hexc(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16)/255 for i in (0, 2, 4))
def lin(c): return tuple((x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4) for x in c)

M_PRATA = mat('prata_facetada', lin(hexc('#cfd8e0')), .15, .45)
M_VIDRO = mat('vidro_espelhado', lin(hexc('#4a6f94')), .2, .25)
M_BRANCO = mat('branco', lin(hexc('#f8fafc')), .05, .5)
M_VERM = mat('rampa_vermelha', lin(hexc('#e3423b')), 0, .6)
M_PRACA = mat('praca', lin(hexc('#e7e5e4')), 0, .8)
M_AZUL = mat('vidro_entrada', lin(hexc('#93c5fd')), .6, .1)

def obj_from(nome, verts, faces, material, smooth=False):
    me = bpy.data.meshes.new(nome); me.from_pydata(verts, [], faces); me.update()
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o)
    o.data.materials.append(material)
    for p in me.polygons: p.use_smooth = smooth
    return o

def cone_facetado(nome, r_base, r_topo, z0, z1, aneis, lados, material):
    """Cone de triângulos: cada anel gira meio passo em relação ao anterior (efeito losango da BMW Welt)."""
    verts, faces = [], []
    for k in range(aneis + 1):
        t = k / aneis; r = r_base + (r_topo - r_base) * t; z = z0 + (z1 - z0) * t
        off = (k % 2) * math.pi / lados
        for i in range(lados):
            a = 2*math.pi*i/lados + off
            verts.append((r*math.cos(a), r*math.sin(a), z))
    for k in range(aneis):
        a0, a1 = k*lados, (k+1)*lados
        for i in range(lados):
            j = (i+1) % lados
            if k % 2 == 0:
                faces.append((a0+i, a0+j, a1+i)); faces.append((a0+j, a1+j, a1+i)) if False else None
                faces.append((a0+j, a1+j, a1+i)) if False else None
                faces.append((a0+j, a1+i, a1+((i-1) % lados)) ) if False else None
                faces.append((a0+i, a0+j, a1+i)); faces.append((a0+j, a1+i, a1+j)) if False else None
            else:
                pass
    # malha regular simples e robusta: dois triângulos por quadrilátero, alternando a diagonal
    faces = []
    for k in range(aneis):
        a0, a1 = k*lados, (k+1)*lados
        for i in range(lados):
            j = (i+1) % lados
            if (i + k) % 2 == 0:
                faces.append((a0+i, a0+j, a1+j)); faces.append((a0+i, a1+j, a1+i))
            else:
                faces.append((a0+i, a0+j, a1+i)); faces.append((a0+j, a1+j, a1+i))
    # tampas
    c0 = len(verts); verts.append((0, 0, z0)); c1 = len(verts); verts.append((0, 0, z1))
    for i in range(lados):
        j = (i+1) % lados
        faces.append((c0, a_idx(0, j, lados), a_idx(0, i, lados)))
        faces.append((c1, a_idx(aneis, i, lados), a_idx(aneis, j, lados)))
    return obj_from(nome, verts, faces, material, smooth=False)

def a_idx(k, i, lados): return k*lados + i

def cilindro(nome, r, h, z, material, lados=64):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=lados, radius1=r, radius2=r, depth=h)
    me = bpy.data.meshes.new(nome); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(nome, me); o.location = (0, 0, z + h/2); bpy.context.collection.objects.link(o)
    o.data.materials.append(material)
    for p in me.polygons: p.use_smooth = True
    return o

# --- praça e cones (medidas iguais às do esboço) ---
cilindro('praca', 21, .06, 0, M_PRACA)
cone_facetado('cone_baixo', 9, 3.2, .5, 8.5, 3, 10, M_PRATA)
cone_facetado('cone_alto_vidro', 3.2, 19, 8.0, 17.0, 6, 16, M_VIDRO)
cilindro('aro_disco', 19.6, .9, 16.95, M_BRANCO)
cilindro('laje_cobertura', 18.0, .35, 17.85, M_BRANCO)

# --- rampa curva (piso vermelho + muretas brancas) ---
pts = [Vector(p) for p in [(24, -22, .5), (22, -10, 1.2), (14, -2, 2.6), (6, 3, 4.4), (1, 1, 6.6), (-2, -3, 8.4)]]
cu = bpy.data.curves.new('trilha', 'CURVE'); cu.dimensions = '3D'
sp = cu.splines.new('NURBS'); sp.points.add(len(pts)-1)
for p, v in zip(sp.points, pts): p.co = (v.x, v.y, v.z, 1)
sp.use_endpoint_u = True; sp.order_u = 4
tr = bpy.data.objects.new('trilha', cu); bpy.context.collection.objects.link(tr)
dg = bpy.context.evaluated_depsgraph_get(); ev = tr.evaluated_get(dg); me_ev = ev.to_mesh()
# amostra a curva avaliada
N = 70
from mathutils import geometry
puntos = []
ptsC = [v for v in pts]
for i in range(N+1):
    t = i/N*(len(ptsC)-1); k = min(int(t), len(ptsC)-2); u = t-k
    p0 = ptsC[max(k-1, 0)]; p1 = ptsC[k]; p2 = ptsC[k+1]; p3 = ptsC[min(k+2, len(ptsC)-1)]
    puntos.append(.5*((2*p1) + (-p0+p2)*u + (2*p0-5*p1+4*p2-p3)*u*u + (-p0+3*p1-3*p2+p3)*u**3))
ev.to_mesh_clear(); bpy.data.objects.remove(tr)
W = 1.6; L, R = [], []
for i, p in enumerate(puntos):
    tg = (puntos[min(i+1, N)] - puntos[max(i-1, 0)]).normalized()
    sd = Vector((-tg.y, tg.x, 0)).normalized()*W
    L.append(p - sd); R.append(p + sd)
vs, fs = [], []
for l, r in zip(L, R): vs += [tuple(l), tuple(r)]
for i in range(N): a = i*2; fs.append((a, a+1, a+3)); fs.append((a, a+3, a+2))
obj_from('rampa_piso', vs, fs, M_VERM)
for nome, linha in (('murete_esq', L), ('murete_dir', R)):
    vs, fs = [], []
    for p in linha: vs += [tuple(p), (p.x, p.y, p.z+.9)]
    for i in range(N): a = i*2; fs.append((a, a+2, a+3)); fs.append((a, a+3, a+1))
    obj_from(nome, vs, fs, M_BRANCO)
# pilares da rampa
for idx in (int(N*.25), int(N*.45), int(N*.62)):
    p = puntos[idx]; bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=12, radius1=.7, radius2=.5, depth=p.z)
    me = bpy.data.meshes.new('pilar'); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('pilar', me); o.location = (p.x, p.y, p.z/2); bpy.context.collection.objects.link(o); o.data.materials.append(M_BRANCO)
# vitral da entrada
bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
me = bpy.data.meshes.new('entrada'); bm.to_mesh(me); bm.free()
o = bpy.data.objects.new('entrada', me); o.scale = (5, .3, 3.2); o.location = (-2, -5.5, 10); bpy.context.collection.objects.link(o); o.data.materials.append(M_AZUL)

# --- exporta ---
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'krbc.blend'))
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'krbc.glb'), export_format='GLB', export_apply=True, export_yup=True)
print('OK', os.listdir(OUT))
