"""Home hero picture (public/home-hero.webp).
Render: blender --background --factory-startup --python design/home-hero.py -- out.png [scale%] [samples]
"""
import bpy, json, math, sys
from mathutils import Vector, Matrix, Euler

args = sys.argv[sys.argv.index("--") + 1:]
OUT = args[0]
SCALE = int(args[1]) if len(args) > 1 else 100
SAMPLES = int(args[2]) if len(args) > 2 else 256

# Coarse continent outlines, [lon, lat] (from the logo concepts)
LAND = json.loads("""[[[-168,66],[-162,70],[-140,70],[-125,70],[-95,72],[-80,73],[-68,66],[-62,60],[-55,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-82,27],[-85,30],[-90,29],[-97,27],[-97,22],[-92,18],[-87,21],[-88,16],[-83,10],[-79,9],[-80,7],[-85,11],[-92,14],[-105,20],[-110,23],[-115,30],[-118,34],[-124,40],[-124,48],[-130,55],[-140,60],[-152,58],[-158,57],[-165,60]],[[-45,60],[-20,70],[-20,82],[-60,82],[-72,78],[-55,68]],[[-80,8],[-75,11],[-62,11],[-52,5],[-35,-5],[-38,-13],[-40,-22],[-48,-26],[-53,-34],[-58,-38],[-65,-42],[-68,-52],[-72,-53],[-75,-47],[-73,-37],[-71,-28],[-70,-18],[-76,-14],[-81,-5]],[[-17,21],[-10,30],[-5,36],[10,37],[20,32],[32,31],[35,28],[43,12],[51,11],[40,-2],[40,-15],[35,-24],[26,-34],[19,-34],[12,-18],[13,-5],[9,4],[-4,5],[-13,8],[-17,15]],[[-9,43],[-1,44],[-5,48],[0,51],[8,54],[10,58],[5,62],[15,69],[28,71],[40,67],[60,69],[80,73],[105,78],[140,72],[170,70],[180,66],[160,60],[142,53],[135,43],[122,40],[122,30],[110,20],[106,10],[100,13],[98,8],[100,3],[104,1],[95,16],[90,22],[80,15],[77,8],[73,20],[67,24],[57,25],[52,29],[48,30],[56,24],[59,22],[52,16],[43,13],[35,28],[35,36],[27,37],[28,41],[23,40],[23,37],[19,40],[16,38],[12,41],[8,44],[3,43],[-1,37],[-6,36],[-9,39]],[[-5,50],[1,51],[-2,56],[-3,58],[-6,57],[-5,54],[-3,53]],[[-10,52],[-6,52],[-6,55],[-10,54]],[[-24,64],[-14,64],[-14,66],[-22,66]],[[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],[[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[141,-38],[135,-35],[130,-32],[115,-34]]]""")

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
root = scene.collection


# ---------- materials (site palette) ----------
def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1]


def mat(name, color, rough=0.35, coat=0.4, emit=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(color)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Coat Roughness"].default_value = 0.12
    if emit:
        b.inputs["Emission Color"].default_value = lin(color)
        b.inputs["Emission Strength"].default_value = emit
    return m


WHITE = mat("white", "#f2f8fd", 0.4)
PALE = mat("pale", "#bfe2f8", 0.35)
SKY = mat("sky", "#6cc6f2", 0.3)
BRIGHT = mat("bright", "#1e94d6", 0.28)
DEEP = mat("deep", "#1570b5", 0.3)
NAVY = mat("navy", "#18407e", 0.35)
OCEAN = mat("ocean", "#0f93cf", 0.3, 0.5)
GLOW = mat("glow", "#c9f0ff", 0.4, 0, 1.6)
LINK = mat("link", "#3fb0ee", 0.4, 0, 0.5)
RIBBON = mat("ribbon", "#8fd6f7", 0.25, 0.6, 0.25)


# ---------- helpers ----------
def add(name, mesh, m, parent=None, matrix=None, smooth=True):
    o = bpy.data.objects.new(name, mesh)
    root.objects.link(o)
    mesh.materials.append(m)
    if smooth:
        mesh.shade_smooth()
    if matrix is not None:
        o.matrix_local = matrix
    o.parent = parent
    return o


def box(size, loc, m, parent=None, r=0.03, rot=(0, 0, 0)):
    x, y, z = (s / 2 for s in size)
    v = [(sx * x, sy * y, sz * z) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]
    f = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    me = bpy.data.meshes.new("box")
    me.from_pydata(v, [], f)
    o = add("box", me, m, parent, Matrix.LocRotScale(Vector(loc), Euler(rot), None))
    b = o.modifiers.new("b", "BEVEL")
    b.width = min(r, min(size) * 0.49)
    b.segments = 6
    n = o.modifiers.new("n", "WEIGHTED_NORMAL")
    n.keep_sharp = False
    return o


def ball(loc, r, m, parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=r, location=loc)
    o = bpy.context.object
    o.data.materials.append(m)
    o.data.shade_smooth()
    o.parent = parent
    return o


def tube(pts, r, m, parent=None, closed=False, kind="POLY", ribbon=0):
    cu = bpy.data.curves.new("tube", "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = r
    cu.bevel_resolution = 6
    cu.extrude = ribbon
    cu.use_fill_caps = True
    s = cu.splines.new(kind)
    s.points.add(len(pts) - 1)
    for p, q in zip(s.points, pts):
        p.co = (*q, 1)
    s.use_cyclic_u = closed
    s.use_smooth = True
    cu.materials.append(m)
    o = bpy.data.objects.new("tube", cu)
    root.objects.link(o)
    o.parent = parent
    return o


def group(loc, rot, scale=1.0):
    e = bpy.data.objects.new("group", None)
    root.objects.link(e)
    e.location, e.rotation_euler, e.scale = loc, [math.radians(a) for a in rot], (scale,) * 3
    return e


# ---------- globe ----------
ball((0, 0, 0), 1, OCEAN)

LON0, LAT0 = math.radians(-72), math.radians(20)  # point facing the camera


def sph(lon, lat, r=1.0):
    """lon/lat in degrees to scene space (camera looks along +Y)"""
    lo, la = math.radians(lon) - LON0, math.radians(lat)
    v = Vector((math.cos(la) * math.sin(lo), -math.cos(la) * math.cos(lo), math.sin(la)))
    return Matrix.Rotation(LAT0, 3, "X") @ v * r


def in_land(lon, lat):
    hit = False
    for poly in LAND:
        ins, j = False, len(poly) - 1
        for i in range(len(poly)):
            (xi, yi), (xj, yj) = poly[i][:2], poly[j][:2]
            if (yi > lat) != (yj > lat) and lon < (xj - xi) * (lat - yi) / (yj - yi) + xi:
                ins = not ins
            j = i
        hit |= ins
    return hit


# land = raised dots on an even (Fibonacci) grid
verts, faces = [], []
N, DOT, SEG = 14000, 0.0112, 14
for k in range(N):
    lat = math.degrees(math.asin(1 - 2 * (k + 0.5) / N))
    lon = (k * 137.50776405 + 180) % 360 - 180
    if not in_land(lon, lat):
        continue
    n = sph(lon, lat)
    if n.y > 0.35:
        continue
    t = n.orthogonal().normalized()
    b = n.cross(t)
    base = len(verts)
    for rr, h in ((1, 0.0), (1, 0.006), (0.8, 0.011)):
        for s in range(SEG):
            a = 2 * math.pi * s / SEG
            verts.append(n * (1 + h) + (t * math.cos(a) + b * math.sin(a)) * DOT * rr)
    for ring in (0, 1):
        for s in range(SEG):
            s2 = (s + 1) % SEG
            o = base + ring * SEG
            faces.append((o + s, o + s2, o + SEG + s2, o + SEG + s))
    faces.append(tuple(base + 2 * SEG + s for s in range(SEG)))
me = bpy.data.meshes.new("land")
me.from_pydata(verts, [], faces)
add("land", me, WHITE)


# call routes between cities
def route(a, b, lift):
    p, q = sph(*a), sph(*b)
    w = p.angle(q)
    pts = []
    for i in range(49):
        t = i / 48
        v = (p * math.sin((1 - t) * w) + q * math.sin(t * w)) / math.sin(w)
        pts.append(v * (1.012 + lift * math.sin(math.pi * t)))
    tube(pts, 0.0052, GLOW)
    for e in (p, q):
        ball(e * 1.012, 0.022, GLOW)


SAC, NYC, LON, BOG, SAO, LAG = (-121, 38.6), (-74, 40.7), (0, 51.5), (-74, 4.7), (-46.6, -23.5), (3.4, 6.5)
for a, b, l in ((SAC, NYC, .1), (SAC, BOG, .16), (NYC, LON, .14), (NYC, SAO, .16), (BOG, LAG, .18)):
    route(a, b, l)


# ---------- orbit ribbons ----------
def orbit(radius, rot, width, m, beads):
    g = group((0, 0, 0), rot)
    ring = [(radius * math.cos(2 * math.pi * i / 160), radius * math.sin(2 * math.pi * i / 160), 0) for i in range(160)]
    tube(ring, 0.008, m, g, closed=True, ribbon=width)
    for d in beads:
        a = math.radians(d)
        ball((radius * math.cos(a), radius * math.sin(a), 0), 0.045, WHITE, g)


orbit(1.2, (20, 24, 0), 0.028, RIBBON, (250, 20))
orbit(1.3, (14, -30, 0), 0.016, BRIGHT, (300, 170))


# ---------- objects ----------
def tower(g):
    box((.62, .62, .1), (0, 0, -.5), DEEP, g, .05)
    lv = [(.2, -.45), (.145, -.14), (.095, .14), (.05, .4)]
    cs = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
    for cx, cy in cs:
        tube([(cx * w, cy * w, z) for w, z in lv], .022, WHITE, g)
    for i, (w, z) in enumerate(lv):
        for j in range(4):
            a, b = cs[j], cs[(j + 1) % 4]
            if i:
                tube([(a[0] * w, a[1] * w, z), (b[0] * w, b[1] * w, z)], .014, SKY, g)
                pw, pz = lv[i - 1]
                tube([(a[0] * pw, a[1] * pw, pz), (b[0] * w, b[1] * w, z)], .012, SKY, g)
    tube([(0, 0, .38), (0, 0, .58)], .022, WHITE, g)
    ball((0, 0, .62), .06, BRIGHT, g)
    for s in (-1, 1):
        for r in (.17, .28, .39):
            pts = [(s * r * math.cos(math.radians(a)), 0, .62 + r * math.sin(math.radians(a))) for a in range(-38, 39, 4)]
            tube(pts, .019, BRIGHT if r < .3 else SKY, g)


def server(g):
    for i, z in enumerate((-.27, 0, .27)):
        box((.86, .6, .235), (0, 0, z), WHITE, g, .05)
        box((.76, .04, .15), (0, -.295, z), DEEP, g, .03)
        for k in range(4):
            box((.035, .03, .085), (-.29 + k * .075, -.32, z), SKY, g, .012)
        for k, m in enumerate((GLOW, SKY, GLOW)):
            ball((.16 + k * .075, -.318, z), .02, m, g)


def phone(g):
    b = group((0, 0, 0), (0, 0, 0))
    b.parent = g
    box((.92, .74, .11), (0, 0, 0), WHITE, b, .05)
    box((.5, .24, .03), (.15, .19, .06), NAVY, b, .025)
    box((.44, .18, .02), (.15, .19, .07), SKY, b, .015)
    for r in range(4):
        for c in range(3):
            box((.115, .07, .045), (0 + c * .15, .005 - r * .095, .065), BRIGHT if r < 3 else PALE, b, .02)
    # handset
    tube([(-.31, y, .17 + .035 * math.cos(y * 4)) for y in [-.28 + i * .02 for i in range(29)]], .062, DEEP, b)
    for y in (-.28, .28):
        box((.2, .2, .13), (-.31, y, .12), DEEP, b, .06)


def building(g):
    box((1.0, .62, .07), (0, 0, -.5), SKY, g, .03)
    box((.5, .46, .95), (-.16, 0, .0), WHITE, g, .035)
    box((.36, .42, .55), (.26, -.01, -.2), PALE, g, .035)
    box((.54, .5, .05), (-.16, 0, .49), DEEP, g, .02)
    box((.4, .46, .045), (.26, -.01, .09), DEEP, g, .02)
    for r in range(4):
        for c in range(3):
            box((.095, .03, .12), (-.3 + c * .14, -.232, .33 - r * .18), BRIGHT, g, .012)
    for r in range(2):
        for c in range(2):
            box((.095, .03, .11), (.19 + c * .14, -.222, -.04 - r * .17), DEEP, g, .012)
    box((.13, .03, .13), (-.16, -.232, -.41), NAVY, g, .012)


# build, (position), (tilt, roll, turn), scale, where the link leaves the globe
for build, loc, rot, sc in (
    (tower, (-1.0, -.35, 1.17), (14, -6, 28), .74),
    (server, (1.06, -.4, 1.12), (20, 5, -28), .74),
    (phone, (1.0, -.75, -1.1), (52, 0, -20), .78),
    (building, (-1.02, -.5, -1.1), (16, 5, 28), .74),
):
    build(group(loc, rot, sc))
    v = Vector(loc)
    start = Vector((v.x, -.95, v.z)).normalized() * 1.01
    end = Vector((v.x * .97, .05, v.z * .97))  # tucked behind the object
    mid = (start + end) / 2 + Vector((0, -.1, 0))
    pts = [start.lerp(mid, t).lerp(mid.lerp(end, t), t) for t in [i / 24 for i in range(25)]]
    tube(pts, .011, LINK)
    ball(start, .034, GLOW)

# ---------- camera, light, render ----------
cam = bpy.data.cameras.new("cam")
cam.lens = 85
co = bpy.data.objects.new("cam", cam)
root.objects.link(co)
co.location = (0, -9.9, 0)
co.rotation_euler = (math.radians(90), 0, 0)
scene.camera = co


def area(loc, size, power, color="#ffffff"):
    l = bpy.data.lights.new("area", "AREA")
    l.shape = "DISK"
    l.size, l.energy, l.color = size, power, lin(color)[:3]
    o = bpy.data.objects.new("area", l)
    root.objects.link(o)
    o.location = loc
    o.rotation_euler = (-Vector(loc)).to_track_quat("-Z", "Y").to_euler()


area((3.5, -5, 5.5), 3.5, 430)
area((-6, -4, 2), 5, 170, "#d8effc")
area((-2, 4, 4), 3, 300, "#6cc6f2")
area((0, -3, -5), 4, 70, "#d8effc")

w = bpy.data.worlds.new("w")
scene.world = w
w.use_nodes = True
bg = w.node_tree.nodes["Background"]
bg.inputs[0].default_value = lin("#d8effc")
bg.inputs[1].default_value = 0.55

r = scene.render
r.engine = "CYCLES"
r.resolution_x, r.resolution_y, r.resolution_percentage = 1200, 1380, SCALE
r.film_transparent = True
r.image_settings.file_format = "PNG"
r.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Standard"
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
prefs = bpy.context.preferences.addons["cycles"].preferences
for kind in ("OPTIX", "CUDA"):
    try:
        prefs.compute_device_type = kind
        prefs.refresh_devices()
        if any(d.type == kind for d in prefs.devices):
            for d in prefs.devices:
                d.use = d.type == kind
            scene.cycles.device = "GPU"
            break
    except TypeError:
        pass
r.filepath = OUT
bpy.ops.render.render(write_still=True)
