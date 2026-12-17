import React,{useEffect,useRef} from 'react'
import {reduced} from './widgets.jsx'

const fine=()=>matchMedia('(hover:hover) and (pointer:fine)').matches

const heroVert=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`
const heroFrag=`
precision highp float;varying vec2 vUv;
uniform float uTime;uniform vec2 uMouse;uniform vec2 uRes;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
            mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;
 for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(17.3,9.1);a*=.55;}return v;}
void main(){
 vec2 uv=vUv;vec2 asp=vec2(uRes.x/uRes.y,1.);
 vec2 p=(uv-.5)*asp;vec2 m=(uMouse-.5)*asp;
 float d=length(p-m);
 float warp=fbm(p*2.2+vec2(uTime*.05,-uTime*.035)+.7*exp(-d*2.4));
 float ink=smoothstep(.52,.86,fbm(p*1.7+warp*1.15-vec2(uTime*.025,0.)));
 float halo=exp(-d*2.1)*.55;
 vec3 orange=vec3(.910,.282,.122);
 vec3 deep=vec3(.55,.13,.04);
 vec3 col=mix(orange,deep,ink);
 float a=(ink*.20+halo*.16)*smoothstep(1.15,.25,length(p*vec2(.72,1.)));
 gl_FragColor=vec4(col,a);
}`

export function HeroGL(){
 const ref=useRef(null)
 useEffect(()=>{
  if(reduced()||!fine())return
  let dead=false,raf=0,renderer,geo,mat,scene,camera,visible=true
  const mouse={x:.72,y:.42,tx:.72,ty:.42}
  const move=e=>{mouse.tx=e.clientX/innerWidth;mouse.ty=1-e.clientY/innerHeight}
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting},
   {threshold:0})
  io.observe(ref.current)
  import('three').then(THREE=>{
   if(dead||!ref.current)return
   try{
    renderer=new THREE.WebGLRenderer({canvas:ref.current,alpha:true,
     antialias:false,powerPreference:'low-power'})
   }catch{return}
   renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5))
   scene=new THREE.Scene();camera=new THREE.Camera()
   geo=new THREE.PlaneGeometry(2,2)
   mat=new THREE.ShaderMaterial({vertexShader:heroVert,fragmentShader:heroFrag,
    transparent:true,depthWrite:false,
    uniforms:{uTime:{value:0},uMouse:{value:new THREE.Vector2(.72,.42)},
     uRes:{value:new THREE.Vector2(1,1)}}})
   scene.add(new THREE.Mesh(geo,mat))
   const size=()=>{const r=ref.current.parentElement.getBoundingClientRect()
    renderer.setSize(r.width,r.height,false)
    mat.uniforms.uRes.value.set(r.width,r.height)}
   size();addEventListener('resize',size)
   ref.current._size=size
   const t0=performance.now()
   const tick=now=>{
    raf=requestAnimationFrame(tick)
    if(!visible||document.hidden)return
    mouse.x+=(mouse.tx-mouse.x)*.045;mouse.y+=(mouse.ty-mouse.y)*.045
    mat.uniforms.uTime.value=(now-t0)/1000
    mat.uniforms.uMouse.value.set(mouse.x,mouse.y)
    renderer.render(scene,camera)}
   raf=requestAnimationFrame(tick)
  })
  addEventListener('pointermove',move,{passive:true})
  return ()=>{dead=true;cancelAnimationFrame(raf);io.disconnect()
   removeEventListener('pointermove',move)
   if(ref.current?._size)removeEventListener('resize',ref.current._size)
   geo?.dispose();mat?.dispose();renderer?.dispose()}
 },[])
 return <canvas ref={ref} className="hero-gl" aria-hidden="true"/>
}

const imgFrag=`
precision highp float;varying vec2 vUv;
uniform sampler2D uTex;uniform float uHover;uniform float uTime;
uniform vec2 uMouse;uniform float uAspect;uniform float uImgAspect;
vec2 cover(vec2 uv){
 vec2 s=vec2(min(uAspect/uImgAspect,1.),min(uImgAspect/uAspect,1.));
 return uv*s+(1.-s)*.5;}
void main(){
 vec2 uv=vUv;
 float d=distance(uv,uMouse);
 float wave=sin(d*28.-uTime*5.)*.012*uHover*exp(-d*3.2);
 vec2 dir=normalize(uv-uMouse+vec2(.0001));
 vec2 duv=cover(uv+dir*wave+vec2(sin(uv.y*9.+uTime*2.)*.004*uHover,0.));
 float shift=.014*uHover;
 vec3 col;
 col.r=texture2D(uTex,duv+vec2(shift,0.)).r;
 col.g=texture2D(uTex,duv).g;
 col.b=texture2D(uTex,duv-vec2(shift,0.)).b;
 gl_FragColor=vec4(col,1.);
}`

/* One WebGL plane per hovered card only: created on enter, disposed on leave. */
export function DistortImage({src,alt,className=''}){
 const wrap=useRef(null),state=useRef(null)
 const enter=e=>{
  if(reduced()||!fine()||state.current)return
  const host=wrap.current
  const canvas=document.createElement('canvas')
  canvas.className='distort-gl';canvas.setAttribute('aria-hidden','true')
  host.appendChild(canvas)
  const s={canvas,dead:false,hover:0,target:1,raf:0,
   mouse:{x:.5,y:.5}}
  state.current=s
  const rect=host.getBoundingClientRect()
  s.mouse.x=(e.clientX-rect.left)/rect.width
  s.mouse.y=1-(e.clientY-rect.top)/rect.height
  import('three').then(THREE=>{
   if(s.dead)return
   let renderer
   try{renderer=new THREE.WebGLRenderer({canvas,antialias:false,
    powerPreference:'low-power'})}catch{canvas.remove();return}
   renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5))
   renderer.setSize(rect.width,rect.height,false)
   const scene=new THREE.Scene(),camera=new THREE.Camera()
   const geo=new THREE.PlaneGeometry(2,2)
   const mat=new THREE.ShaderMaterial({vertexShader:heroVert,
    fragmentShader:imgFrag,
    uniforms:{uTex:{value:null},uHover:{value:0},uTime:{value:0},
     uMouse:{value:new THREE.Vector2(s.mouse.x,s.mouse.y)},
     uAspect:{value:rect.width/rect.height},uImgAspect:{value:1.5}}})
   scene.add(new THREE.Mesh(geo,mat))
   Object.assign(s,{renderer,geo,mat})
   new THREE.TextureLoader().load(src,tex=>{
    if(s.dead){tex.dispose();return}
    tex.colorSpace=THREE.SRGBColorSpace
    mat.uniforms.uTex.value=tex
    mat.uniforms.uImgAspect.value=tex.image.width/tex.image.height
    s.tex=tex
    const t0=performance.now()
    const tick=now=>{
     if(s.dead)return
     s.hover+=(s.target-s.hover)*.09
     mat.uniforms.uHover.value=s.hover
     mat.uniforms.uTime.value=(now-t0)/1000
     mat.uniforms.uMouse.value.set(s.mouse.x,s.mouse.y)
     renderer.render(scene,camera)
     if(s.target===0&&s.hover<.01){cleanup();return}
     s.raf=requestAnimationFrame(tick)}
    s.raf=requestAnimationFrame(tick)
   },undefined,()=>cleanup())
  })
 }
 const cleanup=()=>{
  const s=state.current;if(!s)return
  s.dead=true;cancelAnimationFrame(s.raf)
  s.tex?.dispose();s.geo?.dispose();s.mat?.dispose();s.renderer?.dispose()
  s.canvas.remove();state.current=null}
 const move=e=>{const s=state.current;if(!s)return
  const r=wrap.current.getBoundingClientRect()
  s.mouse.x=(e.clientX-r.left)/r.width
  s.mouse.y=1-(e.clientY-r.top)/r.height}
 const leave=()=>{const s=state.current;if(s)s.target=0}
 useEffect(()=>cleanup,[])
 return <span ref={wrap} className={'distort-wrap '+className}
  onMouseEnter={enter} onMouseMove={move} onMouseLeave={leave}>
  <img className="work-cover" src={src} alt={alt} loading="lazy"/>
 </span>
}
