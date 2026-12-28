# KRBC v5 · estilo Tencent Helix (Büro Ole Scheeren, Shenzhen)
# Gera modelos/krbc_helix.glb + krbc_helix_preview.png, sem precisar do Blender (usa trimesh + numpy).
# Mantém a pegada da v4 (torre em r≈17.5 na origem, heliponto em x≈18, z≈-12.6, y≈44.2) para o campus
# (campus/src.js: KRBC_FOOT, KRBC_ZONAS, emblemaKRBC) continuar encaixando.
# Rodar: python3 krbc_helix.py
import math, os
import numpy as np
import trimesh
from trimesh.visual import ColorVisuals

OUT = os.path.dirname(os.path.abspath(__file__))
RING = 40  # pontos por anel (suavidade das seções)

def rgba(hexcor, a=255):
    h = hexcor.lstrip('#')
    return [int(h[i:i+2], 16) for i in (0, 2, 4)] + [a]

def superellipse(a, b, n, rot=0.0, m=RING):
    t = np.linspace(0, 2*np.pi, m, endpoint=False)
    c, s = np.cos(t), np.sin(t)
    x = a*np.sign(c)*np.abs(c)**(2/n)
    y = b*np.sign(s)*np.abs(s)**(2/n)
    cr, sr = math.cos(rot), math.sin(rot)
    return np.stack([x*cr - y*sr, x*sr + y*cr], 1)

def loft(rings, zs):
    """Sólido fechado a partir de anéis (m,2) empilhados em zs, com tampas."""
    m = len(rings[0])
    V = np.vstack([np.column_stack([xy, np.full(m, z)]) for xy, z in zip(rings, zs)])
    F = []
    for k in range(len(zs)-1):
        for i in range(m):
            j = (i+1) % m
            a, b = k*m+i, k*m+j
            c, d = (k+1)*m+i, (k+1)*m+j
            F += [[a, b, d], [a, d, c]]
    bot_c = rings[0].mean(0); top_c = rings[-1].mean(0)
    ib = len(V); V = np.vstack([V, [bot_c[0], bot_c[1], zs[0]]])
    it = len(V); V = np.vstack([V, [top_c[0], top_c[1], zs[-1]]])
    last = (len(zs)-1)*m
    for i in range(m):
        j = (i+1) % m
        F += [[ib, j, i], [it, last+i, last+j]]
    mesh = trimesh.Trimesh(V, np.array(F), process=True)
    trimesh.repair.fix_normals(mesh)
    return mesh

def prism(cx, cy, a, b, n, z0, z1, twist=0.0, shrink=1.0, nz=36):
    """Torre: superelipse que gira (twist, rad) e afina (shrink no topo)."""
    zs = np.linspace(z0, z1, nz); rings = []
    for z in zs:
        f = (z-z0)/(z1-z0)
        sc = 1 - (1-shrink)*f*f
        rings.append(superellipse(a*sc, b*sc, n, rot=twist*f) + [cx, cy])
    return loft(rings, zs)

def slab(cx, cy, a, b, n, z, twist_at, shrink_at, h=0.5, grow=1.05):
    """Laje/faixa de andar: anel um pouco maior que a torre."""
    rings = [superellipse(a*shrink_at*grow, b*shrink_at*grow, n, rot=twist_at) + [cx, cy]] * 2
    return loft(rings, [z, z+h])

def sweep(rings):
    m = len(rings[0]); V = np.vstack(rings); F = []
    for k in range(len(rings)-1):
        for i in range(m):
            j = (i+1) % m
            a, b = k*m+i, k*m+j; c, d = (k+1)*m+i, (k+1)*m+j
            F += [[a, b, d], [a, d, c]]
    mesh = trimesh.Trimesh(V, np.array(F), process=False)
    return mesh

parts = []  # (nome, malha, cor)
def add(nome, mesh, cor):
    parts.append((nome, mesh, cor))

# ---- cores (paleta KRBC + vidro/prata da referência) ----
PRATA = '#c3cfd9'; VIDRO = '#1d3e66'; VIDRO_CLARO = '#2d7f94'; BRANCO = '#f4f7fb'
NAVY = '#0a1f5c'; LARANJA = '#ff7a1a'; VERDE = '#2f9e44'; VERDE_CLARO = '#58b96b'
TEAL = '#3fb8a6'; ESCURO = '#0b0f1e'

# ---- 1. Os quatro torres entrelaçadas (4 cantos de um quadrado girado) ----
# (ângulo, altura, cor da fachada, giro total em radianos)
TORRES = [
    (45,  72.2, PRATA,  1.10),
    (135, 58.0, VIDRO,  -0.90),
    (225, 64.0, PRATA,  1.00),
    (315, 49.0, VIDRO,  -0.80),
]
RAIO_TORRE = 6.2
for idx, (ang, h, cor, giro) in enumerate(TORRES):
    cx = RAIO_TORRE*math.cos(math.radians(ang)); cy = RAIO_TORRE*math.sin(math.radians(ang))
    a, b = 3.5, 2.9
    add(f'torre{idx}', prism(cx, cy, a, b, 3.4, 1.2, h, twist=giro, shrink=0.82), cor)
    # faixas brancas de andar (estilo da referência), a cada ~4.5 m
    z = 4.5 + idx*0.7
    while z < h-2:
        tw = giro*(z-1.2)/(h-1.2); sh = 1 - (1-0.82)*((z-1.2)/(h-1.2))**2
        add(f'faixa{idx}', slab(cx, cy, a, b, 3.4, z, tw, sh), BRANCO)
        z += 4.5
    # coroa branca no topo (plataforma em balanço, como na referência)
    tw = giro; sh = 0.82
    add(f'coroa{idx}', slab(cx, cy, a, b, 3.4, h, tw, sh, h=1.4, grow=1.18), BRANCO)

# ---- 2. Vortex Incubator: núcleo central + hélice laranja em espiral ----
add('nucleo', prism(0, 0, 1.6, 1.6, 4, 0, 60, twist=2.2, shrink=0.9), NAVY)
R_H, TURNS, H_H = 2.85, 2.4, 58.0
rings = []
N = 360
for i in range(N+1):
    t = i/N; th = 2*math.pi*TURNS*t; z = 0.8 + H_H*t
    px, py = R_H*math.cos(th), R_H*math.sin(th)
    rx, ry = math.cos(th), math.sin(th)
    dr, dz = 0.28, 0.6
    rings.append(np.array([
        [px+rx*dr, py+ry*dr, z+dz], [px+rx*dr, py+ry*dr, z-dz],
        [px-rx*dr, py-ry*dr, z-dz], [px-rx*dr, py-ry*dr, z+dz]]))
add('helice', sweep(rings), LARANJA)

# ---- 3. Cinco asas baixas em vela (teal + teto branco), dentro de r≈17 ----
ASAS = [(0, 11.0), (72, 11.5), (144, 10.0), (216, 11.5), (288, 10.5)]
for idx, (ang, h) in enumerate(ASAS):
    r = 13.4
    cx = r*math.cos(math.radians(ang)); cy = r*math.sin(math.radians(ang))
    add(f'asa{idx}', prism(cx, cy, 3.7, 2.7, 2.6, 1.2, h, twist=0.5, shrink=0.8), TEAL)
    add(f'asateto{idx}', slab(cx, cy, 3.7, 2.7, 2.6, h, 0.5, 0.8, h=1.1, grow=1.12), BRANCO)

# ---- 4. Podium verde com a praça (base da cena) ----
add('podio', prism(0, 0, 15.4, 15.4, 6, 0, 1.2, twist=0.0, shrink=1.0, nz=2), VERDE)
add('praca', prism(0, 0, 9.6, 9.6, 6, 1.2, 1.5, twist=0.0, shrink=1.0, nz=2), VERDE_CLARO)

# ---- 5. Heliponto em balanço (y≈44.2, x≈12.5, z≈-8.5) ligado à torre de 315° ----
# (coordenadas do modelo: x, y no plano; z é a altura; na exportação z vira y)
arm = trimesh.creation.box(extents=(6.0, 1.0, 1.0))
arm.apply_translation([7.2, -6.4, 43.7])
add('braco', arm, ESCURO)
deck = trimesh.creation.box(extents=(9.0, 9.0, 0.8))
deck.apply_translation([12.5, -8.5, 44.2-0.4])
add('heliponto', deck, BRANCO)
h_bar = trimesh.creation.box(extents=(4.0, 1.0, 0.06)); h_bar.apply_translation([12.5, -8.5, 44.2+0.43])
add('heliponto_h', h_bar, NAVY)

# ---- exporta GLB (Y para cima, como o exportador do Blender; o campus espera isso) ----
R_UP = trimesh.transformations.rotation_matrix(-math.pi/2, [1, 0, 0])  # z(altura) -> y
scene = trimesh.Scene()
for nome, mesh, cor in parts:
    mesh = mesh.copy()
    mesh.apply_transform(R_UP)
    mesh.visual = ColorVisuals(mesh=mesh, face_colors=np.tile(rgba(cor), (len(mesh.faces), 1)))
    scene.add_geometry(mesh, node_name=nome, geom_name=nome)
glb_path = os.path.join(OUT, 'krbc_helix.glb')
scene.export(glb_path, file_type='glb')
print('GLB:', glb_path, os.path.getsize(glb_path), 'bytes;', len(parts), 'partes;',
      sum(len(m.faces) for _, m, _ in parts), 'faces')
print('Bounds:', scene.bounds.round(2).tolist())

# ---- prévia PNG (para conferir sem abrir o campus) ----
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d.art3d import Poly3DCollection
from matplotlib.colors import to_rgb
fig = plt.figure(figsize=(9, 7), dpi=110)
ax = fig.add_subplot(111, projection='3d')
for nome, mesh, cor in parts:
    tris = mesh.vertices[mesh.faces]
    col = to_rgb(cor)
    pc = Poly3DCollection(tris, facecolors=col, edgecolors='none', linewidths=0)
    ax.add_collection3d(pc)
ax.set_xlim(-22, 22); ax.set_ylim(-22, 22); ax.set_zlim(0, 80)
ax.set_box_aspect((1, 1, 0.9))
ax.view_init(elev=24, azim=-55)
ax.set_axis_off()
ax.set_title('KRBC v5 · Tencent Helix (prévia)')
fig.savefig(os.path.join(OUT, 'krbc_helix_preview.png'), bbox_inches='tight')
print('Prévia salva.')
