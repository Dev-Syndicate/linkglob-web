"""Home hero picture (public/home-hero-city.webp): a pale dotted globe with orbit rings behind a detailed blue city
(tiered, glass, round and crowned towers with rooftop gear), a street with cars and lamps, trees, clouds and wifi signals.
Render: blender --background --factory-startup --python design/home-hero-city.py -- out.png [scale%] [samples]
"""
import bpy, math, os, random, sys
from mathutils import Vector

# Reuse home-hero's setup, palette, helpers and dotted globe (turned to face Europe and Asia), without its call routes.
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "home-hero.py"), encoding="utf-8").read()
_src = _src.replace("LON0, LAT0 = math.radians(-72), math.radians(20)", "LON0, LAT0 = math.radians(78), math.radians(24)")
exec(_src.split("# call routes between cities")[0])

random.seed(7)
GLASS = mat("glass", "#eef8fe", 0.2, 0.8)
LAND = mat("landblue", "#1570b5", 0.35, 0.2)
for o in bpy.data.objects:  # pale globe, blue dotted land (as in the reference)
    if o.type == "MESH" and o.data.materials and o.data.materials[0] == OCEAN:
        o.data.materials[0] = GLASS
    if o.name == "land":
        o.data.materials[0] = LAND
GROUND_Z = -.78


def arc(center, r, a0, a1, rad, m, parent=None):
    cx, cy, cz = center
    pts = [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / 40)), cy, cz + r * math.sin(math.radians(a0 + (a1 - a0) * i / 40))) for i in range(41)]
    return tube(pts, rad, m, parent)


def cyl(loc, r, depth, m, parent=None, rot=(0, 0, 0), bevel=.02, verts=96):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot)
    o = bpy.context.object
    o.data.materials.append(m)
    o.data.shade_smooth()
    o.parent = parent
    b = o.modifiers.new("b", "BEVEL")
    b.width, b.segments = bevel, 4
    return o


# ---------- orbit rings with beads ----------
def orbit(rx, rz, tilt, m, beads, y=0.0):
    g = group((0, y, 0), (0, tilt, 0))
    pts = [(rx * math.cos(2 * math.pi * i / 200), rz * .35 * math.sin(2 * math.pi * i / 200), rz * math.sin(2 * math.pi * i / 200)) for i in range(200)]
    tube(pts, .012, m, g, closed=True)
    for d in beads:
        a = math.radians(d)
        ball((rx * math.cos(a), rz * .35 * math.sin(a), rz * math.sin(a)), .055, BRIGHT, g)


orbit(1.75, .62, -14, SKY, (20, 38, 150, 205, 300))
orbit(1.55, .78, 22, BRIGHT, (60, 175, 250, 330))

# ---------- reflective ground ----------
gr = cyl((0, -1.45, GROUND_Z - .02), 1, .02, mat("floor", "#d8effc", 0.08, 1.0), bevel=.005, verts=160)
gr.scale = (2.55, .9, 1)
cyl((0, -1.45, GROUND_Z - .035), 1, .01, SKY, bevel=.004, verts=160).scale = (2.6, .95, 1)


# ---------- globe grid lines (front half) ----------
for lon in range(-180, 180, 30):
    pts = [sph(lon, la, 1.004) for la in range(-80, 81, 4)]
    if max(-p.y for p in pts) > .2:
        tube(pts, .0035, SKY)
for lat in (-60, -30, 0, 30, 60):
    tube([sph(lo, lat, 1.004) for lo in range(-180, 181, 4)], .0035, SKY)

# ---------- materials for the city ----------
GLASS_D = mat("glass_d", "#1570b5", 0.06, 1.0)
GLASS_L = mat("glass_l", "#6cc6f2", 0.06, 1.0)
STONE = mat("stone", "#eef8fe", 0.45, 0.2)
ROAD = mat("road", "#18407e", 0.5, 0.1)
LIT = mat("lit", "#e6f5fe", 0.4, 0, 1.2)
TREE = mat("tree", "#1e94d6", 0.45, 0.2)
TREE_L = mat("tree_l", "#6cc6f2", 0.45, 0.2)


def win_mat(base):
    return LIT if random.random() < .14 else base


def grid(g, w, d, z0, z1, cols, rows, m, side=0):
    """windows on the front face, plus the side face turned toward the camera (side = +1 or -1)"""
    fh = (z1 - z0) / rows
    for r_ in range(rows):
        z = z0 + fh * (r_ + .5)
        for c in range(cols):
            box((w / cols * .62, .008, fh * .55), (-w / 2 + w / cols * (c + .5), -d / 2 - .003, z), win_mat(m), g, .003)
        if side:
            sc = max(1, round(d / .07))
            for c in range(sc):
                box((.008, d / sc * .6, fh * .55), (side * (w / 2 + .003), -d / 2 + d / sc * (c + .5), z), win_mat(m), g, .003)


def roof(g, w, d, z, body):
    pick = random.random()
    if pick < .3:   # water tank on legs
        for sx in (-1, 1):
            for sy in (-1, 1):
                tube([(sx * .025, sy * .025, z), (sx * .025, sy * .025, z + .05)], .004, NAVY, g)
        cyl((0, 0, z + .085), .045, .07, STONE, g, bevel=.006, verts=32)
        bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=.048, depth=.035, location=(0, 0, z + .137))
        o = bpy.context.object; o.data.materials.append(body); o.data.shade_smooth(); o.parent = g
    elif pick < .6:  # AC units with fan grills
        for k in range(random.randint(2, 3)):
            x = -w * .3 + k * w * .28
            box((.07, .06, .04), (x, d * .1, z + .02), STONE, g, .006)
            cyl((x, d * .1, z + .042), .02, .004, NAVY, g, bevel=.001, verts=24)
    elif pick < .8:  # antenna mast with a dish
        tube([(w * .2, 0, z), (w * .2, 0, z + .22)], .006, WHITE, g)
        for k in range(3):
            tube([(w * .2 - .03, 0, z + .08 + k * .05), (w * .2 + .03, 0, z + .08 + k * .05)], .003, WHITE, g)
        ball((w * .2, 0, z + .225), .012, LIT, g)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=8, radius=.04, location=(-w * .2, 0, z + .05), rotation=(math.radians(-60), 0, 0))
        o = bpy.context.object; o.scale = (1, 1, .35); o.data.materials.append(WHITE); o.data.shade_smooth(); o.parent = g
    else:            # helipad
        cyl((0, 0, z + .008), min(w, d) * .4, .012, NAVY, g, bevel=.003, verts=48)
        cyl((0, 0, z + .012), min(w, d) * .3, .008, PALE, g, bevel=.002, verts=48)


def podium(g, w, d, body):
    box((w * 1.1, d * 1.1, .07), (0, 0, .035), STONE, g, .01)
    box((w * .3, .01, .05), (0, -d * .55 - .004, .025), GLASS_D, g, .004)      # entrance
    box((w * .42, .05, .008), (0, -d * .55 - .02, .062), body, g, .003)       # canopy


def tiered(g, w, d, h, body, win, side):
    podium(g, w, d, body)
    z, parts = .07, ((1, .5), (.78, .3), (.56, .2))
    for s, f in parts:
        th = (h - .07) * f
        box((w * s, d * s, th), (0, 0, z + th / 2), body, g, .01)
        grid(g, w * s, d * s, z + .03, z + th - .02, max(2, round(w * s / .06)), max(2, round(th / .075)), win, side)
        box((w * s + .02, d * s + .02, .018), (0, 0, z + th), STONE, g, .005)  # cornice
        z += th
    tube([(0, 0, z), (0, 0, z + .28)], .007, WHITE, g)
    ball((0, 0, z + .285), .014, LIT, g)


def curtain(g, w, d, h, body, win, side):
    podium(g, w, d, body)
    box((w, d, h - .07), (0, 0, .07 + (h - .07) / 2), body, g, .012)
    glass = GLASS_D if body != GLASS_D else GLASS_L
    box((w * .92, .01, h - .14), (0, -d / 2 - .004, .07 + (h - .07) / 2), glass, g, .004)
    n = max(3, round(w / .04))
    for c in range(n + 1):  # vertical mullions
        box((.007, .012, h - .14), (-w * .46 + w * .92 * c / n, -d / 2 - .008, .07 + (h - .07) / 2), WHITE, g, .002)
    for k in range(max(4, round((h - .14) / .06))):  # floor lines
        box((w * .92, .012, .006), (0, -d / 2 - .008, .1 + k * .06), PALE, g, .002)
    roof(g, w, d, h, body)


def round_tower(g, w, d, h, body, win, side):
    r = w / 2
    cyl((0, 0, .04), r * 1.15, .08, STONE, g, bevel=.008, verts=64)
    cyl((0, 0, .08 + (h - .08) / 2), r, h - .08, GLASS_L if body == BRIGHT else GLASS_D, g, bevel=.01, verts=64)
    for k in range(max(4, round(h / .065))):  # floor slabs
        cyl((0, 0, .12 + k * .065), r * 1.04, .01, STONE, g, bevel=.002, verts=64)
    cyl((0, 0, h + .02), r * .8, .04, body, g, bevel=.008, verts=64)
    bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=r * .7, depth=.1, location=(0, 0, h + .09))
    o = bpy.context.object; o.data.materials.append(body); o.data.shade_smooth(); o.parent = g
    tube([(0, 0, h + .13), (0, 0, h + .3)], .005, WHITE, g)
    ball((0, 0, h + .305), .012, LIT, g)


def classic(g, w, d, h, body, win, side):
    podium(g, w, d, body)
    box((w, d, h - .07), (0, 0, .07 + (h - .07) / 2), body, g, .012)
    grid(g, w, d, .1, h - .05, max(2, round(w / .055)), max(3, round(h / .07)), win, side)
    for zz in (h * .35, h * .7):  # banding
        box((w + .012, d + .012, .012), (0, 0, zz), STONE, g, .004)
    box((w + .02, d + .02, .025), (0, 0, h), STONE, g, .006)
    roof(g, w, d, h + .012, body)


def crown(g, w, d, h, body, win, side):
    podium(g, w, d, body)
    box((w, d, h - .07), (0, 0, .07 + (h - .07) / 2), body, g, .012)
    for c in range(max(2, round(w / .05))):  # vertical fins with lit slots
        x = -w / 2 + w / max(2, round(w / .05)) * (c + .5)
        box((.014, .014, h - .16), (x, -d / 2 - .006, .07 + (h - .09) / 2), STONE, g, .004)
    grid(g, w, d, .12, h - .06, max(2, round(w / .05)) * 2, max(3, round(h / .09)), win, side)
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=w * .6, depth=.13, location=(0, 0, h + .065), rotation=(0, 0, math.pi / 4))
    o = bpy.context.object; o.scale = (1, d / w, 1); o.data.materials.append(GLASS_L); o.parent = g
    tube([(0, 0, h + .12), (0, 0, h + .3)], .005, WHITE, g)
    ball((0, 0, h + .305), .012, LIT, g)


STYLES = (tiered, curtain, round_tower, classic, crown)
PAL = [(BRIGHT, PALE), (DEEP, SKY), (SKY, WHITE), (BRIGHT, WHITE), (DEEP, PALE), (WHITE, SKY)]
rows = ((-1.1, (.55, 1.0), [(PALE, WHITE), (SKY, WHITE), (WHITE, SKY)]), (-1.42, (.32, .75), PAL), (-1.74, (.16, .38), PAL))
for y, (h0, h1), pal in rows:
    x = -1.78
    while x < 1.72:
        w = random.uniform(.17, .3)
        body, win = random.choice(pal)
        h = random.uniform(h0, h1 if abs(x) < 1.1 else h1 * .75)
        g = group((x + w / 2, y + random.uniform(-.04, .04), GROUND_Z), (0, 0, 0))
        random.choice(STYLES)(g, w, random.uniform(.17, .25), h, body, win, 1 if x < 0 else -1)
        x += w + random.uniform(.01, .05)

# ---------- street: road, lane marks, lamps, cars ----------
box((3.7, .2, .012), (0, -2.02, GROUND_Z + .006), ROAD, r=.004)
for k in range(24):
    box((.08, .012, .004), (-1.75 + k * .152, -2.02, GROUND_Z + .014), WHITE, r=.001)
box((3.7, .05, .02), (0, -1.9, GROUND_Z + .01), STONE, r=.006)  # kerb
for k in range(10):
    x = -1.7 + k * .378
    tube([(x, -1.9, GROUND_Z), (x, -1.9, GROUND_Z + .17), (x + .03, -1.92, GROUND_Z + .19)], .004, WHITE)
    ball((x + .035, -1.925, GROUND_Z + .185), .011, LIT)
for x, m, dirn in ((-1.4, WHITE, 1), (-.65, BRIGHT, -1), (.15, SKY, 1), (.9, WHITE, -1), (1.45, DEEP, 1)):
    g = group((x, -2.02 + dirn * .045, GROUND_Z + .012), (0, 0, 0 if dirn > 0 else 180))
    box((.17, .075, .04), (0, 0, .035), m, g, .015)
    box((.09, .065, .035), (-.01, 0, .07), GLASS_D, g, .012)
    for wx in (-.055, .055):
        for wy in (-.04, .04):
            cyl((wx, wy, .016), .016, .012, NAVY, g, (math.pi / 2, 0, 0), .003, 24)
    ball((.086, -.025, .038), .008, LIT, g)
    ball((.086, .025, .038), .008, LIT, g)

# ---------- trees, bushes, clouds, wifi ----------
def round_tree(x, y, s):
    tube([(x, y, GROUND_Z), (x, y, GROUND_Z + .2 * s)], .014 * s, DEEP)
    for dx, dy, dz, r in ((0, 0, .3, .15), (-.09, .02, .22, .1), (.09, -.02, .23, .1), (0, -.06, .2, .09), (.04, .04, .38, .09)):
        ball((x + dx * s, y + dy * s, GROUND_Z + dz * s), r * s, TREE if dz > .25 else TREE_L)


def pine(x, y, s):
    tube([(x, y, GROUND_Z), (x, y, GROUND_Z + .08 * s)], .012 * s, DEEP)
    for k, (r, z) in enumerate(((.1, .1), (.08, .18), (.055, .25))):
        bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=r * s, depth=.14 * s, location=(x, y, GROUND_Z + z * s))
        o = bpy.context.object; o.data.materials.append(TREE if k % 2 else TREE_L); o.data.shade_smooth()


for x, y, s in ((-2.05, -1.55, 1), (2.05, -1.55, 1), (-1.78, -1.85, .7), (1.85, -1.85, .75)):
    round_tree(x, y, s)
for x, y, s in ((-1.95, -1.3, .9), (1.97, -1.25, .85), (-1.6, -1.95, .6), (1.6, -1.95, .6)):
    pine(x, y, s)
for k in range(26):  # hedge along the kerb
    ball((-1.8 + k * .144, -1.86, GROUND_Z + .03), .035, TREE_L if k % 2 else TREE)

for cx, cz in ((-2.0, -.4), (2.0, -.35)):
    for dx, dz, r in ((0, 0, .32), (-.3, -.08, .22), (.3, -.06, .24), (.12, .15, .2), (-.15, .12, .18)):
        ball((cx + dx, -1.0, GROUND_Z + .65 + cz + dz), r, WHITE)


def wifi(loc, sc):
    g = group(loc, (0, 0, 0), sc)
    for r in (.16, .3, .44):
        arc((0, 0, 0), r, 45, 135, .045, BRIGHT, g)
    ball((0, 0, .02), .07, BRIGHT, g)


wifi((-1.85, -1.8, .05), .62)
wifi((-1.25, -1.4, .95), .62)
wifi((1.85, -1.8, .65), .66)

# ---------- camera, light, render ----------
cam = bpy.data.cameras.new("cam")
cam.lens = 85
co = bpy.data.objects.new("cam", cam)
root.objects.link(co)
co.location = (0, -13.6, 2.1)
co.rotation_euler = (Vector((0, 0, .12)) - co.location).to_track_quat("-Z", "Y").to_euler()
scene.camera = co


def area(loc, size, power, color="#ffffff"):
    l = bpy.data.lights.new("area", "AREA")
    l.shape = "DISK"
    l.size, l.energy, l.color = size, power, lin(color)[:3]
    o = bpy.data.objects.new("area", l)
    root.objects.link(o)
    o.location = loc
    o.rotation_euler = (-Vector(loc)).to_track_quat("-Z", "Y").to_euler()


area((3.5, -5, 5.5), 3.5, 460)
area((-6, -4, 2), 5, 190, "#d8effc")
area((-2, 4, 4), 3, 320, "#6cc6f2")
area((0, -3, -5), 4, 70, "#d8effc")

w = bpy.data.worlds.new("w")
scene.world = w
w.use_nodes = True
bg = w.node_tree.nodes["Background"]
bg.inputs[0].default_value = lin("#d8effc")
bg.inputs[1].default_value = 0.6

r = scene.render
r.engine = "CYCLES"
r.resolution_x, r.resolution_y, r.resolution_percentage = 2800, 1800, SCALE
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
