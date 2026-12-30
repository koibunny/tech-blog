"""Build the fitted exterior of the lake house. Coordinates are Three.js metres, Y up.
blender -b --factory-startup -P tools/villa.py -- public/models/villa.glb [house.blend]
"""
import bpy
import math
import random
import sys
from math import sin, cos, pi, atan2, hypot
from pathlib import Path
from mathutils import Vector

args = sys.argv[sys.argv.index("--")+1:]
random.seed(321)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
rng = random.Random(413)
# The exterior, the cutaway above the roof terrace and the glass have separate visibility.
parts = {}
layer = "Joinery"
origin, angle = (0, 0), 0

def axis(x=0, z=0, turn=0):
    global origin, angle
    origin, angle = (x, z), turn

def point(x, y, z):
    return (origin[0]+cos(angle)*x+sin(angle)*z, -origin[1]+sin(angle)*x-cos(angle)*z, y)

def piece(vertices, faces, color):
    v, f, c = parts.setdefault(layer, ([], [], []))
    n = len(v)
    v.extend(point(*p) for p in vertices)
    f.extend(tuple(n+i for i in face) for face in faces)
    c.extend(color if isinstance(color, list) else [color]*len(vertices))

def box(x, y, z, w, h, d, color, roll=0, tilt=0):
    verts = []
    for a,b,c in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]:
        u,v,k = a*w*.5,b*h*.5,c*d*.5
        v,k = v*cos(tilt)-k*sin(tilt),v*sin(tilt)+k*cos(tilt)
        verts.append((x+u*cos(roll)-v*sin(roll),y+u*sin(roll)+v*cos(roll),z+k))
    piece(verts,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(3,7,6,2),(0,4,7,3),(1,2,6,5)],color)

def plank(x0,y0,x1,y1,z,w,d,c):
    box((x0+x1)/2,(y0+y1)/2,z,hypot(x1-x0,y1-y0)+.018,w,d,c,atan2(y1-y0,x1-x0))

def prism(points,z,d,c):
    n=len(points)
    verts=[(u,v,z+off) for off in (-d/2,d/2) for u,v in points]
    faces=[tuple(reversed(range(n))), tuple(range(n,2*n))]
    faces += [(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    piece(verts,faces,c)

def roundel(x,y,z,rx,ry,d,c,a=0,n=28):
    def oval(t):
        u,v=rx*cos(t),ry*sin(t)
        return x+u*cos(a)-v*sin(a),y+v*cos(a)+u*sin(a)
    prism([oval(i*2*pi/n) for i in range(n)],z,d,c)

def bud(x,y,z,r,c):
    piece([(x-r,y,z),(x,y-r,z),(x+r,y,z),(x,y+r,z),(x,y,z+r),(x,y,z-r)],
        [(0,1,4),(1,2,4),(2,3,4),(3,0,4),(1,0,5),(2,1,5),(3,2,5),(0,3,5)],c)

cream='fff0cb'
ivory='fff6e2'
flax='ebcf98'
cedar='a66032'
oak='c58041'
honey='e4a559'
dark='653222'
copper='efb757'
ink='234354'
slate=['276372','317786','376f82','397887','255c71']
pine='27645d'
sage='499179'

def flowers(x,y,z,w):
    box(x,y,z,w,.32,.45,cedar)
    box(x,y+.155,z,w+.07,.085,.52,honey)
    box(x,y-.15,z,w+.06,.066,.48,dark)
    for s in [-1,1]:
        box(x+s*w*.33,y-.17,z,.12,.34,.32,dark)
    for i in range(int(w*3.5)):
        u=x-w*.46+(i+.14)*.28
        v=y+.25+rng.random()*.14
        bud(u,v,z,.28,rng.choice(['397245','488957','739842','69a23b']))
        if i%3==1:
            for j in range(3):
                bud(u+.04*sin(j*4),v-j*.195,z+.30,.20-.035*j,'47834a')
        bud(u+.08,v+.08,z+.19,.16,rng.choice(['ff9e77','fff2c2','f17477','ef98b3']))
        bud(u+.03,v+.185,z+.15,.105,'fff6d7')

def lantern(x,y,z):
    global layer
    box(x,y+.4,z-.19,.105,.11,.63,dark)
    box(x,y+.27,z,.06,.23,.06,copper)
    layer='Lanterns'
    box(x,y-.16,z,.33,.55,.34,'fff3b4')
    layer='Joinery'
    for s in [-1,1]:
        box(x,y-.16+.295*s,z,.46,.10,.46,ink)
        box(x+s*.169,y-.16,z+.17,.04,.58,.04,cedar)
    bud(x,y-.57,z,.11,copper)

def window(x,y,z,w,h,shutters=False,boxflowers=False):
    global layer
    # One-sided glass carries sky and amber gradients outside. The original interior glass remains.
    layer='LakeGlass'
    piece([(x-w/2,y,z),(x+w/2,y,z),(x+w/2,y+h,z),(x-w/2,y+h,z)],[(0,1,2,3)],
          ['89d3ce','79bcc2','254c6b','346582'])
    layer='Joinery'
    for s in [-1,1]:
        u=x+s*(w/2+.074)
        box(u,y+h/2,z,.15,h+.24,.17,dark)
        box(u,y+h/2,z+.08,.068,h+.13,.073,honey)
        if shutters:
            u=x+s*(w/2+.34)
            box(u,y+h/2,z+.04,.42,h+.12,.14,pine)
            for k in range(8):
                box(u,y+(k+.5)*h/8,z+.13,.33,h/8*.62,.07,sage,0,.16)
            for k in [.08,.92]:
                box(u,y+k*h,z+.185,.47,.095,.06,ink)
    for v in [y-.06,y+h+.06]:
        box(x,v,z,w+.30,.155,.24,cedar)
    box(x,y-.16,z+.04,w+.55,.15,.43,flax)
    n=2 if w<2.9 else 3
    for k in range(1,n):
        box(x-w/2+w*k/n,y+h/2,z,.075,h,.11,oak)
    box(x,y+h*.73,z,w,.09,.12,oak)
    if boxflowers: flowers(x,y-.3,z+.24,w*.87)

def bay(left,right,base,upper=False,shutters=False,planter=False):
    # Plaster returns surround actual openings. No new floor area or doorway is occupied.
    x=(left+right)/2
    span=right-left
    w=span-(1.46 if shutters else .83)
    low=base+(.97 if upper else .86)
    hi=base+4.34
    for s in [-1,1]:
        box(x+s*(span+w)/4,(low+hi)/2,.028,(span-w)*.5,hi-low+.012,.18,cream)
    box(x,(base+low)/2,.028,span,low-base,.18,cream)
    box(x,(base+hi+5.49)/2,.028,span,base+5.49-hi,.18,cream)
    if not upper:
        box(x,.215,.075,span,.40,.21,'ac9280')
        box(x,.444,.10,span,.105,.28,flax)
    window(x,low,.135,w,hi-low,shutters,planter)
    for u in [left,right]:
        box(u,base+2.73,.088,.21,5.46,.235,cedar)
        box(u,base+4.91,.14,.285,.17,.245,honey)

def cornice(x,span):
    for y in [5.56,11.07]:
        box(x,y,.10,span+.24,.50,.40,dark)
        box(x,y+.055,.165,span+.32,.245,.43,oak)
        box(x,y+.285,.18,span+.41,.10,.58,honey)
        box(x,y-.24,.17,span+.2,.095,.485,cedar)

def courses(x,y,z,w,deep,rows):
    # Lower eaves have individually stepped, overlapping courses of blue ceramic.
    for k in range(rows):
        f=(k+.5)/rows
        box(x,y-f*deep*.59,z+f*deep,w,.105,deep/rows*1.32,slate[(k+1)%5],0,.41)
    box(x,y-deep*.59-.04,z+deep,w+.09,.18,.18,ink)
    box(x,y-deep*.59-.16,z+deep-.04,w,.10,.18,honey)

# Great hall and its high flower balcony.
axis(0,4)
for i,(a,b) in enumerate([(-14,-10),(-10,-6),(-6,-2),(-2,0)]):
    bay(a,b,0,False,i==0,i==1)
    bay(a,b,5.78,True,i in (0,2))
cornice(-7,14)
axis(0,7.2)
box(-7,5.59,0,14.35,.36,.32,cedar)
box(-7,5.77,.11,14.46,.10,.38,honey)
box(-7,6.84,.02,14.2,.15,.22,dark)
for x in [-13.6,-7,-.4]:
    box(x,2.73,-.2,.41,5.41,.41,cedar)
    for s in [-1,1]:
        if -14<x+1.24*s<0: plank(x,4.18,x+s*1.36,5.55,-.16,.20,.25,oak)
    box(x,.31,-.20,.61,.62,.61,'ad9273')
    box(x,.68,-.20,.78,.14,.78,flax)
    box(x,4.97,-.2,.54,.31,.53,honey)
for x in [-12.15,-8.66,-5.3,-1.95]:
    flowers(x,6.28,.156,2.76)
axis(0,12)
# Front door and picture windows on the east wing.
for a,b in [(0,2.2),(5.2,10.5),(10.5,14)]:
    bay(a,b,0,False,a>10)
for i in range(4):
    bay(i*3.5,i*3.5+3.5,5.78,True,i in (0,3),True)
cornice(7,14)
courses(7,11.50,.18,14.83,1.07,5)
for x in [0,3.5,7,10.5,14]:
    box(x,10.54,.18,.31,.57,.43,cedar)
    for s in [-1,1]:
        if 0<x+s<14: plank(x,9.8,x+s,10.85,.184,.15,.20,oak)
# Blue tiled porch above the existing open double doors and brass plaque.
for s in [-1,1]:
    x=3.7+s*1.58
    box(x,2.49,.12,.27,4.95,.33,dark)
    box(x,2.50,.29,.156,4.92,.17,oak)
    box(x,4.63,.20,.45,.2,.54,honey)
    prism([(x-.17*s,4.42),(x-.72*s,4.84),(x-.17*s,4.84)][::s],.32,.2,cedar)
    lantern(3.7+s*1.77,3.51,.69)
courses(3.7,6.08,.22,4.86,1.64,6)
for x in [1.72,5.68]:
    box(x,5.05,.97,.18,.15,1.98,dark)
    box(x,4.60,.77,.16,.16,1.46,cedar,0,-.79)
# Side, rear and short returns of the L. Gaps are the garden, balcony and kitchen doors.
for ox,oz,turn,left,right,bays in [
    (-14,0,-pi/2,-12,4,[-12,-8,-4,0,4]),(-7,-12,pi,-7,7,[-7,-3.5,0,3.5,7]),
    (7,-16,pi,-7,7,[-7,-3.5,0,3.5,7]),(14,0,pi/2,-12,16,[-12,-8.5,-5,-1.5,2,5.5,9,12.5,16]),
    (0,0,-pi/2,4,12,[4,7.2,12])]:
    axis(ox,oz,turn)
    for a,b in zip(bays,bays[1:]):
        if not ((ox==-14 and a==0) or (ox==14 and a>=9)): bay(a,b,0)
        if not (ox==0 and a==4): bay(a,b,5.78,True)
    cornice((left+right)/2,right-left)
    if ox in (7,14): courses((left+right)/2,11.50,.14,right-left+.3,1.06,5)
axis(0,-14,-pi/2)
bay(-2,2,0)
bay(-2,2,5.78,True)
cornice(0,4)

def ridge(x,base,rise,span,front,back,rows):
    width=hypot(span,rise)
    for side in [-1,1]:
        a=-side*atan2(rise,span)
        for j in range(rows):
            f=(j+.5)/rows
            box(x+side*span*f,base+rise*(1-f), (front+back)/2,width/rows+.14,.18,front-back,slate[(j*3)%5],a+side*.077)
        for z in [front,back]:
            box(x+side*span/2,base+rise/2-.14,z,width+.42,.34,.36,dark,a)
            box(x+side*span/2,base+rise/2-.035,z+.03,width+.52,.21,.40,honey,a)
            box(x+side*span/2,base+rise/2+.09,z,width+.64,.155,.43,ink,a)
            for f in [.18,.38,.58,.78,.97]:
                roundel(x+span*side*f,base+rise*(1-f)-.1,z+.24,.062,.062,.065,copper,n=8)
        box(x+side*span,base-.16,(front+back)/2,.22,.25,front-back+.38,ink)
    box(x,base+rise+.094,(front+back)/2,.38,.20,front-back+.54,pine)
    for z in [front+.22,back-.22]:
        box(x,base+rise+.09,z,.52,.28,.26,copper)
        bud(x,base+rise+.31,z,.19,copper)

def pediment(x,base,rise,span,z,medallion):
    prism([(x-span,base),(x+span,base),(x,base+rise)],z,.24,cream)
    box(x,base+.02,z+.04,2*span,.27,.37,cedar)
    box(x,base-.16,z+.07,2*span+.05,.12,.43,honey)
    for s in [-1,1]:
        plank(x,base+rise-.12,x+s*span,base-.12,z+.13,.22,.25,oak)
        for f in ([.27,.56] if medallion else [.49]):
            u=x+s*f*span
            v=base+rise*(1-f)-.12
            box(u,(base+v)/2,z+.135,.20,v-base,.19,cedar)
            plank(u,base,u+s*span*.165,v-rise*.17,z+.135,.145,.17,oak)
    cy=base+rise*.39
    r=1.31 if medallion else .84
    for i,(k,c) in enumerate([(1,dark),(.92,copper),(.83,ivory),(.77,pine if medallion else ink)]):
        roundel(x,cy,z+.185+.055*i,r*k,r*k,.092,c,n=40)
    if medallion:
        # Carved ivory rabbit with apricot ears, set into the green ceramic roundel.
        for s in [-1,1]:
            roundel(x+s*.239,cy+.35,z+.41,.181,.481,.115,ivory,-s*.27)
            roundel(x+s*.258,cy+.435,z+.475,.09,.296,.032,'ffb465',-s*.27)
        roundel(x,cy-.235,z+.44,.588,.49,.116,ivory)
        for s in [-1,1]:
            roundel(x+s*.235,cy-.192,z+.514,.052,.076,.055,dark,n=12)
            roundel(x+s*.375,cy-.313,z+.513,.087,.047,.047,'ee9b60',n=12)
        bud(x,cy-.31,z+.53,.064,cedar)
        for s in [-1,1]:
            for k in range(4): bud(x+s*(1.68+.37*k),cy-.25*k,z+.198,.12 if k==0 else .065,copper)
    else:
        box(x,cy,z+.434,1.32,.11,.115,honey)
        box(x,cy,z+.435,.11,1.32,.12,honey)
        for s in [-1,1]:
            plank(x+.15*s,cy+.15,x+.425*s,cy+.425,z+.411,.062,.06,oak)

# Fitted over the existing timber lining, open to the double height hall below.
axis()
ridge(-7,11.37,4.20,8.42,5.69,-13.48,18)
pediment(-7,11.03,4.27,8.1,5.12,True)
axis(-7,-13.03,pi)
pediment(0,11.03,4.27,8.1,0,False)
axis()
# Glazed chimney cap.
box(-11.47,14.38,-6.6,1.47,3.44,1.62,'d99d66')
for k in range(9):
    box(-11.47,12.89+k*.373,-6.6,1.55,.055,1.67,flax)
    box(-11.47+(-.27 if k%2 else .22),13.06+k*.373,-5.78,.046,.31,.038,flax)
for y in [15.95,16.30]:
    box(-11.47,y,-6.6,1.84,.16,1.92,ink)
box(-11.47,16.12,-6.6,1.20,.3,1.43,dark)
# Only this projecting dormer is cut away in roof mode. The swing and pergola stay open.
layer='Dormer'
ridge(3.7,11.31,3.54,4.50,13.48,11.76,11)
pediment(3.7,11.19,3.57,4.39,12.61,False)
for i in range(9):
    x=8.64+i*.64
    box(x,11.48,12.17,.6,.51,.48,pine)
    bud(x,11.86,12.14,.42,rng.choice(['488957','739842','69a23b']))
    bud(x,12.02,12.46,.184,rng.choice(['ff9e77','fff2c2','f17477']))
    bud(x+.16,11.86,12.43,.11,'fff8e5')

def rgba(hex_color):
    return tuple(int(hex_color[i:i+2],16)/255 for i in (0,2,4))+(1.,)

for key,(verts,faces,colours) in parts.items():
    mesh=bpy.data.meshes.new(key)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    assert not mesh.validate()
    obj=bpy.data.objects.new(key,mesh)
    bpy.context.collection.objects.link(obj)
    attr=mesh.color_attributes.new(name="Pigment", type="BYTE_COLOR", domain="POINT")
    for data,c in zip(attr.data,colours):
        data.color_srgb=rgba(c)
    mesh.color_attributes.active_color=attr
    material=bpy.data.materials.new(key)
    material.use_nodes=True
    nodes=material.node_tree.nodes
    pigment=nodes.new("ShaderNodeVertexColor")
    pigment.layer_name="Pigment"
    material.node_tree.links.new(pigment.outputs["Color"],nodes["Principled BSDF"].inputs["Base Color"])
    material.use_backface_culling=True
    mesh.materials.append(material)
    print(key,len(verts),"vertices",len(faces),"faces")

for area in bpy.context.screen.areas:
    if area.type=="VIEW_3D":
        space=area.spaces.active
        space.shading.color_type='VERTEX'
        space.overlay.show_overlays=False
        view=space.region_3d
        view.view_distance=43
        view.view_location=Vector((0,0,7.2))
        view.view_rotation=Vector((.31,1,-.295)).to_track_quat('-Z','Y')
if len(args)>1:
    bpy.ops.wm.save_as_mainfile(filepath=str(Path(args[1]).resolve()),compress=True)
bpy.ops.export_scene.gltf(filepath=str(Path(args[0]).resolve()),export_format='GLB',
    export_yup=True,export_normals=False,export_vertex_color='ACTIVE',export_texcoords=False,
    export_animations=False,export_cameras=False,export_lights=False)
