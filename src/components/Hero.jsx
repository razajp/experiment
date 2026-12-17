import React,{useEffect,useRef} from 'react'
import {motion} from 'framer-motion'
import {Split,FillButton,CountUp,reduced,Arrow} from './widgets.jsx'
const FRAG=`precision highp float;uniform vec2 uRes;uniform float uT;uniform vec2 uM;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 uv=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);
 vec2 m=uM-.5;float d=length(uv-vec2(.44,.20)-m*.14);
 float n=noise(uv*2.6+uT*.07)+.55*noise(uv*5.2-uT*.05);
 float orb=smoothstep(.55,.10,d+n*.14);
 float ring=smoothstep(.028,.0,abs(d-.46-n*.05));
 vec3 bg=vec3(.980,.976,.965);
 vec3 col=mix(bg,vec3(.91,.28,.12),orb*.38);
 col=mix(col,vec3(.04,.04,.04),ring*.32);
 col=mix(col,vec3(1.,.72,.42),smoothstep(.3,.0,d)*.28);
 float grain=hash(gl_FragCoord.xy+uT)*.035;col-=grain;
 gl_FragColor=vec4(col,1.);}`
function CanvasVisual(){
 const ref=useRef(null)
 useEffect(()=>{const cv=ref.current;if(!cv||reduced())return
  const gl=cv.getContext('webgl',{antialias:false});if(!gl)return
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
  const pr=gl.createProgram()
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'))
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(pr);gl.useProgram(pr)
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
  const uRes=gl.getUniformLocation(pr,'uRes'),uT=gl.getUniformLocation(pr,'uT'),uM=gl.getUniformLocation(pr,'uM')
  let mx=.5,my=.5,tx=.5,ty=.5,raf,visible=true
  const resize=()=>{const dpr=Math.min(1.5,devicePixelRatio||1),r=cv.getBoundingClientRect()
   cv.width=r.width*dpr;cv.height=r.height*dpr;gl.viewport(0,0,cv.width,cv.height)}
  resize();addEventListener('resize',resize)
  const move=e=>{tx=e.clientX/innerWidth;ty=1-e.clientY/innerHeight}
  addEventListener('mousemove',move)
  const io=new IntersectionObserver(([e])=>visible=e.isIntersecting);io.observe(cv)
  const t0=performance.now()
  const loop=t=>{raf=requestAnimationFrame(loop);if(!visible)return
   mx+=(tx-mx)*.05;my+=(ty-my)*.05
   gl.uniform2f(uRes,cv.width,cv.height);gl.uniform1f(uT,(t-t0)/1000);gl.uniform2f(uM,mx,my)
   gl.drawArrays(gl.TRIANGLES,0,3)}
  raf=requestAnimationFrame(loop)
  return ()=>{cancelAnimationFrame(raf);io.disconnect();removeEventListener('resize',resize);removeEventListener('mousemove',move)}},[])
 return <canvas ref={ref} className="hero-canvas" aria-hidden="true"/>}
const stats=[[150,'+','Projects delivered'],[8,'yrs','Experience'],[98,'%','Client satisfaction'],[12,'','Design Awards']]
export default function Hero({ready}){
 return <section className="hero" id="top">
  <CanvasVisual/><span className="hero-ghost" aria-hidden="true">S</span>
  <div className="hero-inner">
   <motion.p className="badge" initial={{opacity:0,y:16}} animate={ready?{opacity:1,y:0}:{}} transition={{delay:.15,duration:.7}}>
    <i className="dot-live"/> Available for new projects</motion.p>
   <h1 className="hero-h">
    <Split text="Digital solutions" ready={ready} delay={.25}/><br/>
    <motion.span style={{display:'inline-block'}} initial={{opacity:0,y:34,filter:'blur(8px)'}} animate={ready?{opacity:1,y:0,filter:'blur(0px)'}:{}} transition={{delay:.5,duration:.95,ease:[.22,1,.36,1]}}>
     <em className="serif-grey">that spark</em>{' '}
     <span className="growth-wrap">growth<svg className="growth-line" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
      <motion.path d="M2 9 Q 50 2 98 8" fill="none" stroke="#E8481F" strokeWidth="4" strokeLinecap="round"
       initial={{pathLength:0}} animate={ready?{pathLength:1}:{}} transition={{delay:1.15,duration:.8,ease:'easeOut'}}/></svg></span>
    </motion.span>
   </h1>
   <motion.p className="hero-sub" initial={{opacity:0,y:24}} animate={ready?{opacity:1,y:0}:{}} transition={{delay:.8,duration:.8}}>
    We partner with ambitious brands to create exceptional digital experiences through strategy, design, and technology.</motion.p>
   <motion.div className="hero-ctas" initial={{opacity:0,y:24}} animate={ready?{opacity:1,y:0}:{}} transition={{delay:.95,duration:.8}}>
    <FillButton href="#contact">Start a project <Arrow/></FillButton>
    <FillButton href="#work" variant="ghost">Watch showreel</FillButton>
   </motion.div>
   <motion.dl className="hero-stats" initial={{opacity:0}} animate={ready?{opacity:1}:{}} transition={{delay:1.15,duration:.9}}>
    {stats.map(([n,s,l])=><div key={l}><dt><CountUp to={n} suffix={s}/></dt><dd>{l}</dd></div>)}
   </motion.dl>
   <motion.p className="hero-scroll" aria-hidden="true" initial={{opacity:0}} animate={ready?{opacity:1}:{}} transition={{delay:1.5,duration:.8}}><i/>Scroll</motion.p>
  </div>
  <div className="marquee" aria-hidden="true"><div className="marquee-track">
   {[0,1].map(k=><span key={k}>ERP — GARMENT SYSTEMS — WEB APPS — AI AUTOMATION — ECOMMERCE — POS —&nbsp;</span>)}
  </div></div>
 </section>}
