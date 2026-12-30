import * as T from 'three'

// Scene decorations are batched by shape. All static meshes belong to the world's
// disposal tree and the moving groups never participate in picking or navigation.
export function addLakeLights(root:T.Group){
 const salon=new T.Group(),camp=new T.Group(),lake=new T.Group()
 salon.name='客厅 · 常春藤与灯串';camp.name='前院 · 野餐会';lake.name='湖面 · 祈愿灯'
 root.add(salon,camp,lake)
 const object=new T.Object3D(),color=new T.Color()
 type XYZ=[number,number,number]
 type Item={at:XYZ,size:XYZ,color:string,rotate?:XYZ}
 function batch(group:T.Group,geo:T.BufferGeometry,items:Item[],bright=false){
  const mesh=new T.InstancedMesh(geo,bright?new T.MeshBasicMaterial({toneMapped:false}):new T.MeshLambertMaterial({side:T.DoubleSide}),items.length)
  items.forEach(({at,size,color:tint,rotate},i)=>{
   object.position.set(...at);object.scale.set(...size);object.rotation.set(...(rotate??[0,0,0]))
   object.updateMatrix();mesh.setMatrixAt(i,object.matrix);mesh.setColorAt(i,color.set(tint))
  })
  mesh.computeBoundingSphere();group.add(mesh);return mesh
 }
 // Soft light falloff around bulbs without extra light slots or a bloom pass.
 function halos(parent:T.Object3D,list:Item[],size:number){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(list.flatMap(b=>b.at),3))
  const mat=new T.ShaderMaterial({
   uniforms:{radius:{value:size},power:{value:.54}},transparent:true,depthWrite:false,
   blending:T.AdditiveBlending,toneMapped:false,
   vertexShader:`uniform float radius;
    void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     gl_Position=projectionMatrix*p;
     gl_PointSize=clamp(radius/max(.2,-p.z),2.,160.);
    }`,
   fragmentShader:`uniform float power;void main(){
    float a=max(0.,1.-2.*length(gl_PointCoord-.5));
    gl_FragColor=vec4(1.,.64,.21,power*a*a);
   }`
  })
  const cloud=new T.Points(geo,mat);parent.add(cloud)
  return cloud
 }
 const flags:Item[]=[],leaves:Item[]=[],lit:T.Points<T.BufferGeometry,T.ShaderMaterial>[]=[]
 function garland(parent:T.Group,start:XYZ,end:XYZ,sag:number,n:number,bunting=false){
  const curve=new T.QuadraticBezierCurve3(new T.Vector3(...start),
   new T.Vector3(...start).lerp(new T.Vector3(...end),.5).add(new T.Vector3(0,-sag*2,0)),new T.Vector3(...end))
  const cable=new T.Mesh(new T.TubeGeometry(curve,n*2,.014,5,false),new T.MeshLambertMaterial({color:0x62452d}))
  parent.add(cable)
  const bulbs:Item[]=[]
  for(let j=1;j<n;j++){
   const p=curve.getPoint(j/n)
   if(bunting&&j%2){
    flags.push({at:[p.x,p.y-.17,p.z],size:[.34,.42,.08],color:['#e35933','#f7b945','#159d95','#ffe8b2'][j>>1&3],rotate:[.08,.23*Math.sin(j),Math.PI]})
   }else{
    const r=bunting?.091:j%3?.057:.085
    bulbs.push({at:[p.x,p.y-r*.8,p.z],size:[r,r*1.22,r],color:j%3?'#fff7ba':'#ffbb54'})
   }
  }
  batch(parent,new T.SphereGeometry(1,10,8),bulbs,true)
  lit.push(halos(parent,bulbs,bunting?970:650))
 }
 garland(salon,[-13.65,3.88,-3.92],[-13.65,3.76,-11.58],.69,20)
 garland(salon,[-13.65,3.76,-11.58],[-6.02,3.91,-11.62],.8,20)
 garland(salon,[-6.02,3.91,-11.62],[-.3,3.74,-11.61],.65,14)
 const pots:Item[]=[],strings:Item[]=[]
 for(const [x,y,z] of [[-13.39,2.91,-4.15],[-13.32,2.86,-9.95],[-10.16,3.13,-11.4],[-2.32,2.68,-11.41]]){
  pots.push({at:[x,y,z],size:[.31,.37,.31],color:'#c57847'})
  pots.push({at:[x,y+.135,z],size:[.335,.09,.335],color:'#ffe4a7'})
  for(let i=0;i<3;i++){
   const a=i*2.094
   strings.push({at:[x+.2*Math.cos(a),y+1.1,z+.2*Math.sin(a)],size:[.012,2.1,.012],color:'#916032'})
  }
  for(let i=0;i<9;i++){
   const a=2.4*i
   for(let j=0;j<3+(i%4)*2;j++){
    const r=.12+Math.min(2,j)*.142
    leaves.push({at:[x+r*Math.cos(a+.16*Math.sin(j*2)),y+.31-.113*j+.047*Math.sin(i),z+r*Math.sin(a+.13*j)],
     size:[.106,.173,.07],rotate:[.4,a+.75*j,1.2-j*.21],color:['#287758','#a7cc55','#63983e','#63b36c'][(i+j)%4]})
   }
  }
 }
 batch(salon,new T.CylinderGeometry(1,.74,1,14),pots)
 batch(salon,new T.BoxGeometry(),strings);batch(salon,new T.SphereGeometry(1,7,5),leaves)
 garland(camp,[-1.33,4.6,20.46],[3.49,3.86,18.61],.6,14,true)
 garland(camp,[3.49,3.86,18.61],[9.56,4.35,21.65],.84,18,true)
 batch(camp,new T.ConeGeometry(.62,1,3),flags)
 const fire=batch(camp,new T.SphereGeometry(1,7,5),Array.from({length:9},(_,i)=>({
  at:[8.32,.39,25.11],color:i%2?'#ff7b22':'#ffe372',size:[.09,.29,.12]
 })),true)
 const glow=halos(camp,[{at:[8.32,.47,25.11],size:[1,1,1],color:''}],2010)
 const drifting=Array.from({length:64},(_,i):Item=>({
  at:[-3+14*((i*.618)%1),.4+(i%6)*.48,18+8*((i*.358)%1)],
  size:[.071,.017,.042],color:['#fff1ae','#ffc4af','#fff7d8'][i%3]
 }))
 const petals=batch(camp,new T.SphereGeometry(1,6,4),drifting)
 const sparks=halos(camp,drifting,285)
 const floats=Array.from({length:42},(_,i):Item=>({
  at:[-12+(i*.618%1)*56,2+i%9,-25-(i*.319%1)*25],
  size:[.34,.88,.34],color:['#ff8a42','#ffbd5a','#ffe7a4','#ff7353'][i%4]
 }))
 // The paper warms toward the open base. The upper and lower hoops are darker.
 const profile=[[.68,-.50],[.73,-.46],[.78,-.33],[.94,-.13],[1,.27],[.97,.45],[.86,.5],[0,.51]]
 const paper=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),12)
 const shades=['#8f452d','#ff873c','#fff5c0','#ffeaac','#ff8e44','#e86732','#a94721','#ff7733']
 const paperColors=Array.from({length:paper.getAttribute('position').count},(_,i)=>new T.Color(shades[i%profile.length]).toArray())
 paper.setAttribute('color',new T.Float32BufferAttribute(paperColors.flat(),3))
 const lanterns=batch(lake,paper,floats.map(l=>({...l,color:'#fff7dd'})),true)
 lanterns.material.vertexColors=true
 const bases=batch(lake,new T.CylinderGeometry(.86,.75,1,8),floats.map(l=>({...l,color:'#fffacd'})),true)
 const aura=halos(lake,floats,2450)
 aura.material.uniforms.power.value=.93
 // A short reusable pool keeps releases bounded even after many visits.
 const wishes=Array.from({length:7},()=>{
  const shell=new T.Mesh(paper,lanterns.material)
  const flame=new T.Mesh(bases.geometry,bases.material)
  flame.position.y=-.43;flame.scale.y=.13;shell.add(flame)
  const light=halos(shell,[{at:[0,-.25,0],size:[1,1,1],color:''}],2300)
  lit.push(light);shell.visible=false;lake.add(shell)
  return {shell,age:100,side:1}
 })
 let ticket=0
 function release(soft:boolean){
  const n=ticket++,w=wishes[n%wishes.length]
  w.age=soft?2+(n%4)*.85:0
  w.side=(n%2?1:-1)*(.87+(n%3)*.24)
  w.shell.visible=true
 }
 for(const mesh of [fire,petals,sparks,lanterns,bases,aura])mesh.frustumCulled=false
 const haloData=aura.geometry.getAttribute('position'),sparkData=sparks.geometry.getAttribute('position')
 // Five grains arc onto the selected fish, then sink below the water.
 const crumbs=batch(root,new T.SphereGeometry(1,6,4),Array.from({length:5},():Item=>({at:[0,0,0],size:[1,1,1],color:'#ffba52'})),true)
 crumbs.frustumCulled=false;crumbs.visible=false
 const foodAt=new T.Vector3()
 let dropAge=1
 function sprinkle(point:number[]){foodAt.fromArray(point);dropAge=0}
 let time=0
 function animate(dt:number,at:[number,number],dusk:boolean,festival:boolean,soft:boolean){
  if(!soft)time+=dt
  dropAge+=dt;crumbs.visible=dropAge<.78
  if(crumbs.visible){
   for(let i=0;i<5;i++){
    const t=soft?1:Math.min(1,dropAge*2.5),a=i*2.4
    object.position.set(-18.35,2.1,18.48).lerp(foodAt,t)
    object.position.y+=1.05*Math.sin(t*Math.PI)+.16
    object.position.x+=Math.cos(a)*.22*t;object.position.z+=Math.sin(a)*.21*t
    object.scale.setScalar(.055*(1-T.MathUtils.smoothstep(dropAge,.6,.78)))
    object.updateMatrix();crumbs.setMatrixAt(i,object.matrix)
   }
   crumbs.instanceMatrix.needsUpdate=true
  }
  const [x,z]=at
  salon.visible=x<9&&z<15&&z> -24
  camp.visible=z>6&&Math.abs(x)<29
  lake.visible=festival&&dusk&&z< -7
  for(const bulb of lit)bulb.material.uniforms.power.value=dusk?.98:.48
  if(camp.visible){
   glow.visible=fire.visible=sparks.visible=dusk
   petals.visible=!dusk
   if(dusk){
    for(let i=0;i<9;i++){
     const h=.16+.13*(1+Math.sin(time*6+i*3)),a=i*2.39
     object.position.set(8.32+.17*Math.cos(a),.25+h*.73,25.11+.16*Math.sin(a))
     object.rotation.set(.14*Math.cos(a),0,.27*Math.sin(a));object.scale.set(.108,h,.108)
     object.updateMatrix();fire.setMatrixAt(i,object.matrix)
    }
    fire.instanceMatrix.needsUpdate=true
   }
   drifting.forEach(({at:[x,y,z]},i)=>{
    object.position.set(x+.45*Math.sin(time*.74+i),dusk?y+.24*Math.sin(time+i):.1+(y+3.8-time*.48%3.8)%3.8,z+.36*Math.cos(time*.55+i))
    object.rotation.set(time*1.6+i,i,time*1.35);object.scale.set(.069,.016,.046)
    object.updateMatrix();petals.setMatrixAt(i,object.matrix);sparkData.setXYZ(i,object.position.x,object.position.y,object.position.z)
   })
   petals.instanceMatrix.needsUpdate=sparkData.needsUpdate=true
  }
  if(lake.visible){
   for(const w of wishes){
    if(!w.shell.visible)continue
    if(!soft)w.age+=dt
    const h=w.age
    if(h>=16){w.shell.visible=false;continue}
    const size=1-T.MathUtils.smoothstep(h,13,16)
    const x=18.1+w.side*(.86+h*.32)+.22*Math.sin(h*1.25)
    w.shell.position.set(x,1.12+h*.72,-21.3-h*.79)
    w.shell.rotation.set(.09*Math.sin(h),.34*h,.1*Math.cos(h))
    w.shell.scale.set(.34*size,.86*size,.34*size)
   }
   floats.forEach(({at:[x,,z]},i)=>{
    const h=.54+(i*.413%1*15+time*(.34+.07*(i%4)))%15
    const s=.68+(i%5)*.115
    object.position.set(x+Math.sin(time*.29+i)*1.2,h,z)
    object.rotation.set(.08*Math.sin(i+time),i,.11*Math.cos(i+time))
    object.scale.set(.34*s,.84*s,.34*s);object.updateMatrix();lanterns.setMatrixAt(i,object.matrix)
    haloData.setXYZ(i,object.position.x,h,z)
    object.position.y-=.37*s;object.scale.y=.12*s;object.updateMatrix();bases.setMatrixAt(i,object.matrix)
   })
   haloData.needsUpdate=lanterns.instanceMatrix.needsUpdate=bases.instanceMatrix.needsUpdate=true
  }
 }
 return {animate,release,sprinkle,dispose(){for(const p of [...lit,aura,glow,sparks]){p.material.dispose();p.geometry.dispose()}}}
}
