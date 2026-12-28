import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Build the fixed scenery once, batching the solids and the luminous details separately.
export function fieldStation() {
  let seed = 758
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const pick = (values: number[]) => values[Math.floor(random()*values.length)]
  const root = new T.Group()
  const solids: T.BufferGeometry[] = []
  const lights: T.BufferGeometry[] = []
  const cube = new T.BoxGeometry().toNonIndexed()
  const stone = new T.DodecahedronGeometry(1)
  const cone = new T.ConeGeometry(1,1,9).toNonIndexed()
  const pillar = new T.CylinderGeometry(1,.68,1,6).toNonIndexed()
  const round = new T.CylinderGeometry(1,1,1,12).toNonIndexed()
  const transforms = new T.Matrix4()
  const timber = 0x794026, dark = 0x392629, metal = 0x343843, amber = 0xffb74b
  const rock = [0x68534b,0x51464a,0x76594c,0x57484a,0x897061]
  const grass = [0x8d9b36,0x9aa838,0xb0ad46,0x708530]
  function place(geo:T.BufferGeometry, color:number, x:number,y:number,z:number,w:number,h:number,d:number, rotation=0,yaw=0,tilt=0,lit=false) {
    const g=geo.clone()
    transforms.makeRotationFromEuler(new T.Euler(tilt,yaw,rotation,'YZX'))
    g.scale(w,h,d).applyMatrix4(transforms).translate(x,y,z)
    const data=new Float32Array(g.attributes.position.count*3)
    const c=new T.Color(color)
    for(let i=0;i<data.length;i+=3) c.toArray(data,i)
    g.setAttribute('color',new T.BufferAttribute(data,3))
    const batch = lit ? lights : solids
    batch.push(g)
  }
  function box(c:number,x:number,y:number,z:number,w:number,h:number,d:number,angle=0,lit=false) {
    place(cube,c,x,y,z,w,h,d,angle,0,0,lit)
  }

  // Uneven rock columns, sloping turf and exposed hanging roots.
  for(let row=-6;row<=6;row++) for(let col=-6;col<=6;col++){
    const x=(col+(row%2)*.5)*.51, z=row*.44
    const r=Math.hypot(x,z*1.1)
    if(r>3.02+random()*.2) continue
    const h=(3.52-r)*(.54+random()*.36)+.09
    const top=Math.max(0,-z-1.2)*.23-random()*.055
    place(pillar,pick(rock),x,top-h/2,z,.34,h,.34)
    place(stone,pick(rock),x,top-h,z,.275,.43,.29,random()*.38,random())
    place(stone,pick(grass),x,top-.1,z,.445,.19,.445,0,random())
    if(r>2.79 && random()<.48) {
      const length=3+random()*12
      for(let k=0;k<length;k++) {
        const f=1.075+.016*Math.sin(k*.45)
        place(stone,pick([0x677821,0x3a641f,0x8ca637]),x*f+random()*.075,top-.082*k,z*f,.09,.13,.09,random(),random())
      }
    }
  }
  for(let n=0;n<19;n++){
    const a=random()*Math.PI*2, r=2+random()*1.4, s=.035+random()*.12
    place(stone,pick(rock),Math.sin(a)*r,-.85-random()*1.48,Math.cos(a)*r,s,s*1.35,s,random(),random())
  }

  // Open timber frame, tiered cedar siding, glazed loft and terracotta roof.
  box(timber,0,.2,-.29,2.76,.31,2.31)
  for(let n=0;n<18;n++) box(n%2?0xc67b42:0xb16435,n*.15-1.275,.365,-.29,.143,.06,2.3)
  for(let i=0;i<11;i++){
    const c=i%2?0x9f562c:0xaf6235
    box(c,0,.45+i*.128,-1.33,2.4,.12,.14)
    for(const side of [-1,1]) box(c,side*1.15,.45+i*.128,-.57,.12,.12,1.54)
  }
  for(const side of [-1,1]){
    for(const z of [-1.39,.37]) {
      box(dark,side*1.18,1.09,z,.14,1.49,.16)
      box(dark,0,1.78,z,2.58,.13,.17)
    }
    for(let i=0;i<10;i++) {
      const w=2.32-i*.225
      box(side===1 ? amber:timber,0,1.89+i*.123,side*.86-.51,w,.13,.08,0,side===1)
    }
    for(const z of [-.96,-.26]){
      box(dark,side*1.23,1.1,z,.12,.79,.55)
      box(amber,side*1.30,1.1,z,.04,.62,.43,0,true)
      box(timber,side*1.33,1.1,z,.03,.65,.045)
      box(timber,side*1.33,1.1,z,.04,.045,.47)
    }
    const slope=-side*.846
    box(0x8c2819,side*.757,2.29,-.53,2.33,.18,2.46,slope)
    for(let i=0;i<16;i++) {
      box(i%2?0xc43217:0xd93a19,side*.833,2.36,-1.69+i*.155,2.31,.07,.15,slope)
      box(0xf05529,side*.85,2.38,-1.76+i*.155,2.32,.055,.028,slope)
    }
    for(const z of [-1.81,.74]) box(dark,side*.77,2.3,z,2.42,.17,.12,slope)
    box(dark,side*1.54,1.43,-.53,.15,.17,2.65)
    for(let n=0;n<5;n++){
      place(stone,0xffe995,side*(.26+n*.26),2.82-n*.296,.811,.043,.05,.043,0,0,0,true)
    }
    box(timber,side*.46,2.16,.43,.058,.68,.06)
    box(dark,side*.61,2.37,.49,1.81,.095,.08,slope)
    box(timber,side*.93,.76,.76,.46,.07,.09)
    for(const i of [-1,1]) box(timber,side*.94+i*.2,.56,.76,.06,.47,.07)
  }
  box(dark,0,2.45,.43,.085,1.3,.09)
  box(timber,0,2.27,.465,1.64,.05,.065)
  box(0x842612,0,3.22,-.53,.21,.15,2.7)
  for(let i=0;i<8;i++) box(i%2?0x7e4532:0xad5a36,.73,2.45+i*.13,-.97,.33,.125,.33)
  box(dark,.73,3.48,-.97,.44,.12,.44)
  for(let i=0;i<5;i++) place(stone,0xd3b991,.15*Math.sin(i*.66),.095,1.96+i*.18,.33,.044,.13,0,random()*.3)

  // The back entrance and loft face the pine grove.
  box(dark,0,2.19,-1.45,.8,.63,.13)
  box(amber,0,2.19,-1.53,.69,.53,.035,0,true)
  box(timber,0,2.19,-1.56,.045,.57,.04)
  box(timber,0,2.19,-1.56,.7,.045,.04)
  box(dark,-.56,1,-1.46,.75,1.39,.11)
  box(timber,-.56,.95,-1.53,.61,1.24,.08)
  box(amber,-.56,1.29,-1.59,.42,.39,.035,0,true)
  box(0xe39833,-.76,.86,-1.61,.08,.08,.08)
  box(dark,.56,1.15,-1.46,.86,.82,.1)
  box(amber,.56,1.15,-1.53,.75,.7,.04,0,true)
  box(timber,.56,1.15,-1.57,.04,.72,.04)
  box(timber,.56,1.15,-1.57,.76,.04,.04)
  box(timber,-.56,.31,-1.67,.87,.13,.37)

  // Dual-monitor workbench. Screen lines are geometry so they remain crisp when rotated.
  box(0xd98947,0,.81,.29,2.09,.095,.63)
  // The deck wraps around the desk, leaving a clear approach from the stairs.
  box(timber,0,.20,.98,2.72,.27,.56)
  for(let i=0;i<18;i++) box(i%2?0xc67b42:0xb16435,i*.15-1.275,.365,1.06,.143,.06,.40)
  for(const x of [-1.16,1.16]) box(dark,x,.43,1.18,.11,.83,.11)
  for(let i=0;i<4;i++) box(timber,0,.32-i*.072,1.34+i*.148,1.13,.12,.17)
  // Desk microphone, swivel chair, and an instrument rack.
  place(round,metal,-.91,.88,.562,.082,.038,.082)
  place(round,metal,-.91,1.003,.562,.016,.25,.016)
  place(round,0x181e26,-.91,1.184,.562,.052,.16,.052)
  for(let i=0;i<4;i++) place(round,0x989895,-.91,1.18+i*.023,.562,.056,.009,.056)
  box(0x33ffee,-.91,1.13,.615,.029,.016,.01,0,true)
  place(round,metal,.39,.439,.94,.188,.04,.188)
  place(round,metal,.39,.53,.94,.034,.18,.034)
  box(0x27303b,.39,.65,.94,.39,.095,.328)
  place(cube,0x36424b,.39,.814,1.087,.39,.36,.068,0,0,.14)
  box(metal,-.92,.59,.26,.264,.414,.49)
  for(let i=0;i<4;i++) {
    box(0x181e25,-.92,.487+i*.08,.514,.21,.052,.03)
    box(0x42e2d9,-.982,.487+i*.08,.534,.041,.012,.01,0,true)
  }
  for(const side of [-1,1]){
    box(timber,side*.87,.58,.29,.09,.45,.4)
    box(metal,side*.49,.95,.35,.083,.22,.07)
    box(0x101626,side*.49,1.255,.368,.919,.578,.08)
    box(0x102a35,side*.49,1.255,.414,.86,.506,.015,0,true)
    for(let i=0;i<5;i++) box(0x244053,side*.49,1.07+i*.09,.426,.85,.006,.008,0,true)
  }
  for(let i=0;i<27;i++){
    const h=.036+.38*Math.sin(i*.12)**2*(.3+.7*random())
    box(0x37f4ee,-.877+i*.03,1.25,.437,.016,h,.01,0,true)
  }
  let last=1.12
  for(let i=0;i<16;i++){
    const y=1.12+i*.015+Math.sin(i*.99)*.064+random()*.036
    box(0xffad29,.115+i*.05,(y+last)/2,.437,Math.hypot(.05,y-last)+.008,.022,.015,Math.atan2(y-last,.05),true)
    last=y
  }
  box(metal,0,.885,.54,.55,.04,.16)
  box(0xe7a252,0,.88,-1.22,1.9,.87,.05,0,true)
  for(let i=0;i<6;i++) box(timber,i*.31-.76,.86,-1.19,.046,1,.08)

  // Pines, autumn foliage, flowers and trail fence.
  function tree(x:number,z:number,h:number,autumn=false){
    const y=Math.max(0,-z-1.2)*.23
    box(timber,x,y+h*.35,z,h*.06,h*.73,h*.06)
    if(autumn){
      for(let n=0;n<27;n++){
        const a=n*2.4,r=random()*.325*h
        place(stone,pick([0xe05b08,0xe98b0e,0xf6a923,0xd7330d]),x+Math.sin(a)*r,y+h*.8-r*.6+random()*.47,z+Math.cos(a)*r,h*.14,h*.14,h*.14,random(),random())
      }
    } else for(let n=0;n<5;n++){
      const radius=h*(.185-n*.023)
      place(cone,[0x12322d,0x1f4736,0x285944,0x346746,0x467d51][n],x,y+h*(.31+.14*n),z,radius,h*.39,radius,0,random())
    }
  }
  tree(-1.39,-1.95,3.47); tree(-2.12,-1.17,2.7); tree(-2.28,.05,2.16,true)
  tree(-2.58,.93,1.22); tree(-1.86,1.27,.97)
  tree(1.33,-1.91,2.5);tree(2.17,-1.46,1.82);tree(2.48,-.92,1.36)
  tree(2.55,1.02,.91,true); tree(.9,-2.21,1.18)
  for(let n=0;n<6;n++){
    const x=-.8-n*.3,z=2.52-n*.175
    box(timber,x,.29,z,.085,.52,.085)
    if(n<5) for(const y of [.25,.46]) place(cube,0x975e32,x-.15,y,z-.087,.36,.065,.07,0,-.53)
  }
  for(let i=0;i<175;i++){
    const x=random()*5.8-2.9,z=.83+random()*1.9
    if(Math.abs(x)<.6 || Math.hypot(x,1.1*z)>2.92 || (x>.91 && x<2)) continue
    const h=random()*.22+.06
    place(cone,0x6b882e,x,.08+h*.5,z,.061,h,.07,random()*.4)
    if(i%3===0)place(stone,pick([0xfff9bf,0xffad22,0xff6040]),x,.085+h,z,.06,.05,.06)
  }
  box(timber,-.79,.46,1.77,.096,.8,.1)
  box(0xce2914,-.79,.88,1.77,.39,.25,.31)
  box(0x541f1a,-.79,.92,1.935,.27,.035,.014)

  // Weather mast, windsock, solar panel and rotating anemometer.
  const mastX=2.07
  place(round,metal,mastX,1.66,-.24,.047,3.28,.047)
  box(metal,mastX,2.75,-.24,1.17,.06,.06)
  for(let i=0;i<5;i++) place(round,i%2?0xffe8cc:0xf13c0c,2.64+i*.14,2.74-i*.046,-.24,.15-i*.017,.16,.15,1.257)
  box(metal,mastX,.46,-.24,.36,.85,.34)
  place(cube,0x1b4772,mastX,.98,.03,.73,.05,.59,0,0,.62)
  for(let i=0;i<6;i++) place(cube,0xa9bbd0,mastX-.35+i*.14,1.008,.05,.019,.022,.6,0,0,.62)
  // A shielded sampling head and the cable to the station.
  for(let i=0;i<5;i++) place(round,0xede9d6,mastX,1.52+i*.07,-.24,.16,.04,.16)
  box(metal,1.69,.57,-.26,.82,.055,.055)
  box(metal,mastX,1.96,-.07,.043,.044,.36)
  box(0xf8f3df,mastX,1.94,.12,.22,.32,.15)
  box(0x143340,mastX,1.98,.202,.16,.09,.026)
  box(0x89edbd,mastX,1.98,.227,.086,.022,.01,0,true)
  const rotor=new T.Group()
  rotor.position.set(mastX,3.34,-.24)
  const rotorMaterial=new T.MeshStandardMaterial({color:0x66727d,metalness:.4})
  for(let i=0;i<3;i++){
    const arm=new T.Group()
    arm.rotation.y=i*Math.PI*2/3
    const rod=new T.Mesh(new T.BoxGeometry(.39,.035,.035),rotorMaterial)
    rod.position.x=.19
    const cup=new T.Mesh(new T.SphereGeometry(.106,10,7),rotorMaterial)
    cup.position.x=.41
    arm.add(rod,cup);rotor.add(arm)
  }
  root.add(rotor)
  // A spring between boulders feeds the sloping channel and the falls.
  for(let i=0;i<7;i++) {
    const a=i*.49
    place(stone,pick(rock),1.76+Math.cos(a)*.37,.22,.6-Math.sin(a)*.3,.19,.23+.2*Math.sin(a),.17,0,a)
  }
  place(stone,0x6dc5ce,1.72,.239,.418,.18,.14,.33)
  for(let i=0;i<11;i++){
    const z=.8+i*.159, center=1.72-.5*(i+3)/16
    for(const sign of [-1,1]) {
      place(stone,pick(rock),center+sign*.36,.117,z,.088,.075,.108,0,random())
      place(cone,0x729129,center+sign*.44,.18,z,.06,.12+random()*.16,.05)
    }
  }
  for(let i=0;i<16;i++){
    const z=.4+i*.139
    place(stone,0x4ca4b4,1.72-.5*i/16,.09+.06*(1-i/16),z,.39,.07,.22)
  }
  for(const group of [solids,lights]){
    const material=group===solids ? new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1}) : new T.MeshBasicMaterial({vertexColors:true})
    const mesh=new T.Mesh(mergeGeometries(group),material)
    mesh.castShadow=mesh.receiveShadow=group===solids
    root.add(mesh)
  }
  for(const g of [...solids,...lights,cube,stone,cone,pillar,round])g.dispose()
  return {root,rotor}
}
