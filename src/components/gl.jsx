import React,{useEffect,useRef,useState} from 'react'
import {reduced} from './widgets.jsx'

/* GLSL image: the cursor is a lens, not a scale.
   - pointer inside: liquid bulge toward the cursor + ripple rings
   - pointer moving: velocity smears the sample and splits RGB
   - src change: textures crossfade through a wave (hero cycling)
   Falls back to a plain <img> without WebGL / with reduced motion. */
const VERT=`attribute vec2 p;varying vec2 vUv;
void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`
const FRAG=`precision highp float;
varying vec2 vUv;
uniform sampler2D uTex,uTex2;
uniform vec2 uRes,uImg,uImg2,uMouse,uVel;
uniform float uHover,uTime,uMix,uStrength;
vec2 cover(vec2 uv,vec2 img){
 float rs=uRes.x/uRes.y,ri=img.x/img.y;
 vec2 s=rs>ri?vec2(1.,ri/rs):vec2(rs/ri,1.);
 return vec2((uv.x-.5)*s.x+.5,1.-(1.-uv.y)*s.y);}
vec3 sampleTex(sampler2D t,vec2 uv,vec2 img,vec2 shift){
 vec2 c=cover(uv,img);
 return vec3(texture2D(t,c+shift).r,texture2D(t,c).g,texture2D(t,c-shift).b);}
void main(){
 vec2 uv=vUv;
 float aspect=uRes.x/uRes.y;
 vec2 d=(uv-uMouse)*vec2(aspect,1.);
 float dist=length(d);
 float fall=exp(-dist*dist*5.5);
 /* lens: pull the sample toward the cursor, strongest at its centre */
 uv-=(uv-uMouse)*fall*uHover*.16*uStrength;
 /* ripple rings breathing out from the cursor */
 float ripple=sin(dist*30.-uTime*5.2)*exp(-dist*4.2)*uHover*.011*uStrength;
 uv+=normalize(d+1e-5)*ripple;
 /* velocity smear: fast cursor drags the image with it */
 uv-=uVel*fall*.55;
 /* idle life even without the cursor: a slow, faint wave */
 uv.x+=sin(uv.y*9.+uTime*.9)*.0016;
 float wave=sin(uMix*3.14159);
 uv.x+=sin(uv.y*14.+uTime*2.)*.02*wave;
 vec2 shift=uVel*.9+normalize(d+1e-5)*ripple*1.6;
 vec3 a=sampleTex(uTex,uv,uImg,shift);
 vec3 b=sampleTex(uTex2,uv,uImg2,shift);
 float m=smoothstep(0.,1.,uMix+(uv.x-.5)*.35*wave);
 gl_FragColor=vec4(mix(a,b,m),1.);}`

function compile(gl,type,src){
 const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s)
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s))
 return s}

export function GlImage({src,alt='',className='',strength=1}){
 const canvasRef=useRef(null),stateRef=useRef(null)
 const [fallback,setFallback]=useState(false)
 const srcRef=useRef(src)

 useEffect(()=>{ /* init once */
  if(reduced()){setFallback(true);return}
  const canvas=canvasRef.current;if(!canvas)return
  let gl
  try{gl=canvas.getContext('webgl',{antialias:false,alpha:false})||canvas.getContext('experimental-webgl')}
  catch{gl=null}
  if(!gl){setFallback(true);return}
  let prog
  try{
   prog=gl.createProgram()
   gl.attachShader(prog,compile(gl,gl.VERTEX_SHADER,VERT))
   gl.attachShader(prog,compile(gl,gl.FRAGMENT_SHADER,FRAG))
   gl.linkProgram(prog)
   if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error('link')
  }catch{setFallback(true);return}
  gl.useProgram(prog)
  const buf=gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER,buf)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
  const loc=gl.getAttribLocation(prog,'p')
  gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
  const U=n=>gl.getUniformLocation(prog,n)
  const uni={tex:U('uTex'),tex2:U('uTex2'),res:U('uRes'),img:U('uImg'),img2:U('uImg2'),
   mouse:U('uMouse'),vel:U('uVel'),hover:U('uHover'),time:U('uTime'),mix:U('uMix'),
   strength:U('uStrength')}
  const mkTex=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
   /* 1x1 warm placeholder until the image lands */
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,
    new Uint8Array([236,234,228,255]));return t}
  const S={gl,uni,tex:mkTex(),tex2:mkTex(),img:[1,1],img2:[1,1],
   mouse:[.5,.5],mouseT:[.5,.5],vel:[0,0],hover:0,hoverT:0,
   mix:0,mixFrom:0,mixStart:0,visible:true,raf:0,dead:false,loaded:false}
  stateRef.current=S
  const upload=(tex,img)=>{gl.bindTexture(gl.TEXTURE_2D,tex)
   gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)}
  S.load=(url,slot)=>{const img=new Image()
   img.onload=()=>{if(S.dead)return
    if(slot===0){upload(S.tex,img);S.img=[img.naturalWidth,img.naturalHeight];S.loaded=true}
    else{upload(S.tex2,img);S.img2=[img.naturalWidth,img.naturalHeight];
     S.mixFrom=0;S.mixStart=performance.now()}}
   img.onerror=()=>{if(!S.loaded)setFallback(true)}
   img.src=url}
  S.load(srcRef.current,0)

  const resize=()=>{const r=canvas.getBoundingClientRect();if(!r.width)return
   const dpr=Math.min(devicePixelRatio||1,1.75)
   canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr)
   gl.viewport(0,0,canvas.width,canvas.height)}
  resize()
  const ro=new ResizeObserver(resize);ro.observe(canvas)
  const io=new IntersectionObserver(([e])=>{S.visible=e.isIntersecting},{threshold:.02})
  io.observe(canvas)

  let lastX=null,lastY=null
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches
  const move=e=>{if(!fine)return
   const r=canvas.getBoundingClientRect();if(!r.width)return
   const x=(e.clientX-r.left)/r.width,y=1-(e.clientY-r.top)/r.height
   if(lastX!==null){
    S.vel[0]+=((e.clientX-lastX)/r.width)*.9
    S.vel[1]+=(-(e.clientY-lastY)/r.height)*.9}
   lastX=e.clientX;lastY=e.clientY
   if(x>=-.15&&x<=1.15&&y>=-.15&&y<=1.15){
    S.mouseT=[Math.min(1,Math.max(0,x)),Math.min(1,Math.max(0,y))];S.hoverT=1}
   else S.hoverT=0}
  addEventListener('pointermove',move,{passive:true})

  const t0=performance.now()
  const frame=now=>{if(S.dead)return
   S.raf=requestAnimationFrame(frame)
   if(!S.visible)return
   /* springs: mouse chases, velocity decays, hover eases */
   S.mouse[0]+=(S.mouseT[0]-S.mouse[0])*.09
   S.mouse[1]+=(S.mouseT[1]-S.mouse[1])*.09
   S.vel[0]*=.88;S.vel[1]*=.88
   const clamp=v=>Math.max(-.06,Math.min(.06,v))
   S.hover+=(S.hoverT-S.hover)*.07
   if(S.mixStart){const k=Math.min(1,(now-S.mixStart)/750)
    S.mix=k*k*(3-2*k)
    if(k>=1){S.mixStart=0;S.mix=0
     const t=S.tex;S.tex=S.tex2;S.tex2=t
     const im=S.img;S.img=S.img2;S.img2=im}}
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,S.tex)
   gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,S.tex2)
   gl.uniform1i(uni.tex,0);gl.uniform1i(uni.tex2,1)
   gl.uniform2f(uni.res,canvas.width,canvas.height)
   gl.uniform2f(uni.img,S.img[0],S.img[1])
   gl.uniform2f(uni.img2,S.img2[0],S.img2[1])
   gl.uniform2f(uni.mouse,S.mouse[0],S.mouse[1])
   gl.uniform2f(uni.vel,clamp(S.vel[0]),clamp(S.vel[1]))
   gl.uniform1f(uni.hover,Math.max(S.hover,.14))
   gl.uniform1f(uni.time,(now-t0)/1000)
   gl.uniform1f(uni.mix,S.mix)
   gl.uniform1f(uni.strength,strength)
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  S.raf=requestAnimationFrame(frame)
  return ()=>{S.dead=true;cancelAnimationFrame(S.raf)
   removeEventListener('pointermove',move);ro.disconnect();io.disconnect()
   gl.getExtension('WEBGL_lose_context')?.loseContext()}
 },[])

 useEffect(()=>{ /* src change: load into slot 2, shader mixes */
  if(srcRef.current===src)return
  srcRef.current=src
  stateRef.current?.load(src,1)
 },[src])

 if(fallback)return <img src={src} alt={alt} className={className}/>
 return <canvas ref={canvasRef} className={'gl-img '+className} role="img" aria-label={alt}/>
}
