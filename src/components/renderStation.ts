import * as T from 'three'
import { fieldStation } from './fieldStation'

function water() {
  const group=new T.Group()
  const streams=new T.BufferGeometry()
  const points:number[]=[], colors:number[]=[], faces:number[]=[]
  for(let i=0;i<20;i++){
    const x=.92+i*.034
    for(let j=0;j<=20;j++){
      const t=j/20
      points.push(x,.16-t*t*3.21,2.48+t*1.06+.02*Math.sin(i*5))
      const color=new T.Color(i%3===0?0xe3fbff:0x75d6eb)
      colors.push(color.r,color.g,color.b, (1-t**2)*(.5+.33*Math.sin(i*8)**2))
      const p=i*21+j
      if(i && j) faces.push(p-22,p-21,p,p-22,p,p-1)
    }
  }
  streams.setAttribute('position',new T.Float32BufferAttribute(points,3))
  streams.setAttribute('color',new T.Float32BufferAttribute(colors,4))
  streams.setIndex(faces)
  group.add(new T.Mesh(streams,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,depthWrite:false})))
  const drops=new T.InstancedMesh(new T.IcosahedronGeometry(1),new T.MeshBasicMaterial({color:0xe0faff,transparent:true,opacity:.75}),92)
  drops.frustumCulled=false
  group.add(drops)
  const matrix=new T.Matrix4()
  function flow(time:number) {
    for(let i=0;i<drops.count;i++){
      const t=(i*.618+time*.0007)%1
      const size=.019*(1-t**4)
      matrix.makeScale(size,size*(1+4*t),size)
      matrix.setPosition(1.24+.33*Math.sin(i*134)*(1+t**4),.174-t*t*3.12,2.5+t*1.06+.07*Math.cos(i*37))
      drops.setMatrixAt(i,matrix)
    }
    drops.instanceMatrix.needsUpdate=true
  }
  return {group,flow,drops}
}

export function renderStation(canvas: HTMLCanvasElement, context: WebGL2RenderingContext, speech: HTMLAnchorElement, forecast: HTMLAnchorElement) {
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  const scene=new T.Scene()
  const camera=new T.OrthographicCamera(-4.85,4.85,4.85,-4.85,.1,40)
  camera.position.set(0,4.1,16)
  camera.lookAt(0,.26,0)
  const {root,rotor}=fieldStation()
  const waterfall=water()
  root.add(waterfall.group)
  const sky=new T.HemisphereLight(0xfff6ea,0xc6a7a9,1.8)
  const sun=new T.DirectionalLight(0xffedc6,2.1)
  sun.position.set(-3,7,5)
  sun.castShadow=true
  sun.shadow.mapSize.set(1024,1024)
  sun.shadow.normalBias=.022
  const rim=new T.DirectionalLight(0xffb26d,2.4)
  rim.position.set(4,3,-6)
  const lamp=new T.PointLight(0xff9438,1.2,3.8)
  lamp.position.set(0,1.57,1.12)
  root.add(lamp)
  const smoke=Array.from({length:8},()=>{
    const puff=new T.Mesh(new T.IcosahedronGeometry(1),new T.MeshBasicMaterial({
      color:0xfff2de,transparent:true,depthWrite:false
    }))
    root.add(puff)
    return puff
  })
  scene.add(root,sky,sun,rim)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0, last=-100, visible=true, yaw=-.34, target=yaw
  // Project the instrument positions into the square canvas, including its floating motion.
  const marker = new T.Vector3()
  function pin(link:HTMLAnchorElement, x:number,y:number,z:number, facing:boolean) {
    link.hidden = !facing
    if (!facing) return
    marker.set(x,y,z).applyMatrix4(root.matrixWorld).project(camera)
    link.style.left = (50 + 50*marker.x)+'%'
    link.style.top = (50 - 50*marker.y)+'%'
  }
  function draw(time:number) {
    if(reduced.matches) time=0
    root.rotation.y=yaw
    root.position.y=Math.sin(time*.0013)*.069
    rotor.rotation.y=time*.002
    waterfall.flow(time)
    smoke.forEach((puff,i)=>{
      const t=(i/smoke.length+time*.00028)%1
      puff.position.set(.73+t*t*1.25,3.52+t*1.23,-.97+.14*Math.sin(8*t))
      puff.scale.setScalar(.075+.21*t)
      puff.material.opacity=.42*Math.sin(t*Math.PI)
    })
    renderer.render(scene,camera)
    pin(speech,-.91,1.23,.56,Math.cos(yaw)>.58)
    pin(forecast,2.07,1.98,.23,Math.cos(yaw+.55)>.28)
  }
  function animate(time:number){
    frame=0
    if(!visible || document.hidden) return
    if (time-last>=32) {
      yaw+= (target-yaw)*.27
      last=time
      draw(time)
    }
    if(!reduced.matches) frame=requestAnimationFrame(animate)
  }
  function update(){
    cancelAnimationFrame(frame)
    if(reduced.matches) yaw=target
    last=-100
    animate(performance.now())
  }
  function lighting(){
    const dark=document.documentElement.dataset.theme==='dark'
    sky.color.set(dark?0x879bff:0xfff6ea)
    sky.intensity=dark?1.08:1.8
    sun.color.set(dark?0xb4cbff:0xffedc6)
    sun.intensity=dark?1.36:2.1
    rim.color.set(dark?0x87acff:0xffb26d)
    lamp.intensity=dark?3:1.2
    update()
  }
  function resize(){
    const size=canvas.clientWidth
    if(size) renderer.setSize(size,size,false)
    update()
  }
  const sizes=new ResizeObserver(resize)
  const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()})
  const theme=new MutationObserver(lighting)
  theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
  sizes.observe(canvas)
  view.observe(canvas)
  resize()
  lighting()
  reduced.addEventListener('change',update)
  document.addEventListener('visibilitychange',update)
  const ray = new T.Raycaster()
  const screenPlane = new T.Plane(new T.Vector3(0,0,1), -.44)
  const inverse = new T.Matrix4()
  return {
    // Pick in cabin coordinates so both monitor faces stay clickable as the model moves.
    monitorAt(x:number,y:number) {
      if(Math.cos(yaw)<.58) return null
      ray.setFromCamera(new T.Vector2(2*x-1,1-2*y), camera)
      ray.ray.applyMatrix4(inverse.copy(root.matrixWorld).invert())
      const hit = ray.ray.intersectPlane(screenPlane,marker)
      if (!hit || Math.abs(hit.y-1.255)>.30 || Math.abs(hit.x)>.95) return null
      return hit.x<0 ? speech : forecast
    },
    rotate(delta:number){
      target+=delta
      if(reduced.matches) update()
    },
    dispose(){
      cancelAnimationFrame(frame)
      sizes.disconnect(); view.disconnect(); theme.disconnect()
      reduced.removeEventListener('change',update)
      document.removeEventListener('visibilitychange',update)
      root.traverse(obj=>{
        if(obj instanceof T.Mesh){
          obj.geometry.dispose()
          obj.material.dispose()
        }
      })
      waterfall.drops.dispose()
      sun.shadow.dispose()
      renderer.dispose()
    }
  }
}
