"""Contact hero picture (public/contact-hero.webp): a smartphone taking a call on a round stage,
with a headset, an open envelope and chat bubbles around it.
Render: blender --background --factory-startup --python design/contact-hero.py -- out.png [scale%] [samples]
"""
import bpy, math, os, sys
from mathutils import Vector

# Reuse home-hero's setup, palette and mesh helpers (everything before its globe).
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "home-hero.py"), encoding="utf-8").read()
exec(_src.split("# ---------- globe")[0])

FLOOR = -1.16


def cyl(loc, r, depth, m, parent=None, rot=(0, 0, 0), bevel=0.03, verts=96):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot)
    o = bpy.context.object
    o.data.materials.append(m)
    o.data.shade_smooth()
    o.parent = parent
    b = o.modifiers.new("b", "BEVEL")
    b.width, b.segments = bevel, 6
    o.modifiers.new("n", "WEIGHTED_NORMAL").keep_sharp = False
    return o


def arc(center, r, a0, a1, rad, m, parent, plane="XZ"):
    cx, cy, cz = center
    pts = []
    for i in range(41):
        a = math.radians(a0 + (a1 - a0) * i / 40)
        pts.append((cx + r * math.cos(a), cy, cz + r * math.sin(a)) if plane == "XZ" else (cx + r * math.cos(a), cy + r * math.sin(a), cz))
    return tube(pts, rad, m, parent)


FACE = (math.pi / 2, 0, 0)  # cylinder axis along Y: a disc facing the camera

# ---------- round stage ----------
cyl((0, 0, FLOOR - .1), 1.75, .2, WHITE, bevel=.08, verts=160)
cyl((0, 0, FLOOR - .23), 1.82, .08, BRIGHT, bevel=.03, verts=160)
cyl((0, 0, FLOOR + .002), 1.45, .01, PALE, bevel=.004, verts=160)
tube([(1.6 * math.cos(a), 1.6 * math.sin(a), FLOOR + .003) for a in [2 * math.pi * i / 200 for i in range(200)]], .008, SKY, closed=True)
for i in range(72):  # LED dots around the blue rim
    a = 2 * math.pi * i / 72
    ball((1.83 * math.cos(a), 1.83 * math.sin(a), FLOOR - .23), .018, GLOW if i % 3 else WHITE)

# ---------- smartphone taking a call ----------
ph = group((.05, .05, FLOOR + 1.0), (0, 0, -16))
box((1.0, .11, 2.0), (0, 0, 0), WHITE, ph, .15)
box((.88, .02, 1.86), (0, -.056, 0), NAVY, ph, .11)
box((.22, .01, .045), (0, -.068, .86), DEEP, ph, .02)  # speaker slot
cyl((0, -.07, .45), .2, .02, SKY, ph, FACE, .008)      # caller avatar
ball((0, -.085, .5), .07, WHITE, ph)
box((.18, .01, .09), (0, -.08, .36), WHITE, ph, .04)
box((.52, .01, .07), (0, -.07, .12), WHITE, ph, .03)   # caller name
box((.34, .01, .05), (0, -.07, .01), SKY, ph, .025)
for x, m in ((-.22, DEEP), (.22, SKY)):             # decline / answer
    cyl((x, -.075, -.58), .14, .03, m, ph, FACE, .012)
    box((.13, .01, .04), (x, -.095, -.58), WHITE, ph, .02, (0, math.radians(-25 if x < 0 else 25), 0))
for k, r in enumerate((.2, .32, .44)):                  # ringing waves
    arc((.5, -.06, .62), r, -42, 42, .022, BRIGHT if k < 2 else SKY, ph)
    arc((-.5, -.06, .62), r, 138, 222, .022, BRIGHT if k < 2 else SKY, ph)
ball((.2, -.066, .86), .028, DEEP, ph)                   # front camera
ball((.2, -.08, .86), .013, SKY, ph)
for k, w in enumerate((.1, .05)):                        # status bar: clock, signal bars, battery
    box((w, .01, .028), (-.36 + k * .09, -.07, .78), WHITE, ph, .012)
for k in range(4):
    box((.025, .01, .018 + k * .012), (.18 + k * .035, -.07, .77 + k * .006), WHITE, ph, .008)
box((.07, .01, .032), (.36, -.07, .78), SKY, ph, .012)
box((.2, .01, .045), (0, -.07, -.1), GLOW, ph, .02)      # call timer
for k, x in enumerate((-.26, 0, .26)):                   # mute / keypad / speaker
    cyl((x, -.07, -.3), .085, .02, DEEP, ph, FACE, .008)
    if k == 1:
        for gx in (-.03, 0, .03):
            for gz in (-.03, 0, .03):
                ball((x + gx, -.085, -.3 + gz), .009, WHITE, ph)
    else:
        ball((x, -.085, -.3), .03, WHITE, ph)
box((.3, .01, .025), (0, -.07, -.84), PALE, ph, .012)    # home indicator
for z, h in ((.45, .22), (.15, .14)):                    # side buttons
    box((.04, .06, h), (.51, 0, z), PALE, ph, .02)
box((.04, .06, .12), (-.51, 0, .5), PALE, ph, .02)

# ---------- headset resting on the stage ----------
hs = group((-1.22, .25, 0), (0, 0, 34), .95)
CUP_Z = FLOOR / .95 + .28
arc((0, 0, CUP_Z + .32), .6, 0, 180, .055, WHITE, hs)
arc((0, 0, CUP_Z + .32), .57, 8, 172, .04, DEEP, hs)
for s in (-1, 1):
    tube([(s * .6, 0, CUP_Z + .32), (s * .6, 0, CUP_Z + .12)], .055, WHITE, hs)
    cyl((s * .62, 0, CUP_Z), .28, .2, WHITE, hs, (0, math.pi / 2, 0), .05)
    cyl((s * .5, 0, CUP_Z), .25, .09, NAVY, hs, (0, math.pi / 2, 0), .04)
    cyl((s * .74, 0, CUP_Z), .19, .03, BRIGHT, hs, (0, math.pi / 2, 0), .012)
a, c, b = Vector((-.62, -.15, CUP_Z - .1)), Vector((-.6, -.75, CUP_Z - .2)), Vector((-.15, -.72, CUP_Z + .05))
tube([a.lerp(c, t).lerp(c.lerp(b, t), t) for t in [i / 24 for i in range(25)]], .025, NAVY, hs)
ball(tuple(b), .075, DEEP, hs)
for s in (-1, 1):                                        # band sliders
    for dz in (.0, .06, .12):
        tube([(s * .6, -.06, CUP_Z + .14 + dz), (s * .6, .06, CUP_Z + .14 + dz)], .012, SKY, hs)

# coiled cable from the headset across the stage to the phone
p0, p1, p2 = Vector((-1.55, -.22, FLOOR + .04)), Vector((-1.0, -1.15, FLOOR + .04)), Vector((-.36, -.2, FLOOR + .04))
coil = []
for i in range(721):
    t = i / 720
    q = p0.lerp(p1, t).lerp(p1.lerp(p2, t), t)
    d = (p1 - p0).lerp(p2 - p1, t).normalized()
    side = d.cross(Vector((0, 0, 1))).normalized()
    a = t * 2 * math.pi * 34
    coil.append(q + side * .03 * math.cos(a) + Vector((0, 0, .03 * math.sin(a))))
tube(coil, .009, NAVY, kind="POLY")

# ---------- open envelope with a letter ----------
env = group((1.25, -.45, FLOOR + .36), (0, 0, -26), .82)
box((.98, .14, .66), (0, 0, 0), BRIGHT, env, .06)
box((.82, .03, .62), (0, .01, .34), WHITE, env, .03)    # letter sliding out
for z, w in ((.56, .6), (.46, .6), (.36, .42)):
    box((w, .01, .035), (-(0.6 - w) / 2, -.01, z), PALE, env, .015)
for s in (-1, 1):                                        # front fold lines
    tube([(s * .45, -.08, -.29), (s * .1, -.08, .0)], .022, SKY, env)
tube([(-.45, -.08, .3), (0, -.08, -.02), (.45, -.08, .3)], .026, WHITE, env)
cyl((0, -.09, -.02), .07, .03, DEEP, env, FACE, .01)     # wax seal
box((.16, .02, .2), (.32, -.01, .52), SKY, env, .02)     # stamp on the letter
box((.11, .02, .15), (.32, -.02, .52), WHITE, env, .015)

# ---------- chat bubbles ----------
c1 = group((1.35, -.35, 1.0), (6, 0, -14), .78)
box((.95, .2, .62), (0, 0, 0), WHITE, c1, .18)
box((.2, .18, .2), (.26, .01, -.3), WHITE, c1, .05, (0, math.radians(-40), 0))
for k in (-1, 0, 1):
    ball((k * .2, -.11, 0), .062, BRIGHT, c1)
ball((.44, -.04, .28), .11, DEEP, c1)                    # unread badge
ball((.44, -.14, .28), .035, WHITE, c1)

c2 = group((-1.3, -.3, 1.05), (6, 0, 14), .72)
box((.95, .2, .6), (0, 0, 0), BRIGHT, c2, .18)
box((.2, .18, .2), (-.26, .01, -.29), BRIGHT, c2, .05, (0, math.radians(40), 0))
for z, w in ((.1, .56), (-.08, .36)):
    box((w, .02, .06), (-(0.56 - w) / 2, -.1, z), WHITE, c2, .03)

# ---------- potted plant at the back ----------
pl = group((.95, .85, FLOOR), (0, 0, 0), .9)
cyl((0, 0, .2), .2, .4, WHITE, pl, bevel=.04)
cyl((0, 0, .41), .21, .04, SKY, pl, bevel=.015)
for k in range(9):
    a = 2 * math.pi * k / 9
    tilt = .35 + .25 * (k % 3) / 2
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=1,
                                         location=(.12 * math.cos(a), .12 * math.sin(a), .62 + .08 * (k % 3)),
                                         rotation=(tilt * math.cos(a + math.pi / 2) * -1, tilt * math.sin(a + math.pi / 2), 0))
    o = bpy.context.object
    o.scale = (.11, .045, .24)
    o.rotation_euler = (math.sin(a) * -tilt, math.cos(a) * tilt, a)
    o.data.materials.append(BRIGHT if k % 2 else SKY)
    o.data.shade_smooth()
    o.parent = pl

# ---------- paper plane with a dotted trail ----------
pp = group((.15, -.6, 1.55), (10, -12, 18), .55)
me = bpy.data.meshes.new("plane")
me.from_pydata([(.5, 0, 0), (-.5, -.42, .08), (-.36, 0, -.04), (-.5, .42, .08), (-.42, 0, -.22)], [],
               [(0, 1, 2), (0, 2, 3), (0, 4, 2)])
add("plane", me, WHITE, pp, smooth=False).modifiers.new("s", "SOLIDIFY").thickness = .02
for k in range(9):
    t = k / 8
    ball((-.42 - .45 * t - .15, 0, -.08 - .32 * math.sin(t * 2.4)), .022, SKY, pp)

# ---------- sparkles ----------
for loc, r, m in (((-.6, -.6, 1.55), .05, GLOW), ((.75, -.5, 1.55), .035, SKY), ((-1.85, -.3, .2), .04, SKY),
                  ((1.9, -.3, .15), .05, GLOW)):
    ball(loc, r, m)

# ---------- camera, light, render ----------
cam = bpy.data.cameras.new("cam")
cam.lens = 85
co = bpy.data.objects.new("cam", cam)
root.objects.link(co)
co.location = (0, -10.9, 2.9)
co.rotation_euler = (Vector((0, 0, -.12)) - co.location).to_track_quat("-Z", "Y").to_euler()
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
r.resolution_x, r.resolution_y, r.resolution_percentage = 2048, 2048, SCALE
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
