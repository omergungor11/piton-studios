"""Muhatap büstü: işaretli uzaklık alanıyla (SDF) yontulur, yürüyen küplerle ağa çevrilir, sadeleştirilir.

Dışarıdan model yok. Çalıştırma (numpy, scikit-image, fast-simplification, trimesh gerekir):
    python scripts/persona/build.py /tmp/persona.glb
    npx gltfpack -i /tmp/persona.glb -o public/v2/models/persona.glb -cc -kn -vp 14
"""
import sys
import numpy as np
import trimesh
import fast_simplification
from skimage.measure import marching_cubes

V = lambda *a: np.array(a, dtype=np.float32)


def ellipsoid(p, c, r):
    q = p - V(*c)
    k0 = np.linalg.norm(q / V(*r), axis=-1)
    k1 = np.linalg.norm(q / (V(*r) ** 2), axis=-1)
    return k0 * (k0 - 1) / np.maximum(k1, 1e-6)


def capsule(p, a, b, ra, rb=None):
    a, b = V(*a), V(*b)
    rb = ra if rb is None else rb
    t = np.clip(((p - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1)
    return np.linalg.norm(p - a - t[..., None] * (b - a), axis=-1) - (ra + (rb - ra) * t)


def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def smax(a, b, k):
    return -smin(-a, -b, k)


def step(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def mirror(p):
    q = p.copy()
    q[..., 0] = np.abs(q[..., 0])
    return q


def skull(q):
    d = ellipsoid(q, (0, 0.34, -0.12), (0.73, 0.74, 0.88))
    d = smin(d, ellipsoid(q, (0, -0.1, 0.2), (0.61, 0.76, 0.58)), 0.22)
    return d


def head(p):
    q = mirror(p)
    d = skull(q)
    d = smin(d, ellipsoid(q, (0, -0.52, 0.2), (0.43, 0.46, 0.5)), 0.14)
    d = smin(d, capsule(q, (0.43, -0.36, -0.05), (0.36, -0.6, 0.1), 0.13, 0.13), 0.24)  # çene köşesi
    d = smin(d, capsule(q, (0.36, -0.6, 0.1), (0.14, -0.86, 0.48), 0.14, 0.13), 0.2)
    d = smin(d, ellipsoid(q, (0, -0.85, 0.58), (0.17, 0.13, 0.13)), 0.18)
    d = smin(d, ellipsoid(q, (0.4, -0.13, 0.52), (0.19, 0.12, 0.19)), 0.14)  # elmacık
    d = smin(d, capsule(q, (0.06, 0.23, 0.75), (0.42, 0.22, 0.56), 0.075, 0.06), 0.1)  # kaş
    d = smax(d, -ellipsoid(q, (0.27, 0.07, 0.84), (0.15, 0.09, 0.12)), 0.08)  # göz çukuru
    d = smin(d, ellipsoid(q, (0.26, 0.06, 0.66), (0.12, 0.085, 0.1)), 0.03)
    d = smin(d, capsule(q, (0, 0.18, 0.76), (0, -0.2, 0.99), 0.06, 0.075), 0.07)  # burun
    d = smin(d, ellipsoid(q, (0, -0.235, 0.99), (0.085, 0.075, 0.085)), 0.05)
    d = smin(d, ellipsoid(q, (0.088, -0.26, 0.87), (0.05, 0.055, 0.08)), 0.07)
    d = smax(d, -ellipsoid(q, (0.048, -0.325, 0.93), (0.026, 0.03, 0.045)), 0.02)
    d = smin(d, ellipsoid(q, (0, -0.53, 0.64), (0.25, 0.18, 0.19)), 0.09)
    d = smin(d, capsule(q, (0.035, -0.475, 0.845), (0.17, -0.53, 0.755), 0.03, 0.014), 0.035)  # üst dudak
    d = smin(d, capsule(q, (0, -0.595, 0.825), (0.13, -0.567, 0.765), 0.044, 0.02), 0.045)
    d = smax(d, -capsule(q, (0, -0.532, 0.885), (0.185, -0.54, 0.77), 0.011, 0.012), 0.018)
    d = smax(d, -capsule(q, (0, -0.37, 0.89), (0, -0.44, 0.88), 0.018, 0.022), 0.03)
    d = smax(d, -capsule(q, (0, -0.71, 0.82), (0.08, -0.7, 0.79), 0.02), 0.08)
    # boyun
    n = capsule(q, (0, -0.6, -0.22), (0, -1.9, -0.32), 0.38, 0.37)
    n = smin(n, capsule(q, (0.42, -0.42, -0.25), (0.12, -1.6, -0.02), 0.06, 0.05), 0.12)
    n = smin(n, ellipsoid(q, (0, -1.02, 0.12), (0.06, 0.08, 0.07)), 0.1)
    return smin(d, n, 0.09)


def hair(p):
    """Gür, dalgalı, çeneyi geçen saç: yüzü iki yandan çerçeveler, kulakları örter, tutam tutam ayrılır, şapkanın içine doğru yatar."""
    x, y, z = p[..., 0], p[..., 1], p[..., 2]
    q = mirror(p)
    turn = np.arctan2(x, z + 0.12)
    flow = turn + 0.16 * np.sin(y * 4.2 + 1.3 * np.sin(turn * 2)) + 0.05 * np.sin(y * 11 + turn * 5)
    lock = np.abs(np.sin(flow * 8.5)) ** 0.7  # tutam sırtı 1, arası 0
    fine = np.sin(flow * 47 + 2 * np.sin(y * 6))
    free = 1 - step(y, 0.4, 0.62)  # şapkanın altında serbest, içinde yatık
    body = 0.04 + free * (0.15 + 0.04 * step(-y, -0.3, 0.1)) * (1 - 0.3 * step(-y, 0.3, 0.9))
    d = head_smooth(q) - body - free * 0.075 * (lock - 0.5) - (0.004 + 0.005 * free) * fine
    line = 0.52 - 0.2 * step(-y, -0.2, 0.5) + 0.04 * (lock - 0.5)  # şakaktan çeneye geri çekilir
    line = line + 1.2 * step(y, 0.2 + 0.1 * lock, 0.36 + 0.1 * lock)  # perçem: alın siperin altında çıplak kalmaz
    hem = -0.66 - 0.36 * step(-z, -0.05, 0.6) - 0.08 * lock + 0.04 * np.sin(turn * 5 + 1)
    d = smax(smax(d, (z - line) * 0.7, 0.16), hem - y, 0.12)
    # Şapkadan taşmaz: saç ya siperin altında kalır ya tepenin iç boşluğunda.
    inside = np.minimum(y - (brim_height(q[..., 0], q[..., 2]) - 0.06), crown(q, -0.09, 0.0))
    return smax(d, inside, 0.02)


def head_smooth(q):
    n = capsule(q, (0, -0.6, -0.22), (0, -1.9, -0.32), 0.38, 0.37)
    return smin(skull(q), n, 0.12)


def torso(q):
    d = capsule(q, (0.2, -1.78, -0.36), (1.22, -2.12, -0.36), 0.3, 0.33)
    d = smin(d, ellipsoid(q, (0, -3.0, -0.2), (1.32, 1.35, 0.78)), 0.3)
    d = smin(d, capsule(q, (1.36, -2.2, -0.36), (1.5, -3.6, -0.3), 0.34, 0.32), 0.12)
    return d


def sweater(p):
    q = mirror(p)
    y = q[..., 1]
    rr = np.sqrt((q[..., 0] / 1.04) ** 2 + (q[..., 2] + 0.27 + 0.1 * (-1.2 - y)) ** 2)
    fold = 0.05 * np.exp(-(((y + 1.2) / 0.13) ** 2)) + 0.03 * np.exp(-(((y + 1.47) / 0.12) ** 2))
    neck = smax(rr - 0.475 - fold, np.abs(y + 1.42) - 0.36, 0.05)
    neck = smax(neck, -(rr - 0.42), 0.02)
    return smin(neck, torso(q) - 0.01, 0.08)


def coat(p):
    q = mirror(p)
    x, y, z = q[..., 0], q[..., 1], q[..., 2]
    front = step(z, -0.35, -0.1)
    edge = 0.5 * np.clip((y + 3.35) / 1.65, 0, 1)  # V yaka açıklığı
    outer = edge + 0.5 * np.sin(np.clip((y + 3.35) / 1.75, 0, 1) * np.pi * 0.82)  # klapa dışı
    lapel = step(outer - x, -0.02, 0.03) * front
    notch = step(np.abs(y + 2.06 + (x - edge) * 0.35) - 0.022, -0.012, 0.02) + step(edge + 0.24 - x, -0.012, 0.02)
    lapel *= np.clip(notch, 0, 1)
    wrinkle = 0.014 * np.sin(x * 5 + y * 7 + 2 * np.sin(y * 3)) * step(x, 0.7, 1.3)
    pocket = 0.0
    d = torso(q) - 0.06 - 0.045 * lapel - wrinkle - pocket
    d = smax(d, -smax(x - edge, -(z + 0.12), 0.04), 0.02)
    # dik duran arka yaka
    rr = np.sqrt((x / 1.08) ** 2 + (z + 0.36) ** 2)
    top = -1.36 - 0.42 * step(z, -0.5, 0.3)
    band = smax(np.abs(rr - 0.6 - 0.28 * (top - y)) - 0.032, np.maximum(y - top, top - 0.55 - y), 0.03)
    band = smax(band, z - 0.12, 0.03)
    return smin(d, band, 0.03)


def crown(q, grow=0.0, floor=0.5):
    x, y, z = q[..., 0], q[..., 1], q[..., 2]
    t = np.clip((y - 0.5) / 1.0, 0, 1.2)
    taper = 1 - 0.17 * t
    rr = np.sqrt((x / 0.8) ** 2 + ((z + 0.1) / 0.97) ** 2)
    side = (rr - taper) * 0.84 - grow
    lid = y - (1.46 + 0.05 * np.clip(z, -1, 1)) - grow
    d = smax(side, lid, 0.2)
    d = smax(d, -ellipsoid(q, (0, 1.64, -0.08), (0.2, 0.3, 0.72)), 0.16)
    d = smax(d, -ellipsoid(q, (0.56, 1.36, 0.66), (0.2, 0.26, 0.28)), 0.2)
    return smax(d, floor - y, 0.02)


def brim_height(x, z):
    f = np.clip(z + 0.1, 0, 2)
    b = np.clip(-z - 0.1, 0, 2)
    return 0.5 + 0.15 * (x / 1.2) ** 2 * (1 - 0.35 * f) - 0.13 * (f / 1.3) ** 2 + 0.17 * (b / 1.3) ** 2


def hat(p):
    q = mirror(p)
    x, y, z = q[..., 0], q[..., 1], q[..., 2]
    rr = np.sqrt((x / 1.3) ** 2 + ((z + 0.1) / 1.46) ** 2)
    thick = 0.02 + 0.012 * step(rr, 0.955, 0.97)
    b = smax(np.abs(y - brim_height(x, z)) * 0.93 - thick, (rr - 1) * 1.3, 0.015)
    d = smin(b, smax(crown(q, 0, 0.2), brim_height(x, z) - y, 0.02), 0.05)
    return smax(d, -crown(q, -0.06, 0.0), 0.02)  # içi boş


def ribbon(p):
    q = mirror(p)
    y = q[..., 1]
    low = brim_height(q[..., 0], q[..., 2]) + 0.035
    d = smax(crown(q, 0.022, 0.2), np.abs(y - low - 0.1) - 0.1, 0.02)
    # sol yanda fiyonk
    r = p - V(-0.8, 0.0, -0.12)
    yy = r[..., 1] - (brim_height(p[..., 0], p[..., 2]) + 0.135)
    bow = np.stack([r[..., 0] * 1.0, yy, r[..., 2]], -1)
    wing = ellipsoid(np.stack([bow[..., 0], bow[..., 1], np.abs(bow[..., 2])], -1), (0, 0, 0.13), (0.045, 0.1, 0.13))
    wing = smax(wing, -(np.abs(bow[..., 2]) * 0.45 + 0.045 - np.abs(bow[..., 1])) * -1 - 0.0, 0.02)
    knot = ellipsoid(bow, (-0.01, 0, 0), (0.05, 0.065, 0.04))
    return smin(d, smin(wing, knot, 0.02), 0.01)


def mesh(sdf, low, high, cell, faces):
    axes = [np.arange(a, b + cell, cell, dtype=np.float32) for a, b in zip(low, high)]
    shape = tuple(len(a) for a in axes)
    field = np.empty(shape, np.float32)
    yy, zz = np.meshgrid(axes[1], axes[2], indexing="ij")
    for i, x in enumerate(axes[0]):
        field[i] = sdf(np.stack([np.full_like(yy, x), yy, zz], -1))
    verts, tris, _, _ = marching_cubes(field, 0, spacing=(cell,) * 3)
    verts = (verts + np.array(low)).astype(np.float32)
    # en büyük parça(lar): ayrışan kırıntılar atılır
    parts = trimesh.Trimesh(verts, tris, process=False).split(only_watertight=False)
    big = max(len(m.faces) for m in parts)
    m = trimesh.util.concatenate([m for m in parts if len(m.faces) > big * 0.08])
    verts, tris = np.asarray(m.vertices, np.float32), np.asarray(m.faces)
    if len(tris) > faces:
        verts, tris = fast_simplification.simplify(verts, tris.astype(np.int32), target_reduction=1 - faces / len(tris))
    verts = verts.astype(np.float32)
    h = cell * 0.9
    grad = np.stack([sdf(verts + V(*(h * np.eye(3)[k]))) - sdf(verts - V(*(h * np.eye(3)[k]))) for k in range(3)], -1)
    normals = grad / np.maximum(np.linalg.norm(grad, axis=1, keepdims=True), 1e-6)
    # yön: yüzler dışarı baksın
    a, b, c = (verts[tris[:, k]] for k in range(3))
    if (np.cross(b - a, c - a) * normals[tris[:, 0]]).sum() < 0:
        tris = tris[:, ::-1]
    print(f"{sdf.__name__}: {len(verts)} nokta, {len(tris)} üçgen")
    return trimesh.Trimesh(verts, tris, vertex_normals=normals, process=False)


PARTS = {
    "skin": (head, (-0.95, -1.4, -1.15), (0.95, 1.2, 1.2), 0.0125, 24000),
    "hair": (hair, (-1.1, -1.3, -1.35), (1.1, 1.2, 1.1), 0.013, 30000),
    "sweater": (sweater, (-0.95, -3.3, -0.95), (0.95, -1.0, 0.8), 0.018, 12000),
    "coat": (coat, (-1.98, -3.4, -1.15), (1.98, -1.25, 0.85), 0.017, 30000),
    "hat": (hat, (-1.4, 0.2, -1.65), (1.4, 1.65, 1.45), 0.014, 30000),
    "ribbon": (ribbon, (-1.0, 0.35, -1.2), (1.0, 1.0, 1.0), 0.013, 60000),
}

if __name__ == "__main__":
    scene = trimesh.Scene()
    for name, args in PARTS.items():
        scene.add_geometry(mesh(*args), node_name=name, geom_name=name)
    scene.export(sys.argv[1])
