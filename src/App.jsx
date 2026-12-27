import React,{useEffect,useMemo,useRef,useState} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {motion,AnimatePresence,useScroll,useTransform,useMotionValue,useSpring} from 'framer-motion'
import {services,projects,team,processSteps} from './data.js'
import {FillButton,Arrow,reduced,liquidProps} from './components/widgets.jsx'
import {GlImage} from './components/gl.jsx'

gsap.registerPlugin(ScrollTrigger)
const EASE=[.22,1,.36,1]
const pad=n=>String(n).padStart(2,'0')

function Clock(){
 const [t,setT]=useState('')
 useEffect(()=>{
  const f=()=>setT(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date()))
  f();const i=setInterval(f,1000);return ()=>clearInterval(i)
 },[])
 return <span className="clock">KHI {t} PKT</span>
}

/* Loader, professional, restrained: one centre progress line
   spanning the shared grid, one big counter on the grid's
   bottom-right. Click-to-skip is the only interaction; the
   columns are the reveal, same beat as the hero entrance. */
function Loader({onDone}){
 const skip=reduced()
 const [count,setCount]=useState(skip?100:0)
 const [lift,setLift]=useState(skip)
 const [gone,setGone]=useState(skip)
 /* reveal columns: half up, half down, order reshuffled every load */
 const cols=useMemo(()=>{
  const dirs=[-1,-1,-1,1,1,1]
  for(let i=dirs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[dirs[i],dirs[j]]=[dirs[j],dirs[i]]}
  const order=[0,1,2,3,4,5]
  for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  return dirs.map((d,i)=>({d,delay:order[i]*.055}))
 },[])
 const doneRef=useRef(false)
 const finish=()=>{
  if(doneRef.current)return
  doneRef.current=true
  setCount(100);setLift(true);onDone()
  setTimeout(()=>setGone(true),1500)
 }
 useEffect(()=>{
  if(skip){onDone();return}
  let raf
  const t0=performance.now(),DUR=1350
  const tick=t=>{
   const k=Math.max(0,Math.min(1,(t-t0)/DUR))
   setCount(Math.round(100*(1-Math.pow(1-k,3))))
   if(k<1)raf=requestAnimationFrame(tick)
  }
  raf=requestAnimationFrame(tick)
  const timer=setTimeout(finish,1650)
  return ()=>{cancelAnimationFrame(raf);clearTimeout(timer)}
 },[])
 if(gone)return null
 return <div className="loader" aria-hidden="true" onClick={finish}>
  <div className={'loader-cols'+(lift?' lifting':'')}>{cols.map((c,i)=>
   <motion.span key={i} className="loader-col" style={{'--gd':c.delay+'s'}}
    initial={{y:'0%'}}
    animate={{y:lift?(c.d*101)+'%':'0%'}}
    transition={lift?{duration:.95,delay:c.delay,ease:[.76,0,.24,1]}:{duration:0}}>
    <i className="col-solid"/><i className="col-soft"/>
   </motion.span>)}</div>
  <motion.div className="loader-in"
   animate={{opacity:lift?0:1,y:lift?-14:0}}
   transition={lift?{duration:.4,ease:[.76,0,.24,1]}:{duration:0}}>
   <header className="loader-top">
    <img className="loader-logo" src={`${import.meta.env.BASE_URL}images/spark-pair6.png`} alt="SparkPair logo"/>
   </header>
   <div className="loader-centre">
    <div className="loader-line-meta"><span>LOADING</span><span>DIGITAL AGENCY</span></div>
    <div className="loader-line"><i style={{width:count+'%'}}/></div>
   </div>
   <footer className="loader-bottom">
    <span className="loader-count">{count}<i>%</i></span>
   </footer>
  </motion.div>
 </div>
}

/* BytesPlatform menu mechanics: pill pair, dots morph to X,
   ellipse reveal from the corner, per-letter roll, sub-lists. */
function Roll({text}){
 return <span className="roll" aria-label={text}>{text.split('').map((c,i)=>
  <span className="roll-c" key={i} style={{'--d':(i*16)+'ms'}}>
   <span>{c===' '?'\u00a0':c}</span><span>{c===' '?'\u00a0':c}</span>
  </span>)}</span>
}
function Menu({open,setOpen}){
 const [view,setView]=useState('main')
 useEffect(()=>{
  if(open)setView('main')
  const esc=e=>{if(e.key==='Escape')setOpen(false)}
  addEventListener('keydown',esc)
  return ()=>removeEventListener('keydown',esc)
 },[open])
 const go=href=>{
  setOpen(false)
  requestAnimationFrame(()=>{
   const el=document.querySelector(href)
   if(!el)return
   if(window.__sparkLenis)window.__sparkLenis.scrollTo(el,{offset:-64,duration:1.3})
   else el.scrollIntoView({behavior:'smooth'})
  })
 }
 const main=[['Home','#top'],['Approach','#approach'],['Services','#services'],['Work','#work'],['Studio','#studio'],['Contact','#contact']]
 return <AnimatePresence>{open&&<motion.div className="menu" role="dialog" aria-modal="true" aria-label="Menu"
   initial={{clipPath:'ellipse(0% 0% at 100% 0%)'}}
   animate={{clipPath:'ellipse(145% 145% at 100% 0%)'}}
   exit={{clipPath:'ellipse(0% 0% at 100% 0%)'}}
   transition={{duration:.6,ease:[.65,0,.35,1]}}>
  <div className="menu-in">
   <p className="menu-label">{view==='main'?'Navigation':view==='services'?'Services 01 to 08':'Work P.01 to P.10'}</p>
   <AnimatePresence mode="wait">
    {view==='main'&&<motion.nav key="m" className="menu-links"
      initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-60}}
      transition={{duration:.45,ease:EASE}}>
     {main.map(([label,href])=><button key={label} onClick={()=>go(href)}><Roll text={label}/><Arrow/></button>)}
     <div className="menu-subnav">
      <button onClick={()=>setView('services')}>All services <span>08 →</span></button>
      <button onClick={()=>setView('work')}>All work <span>10 →</span></button>
     </div>
    </motion.nav>}
    {view!=='main'&&<motion.nav key={view} className="menu-links small"
      initial={{opacity:0,x:60}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}}
      transition={{duration:.45,ease:EASE}}>
     <button className="menu-back" onClick={()=>setView('main')}>← Back</button>
     {(view==='services'
       ?services.map(s=>[s.n+'  '+s.t,'#services'])
       :projects.map((p,i)=>['P.'+pad(i+1)+'  '+p.name,'#work']))
      .map(([label,href])=><button key={label} onClick={()=>go(href)}><Roll text={label}/><Arrow/></button>)}
    </motion.nav>}
   </AnimatePresence>
   <aside className="menu-meta">
    <p className="menu-tag">Hard work behind the screen, <em>easy for users.</em></p>
    <a href="mailto:hello@sparkpair.dev">hello@sparkpair.dev</a>
    <a href="tel:+923165825495">+92 316 5825495</a>
    <span>Working worldwide</span>
    <Clock/>
   </aside>
  </div>
 </motion.div>}</AnimatePresence>
}
function TopBar({ready}){
 const [scrolled,setScrolled]=useState(false)
 const [open,setOpen]=useState(false)
 const [active,setActive]=useState('')
 useEffect(()=>{
  const f=()=>setScrolled(scrollY>40)
  f();addEventListener('scroll',f,{passive:true})
  return ()=>removeEventListener('scroll',f)
 },[])
 useEffect(()=>{
  const ids=['services','work','studio','contact']
  const io=new IntersectionObserver(es=>{
   es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)})
  },{rootMargin:'-38% 0px -52% 0px'})
  ids.forEach(id=>{const el=document.getElementById(id);if(el)io.observe(el)})
  return ()=>io.disconnect()
 },[])
 useEffect(()=>{
  document.body.style.overflow=open?'hidden':''
  if(window.__sparkLenis){open?window.__sparkLenis.stop():window.__sparkLenis.start()}
 },[open])
 return <>
  <motion.header className={'topbar'+(scrolled&&!open?' scrolled':'')+(open?' menu-open':'')}
   initial={reduced()?false:{y:-28,opacity:0}}
   animate={ready?{y:0,opacity:1}:{}}
   transition={{delay:.35,duration:.95,ease:EASE}}>
   <a href="#top" className="brand" aria-label="SparkPair home" onClick={()=>setOpen(false)}>
    <img src={`${import.meta.env.BASE_URL}images/spark-pair6.png`} alt="SparkPair logo"/>
   </a>
   <nav className="topbar-nav" aria-label="Sections">
    {[['Services','#services'],['Work','#work'],['Studio','#studio'],['Contact','#contact']].map(([l,h])=>
     <a key={l} href={h} className={active===h.slice(1)?'on':''}
      aria-current={active===h.slice(1)?'true':undefined}
      onClick={()=>setOpen(false)}>{l}</a>)}
   </nav>
   <div className="topbar-right">
    <a className="pill pill-dark liquid" href="#contact" {...liquidProps} onClick={()=>setOpen(false)}>
     <span className="btn-label"><Roll text="Start a project"/><i className="dot"/></span>
    </a>
    <button className={'pill pill-menu liquid'+(open?' open':'')} {...liquidProps} aria-expanded={open}
     aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>
     <Roll key={open?'close':'menu'} text={open?'Close':'Menu'}/><i className="dots"><b/><b/></i>
    </button>
   </div>
  </motion.header>
  <Menu open={open} setOpen={setOpen}/>
 </>
}

/* Hero, digital agency, services first. One positioning line,
   one short pitch, two clear actions, and a quiet 01-04 service
   index. No product screenshots, tabs or stats competing here;
   work lives in its own section below. */
const heroServices=[
 ['01','Websites'],
 ['02','Web & Mobile Apps'],
 ['03','Ecommerce'],
 ['04','AI & Automation'],
]
/* GLSL hero object: a noisy, broken disc that settles into
   one clean ring. Complex on the outside, simple at the core.
   Flat ink and orange bands only, no gradient or glow. The
   cursor bends it and speed tears it for a moment, then it
   settles again. Static fallback without WebGL. */
const HERO_VERT=`attribute vec2 p;varying vec2 vUv;
void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`
const HERO_FRAG=`precision highp float;
varying vec2 vUv;
uniform vec2 uRes,uMouse,uVel;
uniform float uTime,uHover;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
            mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;
 for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+11.7;a*=.5;}return v;}
void main(){
 vec2 uv=vUv*2.-1.;
 uv.x*=uRes.x/uRes.y;
 vec2 m=uMouse*2.-1.;m.x*=uRes.x/uRes.y;
 float md=length(uv-m);
 float pull=exp(-md*md*2.4)*uHover;
 /* cursor bends the field, speed tears it sideways */
 vec2 p=uv+(uv-m)*pull*.16;
 p.x+=uVel.x*exp(-md*1.6)*.55;
 p.y+=uVel.y*exp(-md*1.6)*.35;
 float t=uTime*.12;
 float n=fbm(p*2.6+vec2(t,-t*.7));
 float r=length(p);
 /* broken outer edge, clean inner ring */
 float edge=.78+(n-.5)*.34;
 float disc=smoothstep(edge,edge-.015,r);
 float ring=smoothstep(.035,.02,abs(r-.46-(n-.5)*.05));
 float core=smoothstep(.13,.115,r);
 /* flat stepped bands from the noise, never a smooth wash */
 float band=floor(n*5.)/5.;
 vec3 ink=vec3(.067,.067,.063);
 vec3 orange=vec3(.91,.28,.12);
 vec3 col=mix(ink,orange,step(.72,band));
 col=mix(col,ink,step(band,.34));
 /* thin cut lines through the disc, shifted by speed */
 float cuts=step(.965,fract(p.y*14.+uVel.x*2.));
 col=mix(col,vec3(.98,.976,.965),cuts*.85);
 col=mix(col,orange,ring);
 col=mix(col,vec3(.98,.976,.965),core);
 float a=disc*.96;
 if(a<.01)discard;
 gl_FragColor=vec4(col,a);
}`
function HeroGl({pointer}){
 const ref=useRef(null)
 const [fallback,setFallback]=useState(false)
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return
  let gl
  try{gl=canvas.getContext('webgl',{antialias:true,alpha:true})}
  catch{gl=null}
  if(!gl){setFallback(true);return}
  const compile=(type,src)=>{const sh=gl.createShader(type)
   gl.shaderSource(sh,src);gl.compileShader(sh)
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error('shader')
   return sh}
  let prog
  try{
   prog=gl.createProgram()
   gl.attachShader(prog,compile(gl.VERTEX_SHADER,HERO_VERT))
   gl.attachShader(prog,compile(gl.FRAGMENT_SHADER,HERO_FRAG))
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
  const uni={res:U('uRes'),mouse:U('uMouse'),vel:U('uVel'),time:U('uTime'),hover:U('uHover')}
  let raf=0,visible=true,dead=false
  let mouse=[.5,.5],mouseT=[.5,.5],vel=[0,0],hover=0,last=null
  const resize=()=>{
   const r=canvas.getBoundingClientRect();if(!r.width)return
   const dpr=Math.min(devicePixelRatio||1,1.75)
   canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr)
   gl.viewport(0,0,canvas.width,canvas.height)
  }
  resize()
  const ro=new ResizeObserver(resize);ro.observe(canvas)
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting},{threshold:.02})
  io.observe(canvas)
  const t0=performance.now()
  const frame=now=>{
   if(dead)return
   raf=requestAnimationFrame(frame)
   if(!visible)return
   const p=pointer.current,r=canvas.getBoundingClientRect()
   if(p.active&&r.width){
    const x=(p.x-r.left)/r.width,y=1-(p.y-r.top)/r.height
    if(last){
     vel[0]+=((p.x-last[0])/r.width)*.5
     vel[1]+=(-(p.y-last[1])/r.height)*.5
    }
    last=[p.x,p.y]
    mouseT=[Math.min(1.2,Math.max(-.2,x)),Math.min(1.2,Math.max(-.2,y))]
   }else last=null
   mouse[0]+=(mouseT[0]-mouse[0])*.07
   mouse[1]+=(mouseT[1]-mouse[1])*.07
   vel[0]*=.9;vel[1]*=.9
   hover+=((p.active?1:0)-hover)*.06
   const clamp=v=>Math.max(-.09,Math.min(.09,v))
   gl.uniform2f(uni.res,canvas.width,canvas.height)
   gl.uniform2f(uni.mouse,mouse[0],mouse[1])
   gl.uniform2f(uni.vel,clamp(vel[0]),clamp(vel[1]))
   gl.uniform1f(uni.time,(now-t0)/1000)
   gl.uniform1f(uni.hover,hover)
   gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
  }
  if(reduced()){frame(t0+4000);cancelAnimationFrame(raf)}
  else raf=requestAnimationFrame(frame)
  return ()=>{dead=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect()
   gl.getExtension('WEBGL_lose_context')?.loseContext()}
 },[])
 if(fallback)return <div className="hero-gl-fallback" aria-hidden="true"><i/></div>
 return <canvas ref={ref} className="hero-gl" aria-hidden="true"/>
}
function Hero({ready}){
 /* very subtle pointer depth on the headline only, a few px,
    springed, so the type feels alive without ever confusing */
 const mx=useMotionValue(0),my=useMotionValue(0)
 const hx=useSpring(mx,{stiffness:45,damping:16})
 const hy=useSpring(my,{stiffness:45,damping:16})
 const pointer=useRef({x:-9999,y:-9999,active:false})
 const heroRef=useRef(null)
 const {scrollYProgress:heroScroll}=useScroll({target:heroRef,offset:['start start','end start']})
 const glY=useTransform(heroScroll,[0,1],[0,reduced()?0:72])
 const glOpacity=useTransform(heroScroll,[0,1],[1,reduced()?1:.35])
 const onMove=e=>{
  pointer.current={x:e.clientX,y:e.clientY,active:true}
  if(reduced()||!matchMedia('(hover:hover) and (pointer:fine)').matches)return
  mx.set((e.clientX/innerWidth-.5)*8)
  my.set((e.clientY/innerHeight-.5)*5)
 }
 const fade=delay=>({
  initial:reduced()?false:{opacity:0,y:26},
  animate:ready?{opacity:1,y:0}:{},
  transition:{duration:.9,delay,ease:EASE},
 })
 const line=delay=>({
  initial:reduced()?false:{y:'114%',rotate:1.6},
  animate:ready?{y:'0%',rotate:0}:{},
  transition:{duration:1.05,delay,ease:EASE},
 })
 return <section className="hero" id="top" ref={heroRef} onPointerMove={onMove}
  onPointerLeave={()=>{mx.set(0);my.set(0);pointer.current.active=false}}>
  <motion.div className="hero-gl-parallax" style={{y:glY,opacity:glOpacity}} aria-hidden="true"><HeroGl pointer={pointer}/></motion.div>
  <div className="wrap hero-in">
   <motion.p className="hero-eyebrow" {...fade(.34)}>
    <i/>Digital agency · Working worldwide
   </motion.p>
   <motion.h1 className="hero-title" style={{x:hx,y:hy}}
    aria-label="Complex engineering, made simple to use.">
    <span className="hero-line" aria-hidden="true"><motion.span {...line(.46)}>Complex engineering,</motion.span></span>
    <span className="hero-line" aria-hidden="true"><motion.span {...line(.59)}>made <span className="hero-accent">simple</span></motion.span></span>
    <span className="hero-line" aria-hidden="true"><motion.span {...line(.72)}>to use.</motion.span></span>
   </motion.h1>
   <div className="hero-row">
    <motion.p className="hero-sub" {...fade(1)}>
     SparkPair is a digital agency. We build websites, web apps,
     mobile apps, online stores and smart business systems.
     The work behind the screen can be hard. Using it should feel easy.
    </motion.p>
    <motion.div className="hero-cta" {...fade(1.1)}>
     <div className="hero-cta-row">
      <FillButton href="#contact" variant="accent" magnetic>Start a project <Arrow/></FillButton>
      <FillButton href="#services" variant="ghost" magnetic>Explore services</FillButton>
     </div>
     <p className="hero-available"><i/>Available for new projects</p>
    </motion.div>
   </div>
   <nav className="hero-index" aria-label="Our services">
    {heroServices.map(([n,t],i)=>
     <motion.a key={n} href="#services" className="hero-index-row" {...fade(1.22+i*.09)}>
      <span className="hero-index-n">{n}</span>
      <span className="hero-index-t">{t}</span>
      <Arrow/>
     </motion.a>)}
   </nav>
  </div>
 </section>
}

function Manifesto(){
 const text='A simple product still needs strong work behind it. We handle the data, steps, connections and automation, so your users get one clear and modern experience.'
 const hot=new Set(['simple','experience'])
 return <section className="manifesto">
  <div className="wrap">
   <p className="sec-tag" data-reveal><span>00</span> Our approach</p>
   <p className="manifesto-text" data-parallax="20" aria-label={text}>
    {text.split(' ').map((w,i)=><span key={i} aria-hidden="true"
      className={'m-word'+(hot.has(w.replace(/[^a-z]/gi,''))?' hot':'')}>{w} </span>)}
   </p>
  </div>
 </section>
}

function SectionHead({no,title,note,light}){
 return <div className={'sec-head'+(light?' light':'')}>
  <p className="sec-tag" data-reveal><span>{no}</span>{note&&<em>{note}</em>}</p>
  <h2 data-mask><span>{title}</span></h2>
 </div>
}

/* Signature, anatomy-style: the object is the explanation. A lot
   card travels a drawn production line; the readout beside it is
   the record the system keeps at that stage. */
const stages=[
 {name:'Understand',status:'Needs are clear',
  d:'We first learn who will use the product, how they work, what data they need and which tools must connect.',
  fields:[['USERS','UNDERSTOOD'],['WORK STEPS','WRITTEN DOWN'],['RISKS','CLEAR']]},
 {name:'Design',status:'Easy to use',
  d:'We turn hard needs into clear steps and modern screens. People should understand it without a manual.',
  fields:[['USER FLOW','CLEAR STEPS'],['SCREENS','MODERN DESIGN'],['LEARNING TIME','VERY LOW']]},
 {name:'Build',status:'Building now',
  d:'We build the website, app, server and connections as one product. It stays fast, safe and ready to grow.',
  fields:[['SCREENS','ALL DEVICES'],['SERVER','READY TO GROW'],['TOOLS','CONNECTED']]},
 {name:'Automate',status:'Tools connected',
  d:'Smart rules, alerts, AI and other tools do repeated work in the background, so your team saves time.',
  fields:[['AUTOMATION','ON'],['AI','USED WHERE HELPFUL'],['MANUAL WORK','LESS']]},
 {name:'Launch',status:'Ready to use',
  d:'We track results, support your team and keep making the product faster and more useful.',
  fields:[['RESULTS','TRACKED'],['SUPPORT','ONGOING'],['NEXT STEPS','PLANNED']]},
]
function Floor(){
 const [active,setActive]=useState(0)
 const [paused,setPaused]=useState(false)
 useEffect(()=>{
  if(reduced()||paused)return
  const i=setInterval(()=>setActive(v=>(v+1)%stages.length),3200)
  return ()=>clearInterval(i)
 },[paused])
 const s=stages[active]
 return <section className="chapter floor" id="approach">
  <div className="wrap">
   <SectionHead no="01" note="How we work. Tap a step"
    title={<>Hard work, <em>made easy.</em></>}/>
   <div className="floor-board"
    onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
    <div className="floor-main">
     <svg className="floor-svg" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
      <path className="thread-bg" d="M40 160 C 220 40, 340 200, 500 110 S 780 30, 960 130"/>
      <motion.path className="thread" d="M40 160 C 220 40, 340 200, 500 110 S 780 30, 960 130"
       initial={{pathLength:0}} whileInView={{pathLength:1}}
       viewport={{once:true,margin:'-80px'}} transition={{duration:1.8,ease:'easeInOut'}}/>
     </svg>
     <motion.div className="lot-card" animate={{left:(4+active*23)+'%'}}
      transition={{type:'spring',stiffness:120,damping:18}}>
      <span>YOUR PRODUCT</span><strong>{s.status}</strong>
     </motion.div>
     <div className="floor-nodes">
      {stages.map((st,i)=><button key={st.name}
        className={'node'+(i===active?' on':'')+(i<active?' done':'')}
        aria-pressed={i===active} onClick={()=>setActive(i)}>
       <i/><span>{pad(i+1)}</span><strong>{st.name}</strong>
      </button>)}
     </div>
     <AnimatePresence mode="wait">
      <motion.p className="floor-detail" key={active}
       initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}
       transition={{duration:.4,ease:EASE}}>
       <strong>{s.name}.</strong> {s.d}
      </motion.p>
     </AnimatePresence>
    </div>
    <aside className="floor-readout" aria-live="polite">
     <p className="readout-head"><span>Behind the screen</span><b>{pad(active+1)} / {pad(stages.length)}</b></p>
     <AnimatePresence mode="wait">
      <motion.dl key={active} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}
       exit={{opacity:0,y:-8}} transition={{duration:.35,ease:EASE}}>
       {s.fields.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </motion.dl>
     </AnimatePresence>
     <p className="readout-foot">One connected product. Strong inside, easy on screen.</p>
    </aside>
   </div>
  </div>
 </section>
}

function Services(){
 const [open,setOpen]=useState(2)
 return <section className="chapter dark" id="services">
  <div className="wrap">
   <SectionHead no="02" note="Eight services, one team" light
    title={<>Our <em>services</em></>}/>
   <p className="chapter-lede light" data-parallax="16">We plan, design, build, automate and support digital products. Open a service to learn more.</p>
   <div className="acc">
    {services.map((s,i)=>{
     const on=open===i
     return <div className={'acc-row'+(on?' on':'')} key={s.n}>
      <button className="acc-head" aria-expanded={on} onClick={()=>setOpen(on?-1:i)}>
       <span className="acc-n">{s.n}</span>
       <span className="acc-t">{s.t}</span>
       <span className="acc-tags">{s.tags.join(' · ')}</span>
       <span className="acc-plus">{on?'−':'+'}</span>
      </button>
      <AnimatePresence initial={false}>
       {on&&<motion.div className="acc-body"
         initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}}
         exit={{height:0,opacity:0}} transition={{duration:.5,ease:EASE}}>
        <h3 className="acc-h">{s.t} services</h3><p>{s.d}</p>
        <ul className="chips dark-chips">{s.tags.map(t=><li key={t}>{t}</li>)}</ul>
        <a className="acc-link" href="#contact">Ask about {s.t.toLowerCase()} <Arrow/></a>
       </motion.div>}
      </AnimatePresence>
     </div>
    })}
   </div>
  </div>
 </section>
}

/* Surya index: P.01 rows, a GLSL preview rides the pointer,
   a tap opens the work details, screens and features. */
function ProjectDetail({p}){
 const [shot,setShot]=useState(0)
 const gallery=[p.cover,...p.shots]
 return <div className="index-detail">
  <div className="detail-stage">
   <GlImage src={gallery[shot]} alt={p.name+', '+p.cat+' screenshot'} className="detail-gl"/>
   <div className="detail-thumbs">
    {gallery.map((g,i)=><button key={g} aria-label={'Show '+p.name+' screenshot '+(i+1)}
      aria-pressed={i===shot} className={i===shot?'on':''} onClick={()=>setShot(i)}>
     <img src={g} alt={p.name+' screen preview '+(i+1)}/></button>)}
   </div>
  </div>
  <div className="detail-copy">
   <h3 className="detail-cat">{p.name}: {p.cat}</h3>
   <p>{p.about}</p>
   <ul className="ticks">{p.deliver.map(d=><li key={d}>{d}</li>)}</ul>
   <ul className="chips">{p.stack.map(t=><li key={t}>{t}</li>)}</ul>
  </div>
 </div>
}
function Work(){
 const [hover,setHover]=useState(null)
 const [last,setLast]=useState(0)
 const [open,setOpen]=useState(0)
 const box=useRef(null)
 const mx=useMotionValue(0),my=useMotionValue(0)
 const sx=useSpring(mx,{stiffness:220,damping:26,mass:.5})
 const sy=useSpring(my,{stiffness:220,damping:26,mass:.5})
 const move=e=>{
  const r=box.current.getBoundingClientRect()
  mx.set(e.clientX-r.left);my.set(e.clientY-r.top)
 }
 return <section className="chapter" id="work">
  <div className="wrap">
   <SectionHead no="03" note="Selected work P.01 to P.10"
    title={<>Selected <em>work</em></>}/>
   <p className="chapter-lede" data-parallax="16">See some products we have built. Hover to preview. Tap a row to see screens, features and tools used.</p>
   <div className="index" ref={box} onMouseMove={move} onMouseLeave={()=>setHover(null)}>
    <motion.div className="index-preview" style={{x:sx,y:sy}} aria-hidden="true"
     animate={{opacity:hover===null?0:1,scale:hover===null?.9:1}}
     transition={{duration:.35,ease:EASE}}>
     <GlImage src={projects[hover??last].cover} alt="" className="preview-gl" strength={1.1}/>
     <span>P.{pad((hover??last)+1)}: {projects[hover??last].name}</span>
    </motion.div>
    {projects.map((p,i)=><div className={'index-row'+(open===i?' on':'')} key={p.slug}>
     <button className="index-head" aria-expanded={open===i}
      onMouseEnter={()=>{if(matchMedia('(hover:hover)').matches){setHover(i);setLast(i)}}}
      onClick={()=>setOpen(open===i?-1:i)}>
      <span className="index-code">P.{pad(i+1)}</span>
      <span className="index-name">{p.name}</span>
      <span className="index-cat">{p.cat}</span>
      <span className="index-metric">{p.metric}</span>
      <Arrow/>
     </button>
     <AnimatePresence initial={false}>
      {open===i&&<motion.div className="index-body"
        initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}}
        exit={{height:0,opacity:0}} transition={{duration:.55,ease:EASE}}>
       <ProjectDetail p={p}/>
      </motion.div>}
     </AnimatePresence>
    </div>)}
   </div>
  </div>
 </section>
}

function Studio(){
 const [open,setOpen]=useState(null)
 return <section className="chapter" id="studio">
  <div className="wrap">
   <SectionHead no="04" note="Meet the founders"
    title={<>Meet our <em>team</em></>}/>
   <p className="chapter-lede" data-parallax="16">You talk to the same people who build your product. Here is how we work:</p>
  </div>
  <div className="process-pin">
   <div className="process-track">
    {processSteps.map(s=><article key={s.n}>
     <span className="process-n">{s.n}</span>
     <h3>{s.t}</h3><h3 className="acc-h">{s.t} services</h3><p>{s.d}</p>
    </article>)}
    <article className="process-end">
     <span className="process-n">06</span>
     <h3>Your product could be next.</h3>
     <a href="#contact">Start a project <Arrow/></a>
    </article>
   </div>
  </div>
  <div className="wrap">
   <div className="team">
    {team.map((m,i)=><article className="member" key={m.name}>
     <button className="member-photo" aria-expanded={open===i}
      onClick={()=>setOpen(open===i?null:i)}>
      <img src={m.photo} alt={m.name+', '+m.role+' at SparkPair'}/>
      <span>{open===i?'Close bio':'Read bio'} <Arrow/></span>
     </button>
     <div className="member-head">
      <h3>{m.name}</h3>
      <span className="member-idx">{pad(i+1)} / {pad(team.length)}</span>
     </div>
     <p className="member-role">{m.role}</p>
     <AnimatePresence initial={false}>
      {open===i&&<motion.div className="member-bio"
        initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}}
        exit={{height:0,opacity:0}} transition={{duration:.5,ease:EASE}}>
       <p>{m.bio}</p>
       <ul className="chips">{m.expertise.map(e=><li key={e}>{e}</li>)}</ul>
       <ul className="ticks">{m.achievements.map(a=><li key={a}>{a}</li>)}</ul>
      </motion.div>}
     </AnimatePresence>
    </article>)}
   </div>
  </div>
 </section>
}

const faqs=[
 ['What does SparkPair build?','We build websites, web apps, mobile apps, online stores, business systems and AI automation. We also design clear screens that are easy to use.'],
 ['Can you make a complex system easy to use?','Yes. That is our main work. We handle the hard parts behind the screen, such as data, user roles, reports and tool connections. Your team gets clear steps and simple screens.'],
 ['Do you work with clients in other countries?','Yes. We work with clients around the world. We use clear online meetings, weekly updates and simple words, so you always know what is happening.'],
 ['Can you improve our current website or software?','Yes. We can review your current product, fix slow or confusing parts, add new features and connect it with other tools.'],
 ['Do you help after launch?','Yes. We provide support, speed and SEO help, analytics and new features after launch, so your product keeps getting better.'],
]
function Faq(){
 const [open,setOpen]=useState(0)
 return <section className="chapter faq" id="faq">
  <div className="wrap">
   <SectionHead no="05" note="Common questions"
    title={<>Questions, <em>answered.</em></>}/>
   <div className="faq-list">
    {faqs.map(([q,a],i)=>{
     const on=open===i
     return <div key={q} className={'faq-item'+(on?' on':'')}>
      <button className="faq-head" aria-expanded={on}
       onClick={()=>setOpen(on?-1:i)}>
       <h3>{q}</h3><span aria-hidden="true">+</span>
      </button>
      <AnimatePresence initial={false}>
       {on&&<motion.div className="faq-body"
         initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}}
         exit={{height:0,opacity:0}}
         transition={{duration:reduced()?0:.45,ease:EASE}}>
        <p>{a}</p>
       </motion.div>}
      </AnimatePresence>
     </div>
    })}
   </div>
  </div>
 </section>
}

function Contact(){
 const [need,setNeed]=useState('Websites')
 const [name,setName]=useState('')
 const [msg,setMsg]=useState('')
 const href='mailto:hello@sparkpair.dev?subject='+encodeURIComponent('New project: '+need)+
  '&body='+encodeURIComponent('Hello SparkPair,\n\nI need: '+need+'\n'+
   (name?'Name / business: '+name+'\n':'')+(msg?'\n'+msg+'\n':'')+'\nSent from sparkpair.dev')
 return <section className="chapter dark contact" id="contact">
  <div className="wrap">
   <p className="sec-tag light" data-reveal><span>06</span><em>Start your project</em></p>
   <h2 className="contact-title" data-mask data-parallax="24">
    <span>LET'S <em>talk</em><span className="contact-arrow">↗</span></span>
   </h2>
   <div className="contact-grid">
    <div className="starter">
     <p className="starter-label">I need…</p>
     <div className="need-chips">
      {services.map(s=><button key={s.n} aria-pressed={need===s.t}
        className={need===s.t?'on':''} onClick={()=>setNeed(s.t)}>
        {need===s.t&&<motion.span className="chip-pill" layoutId="need-pill"
         transition={reduced()?{duration:0}:{type:'spring',stiffness:420,damping:34,mass:.7}}/>}
        <span className="chip-label">{s.t}</span>
       </button>)}
     </div>
     <input value={name} onChange={e=>setName(e.target.value)}
      placeholder="Your name / business" aria-label="Your name or business"/>
     <textarea value={msg} onChange={e=>setMsg(e.target.value)} rows="3"
      placeholder="Tell us about your project or idea"
      aria-label="About your project"/>
     <FillButton href={href} variant="light">Send to hello@sparkpair.dev <Arrow/></FillButton>
    </div>
    <div className="contact-meta">
     <a href="mailto:hello@sparkpair.dev">hello@sparkpair.dev</a>
     <a href="tel:+923165825495">+92 316 5825495</a>
     <span>Working worldwide</span>
     <Clock/>
     <p>Want to talk first? Send us a message. A founder will reply to you.</p>
    </div>
   </div>
  </div>
 </section>
}

function Footer(){
 return <footer className="footer">
  <div className="wrap footer-row">
   <span>© {new Date().getFullYear()} SparkPair</span>
   <span>Hard work behind the screen, <em>easy for users.</em></span>
   <nav className="footer-links" aria-label="Footer"><a href="#services">Services</a><a href="#work">Work</a><a href="#faq">Questions</a><a href="#contact">Contact</a><a href="#top">Back to top</a></nav>
  </div>
  <div className="footer-word" aria-hidden="true">
   {'SPARKPAIR'.split('').map((c,i)=><span key={i} style={{'--d':(i*28)+'ms'}}>{c}</span>)}
  </div>
 </footer>
}

export default function App(){
 const [loaded,setLoaded]=useState(false)
 const root=useRef(null)
 useEffect(()=>{
  if(reduced())return
  const lenis=new Lenis({lerp:.09,smoothWheel:true})
  window.__sparkLenis=lenis
  lenis.on('scroll',ScrollTrigger.update)
  const raf=t=>lenis.raf(t*1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  const anchor=e=>{
   const a=e.target.closest('a[href^="#"]')
   if(!a)return
   const el=document.querySelector(a.getAttribute('href'))
   if(!el)return
   e.preventDefault()
   lenis.scrollTo(el,{offset:-64,duration:1.35})
  }
  document.addEventListener('click',anchor)
  return ()=>{
   document.removeEventListener('click',anchor)
   gsap.ticker.remove(raf)
   delete window.__sparkLenis
   lenis.destroy()
  }
 },[])
 useEffect(()=>{
  if(!loaded){
   document.body.style.overflow='hidden'
   window.__sparkLenis?.stop()
  }else{
   window.__sparkLenis?.start()
   if(!document.querySelector('.menu'))document.body.style.overflow=''
  }
  if(!loaded||reduced()||!root.current)return
  const mm=gsap.matchMedia()
  const ctx=gsap.context(()=>{
   /* tags rise, heads mask up, each section then enters its
      own way below, so scrolling keeps changing the motion */
   gsap.utils.toArray('[data-reveal]').forEach(el=>{
    gsap.from(el,{y:30,opacity:0,duration:.9,ease:'power3.out',immediateRender:false,
     scrollTrigger:{trigger:el,start:'top 88%',once:true}})
   })
   gsap.utils.toArray('[data-mask] > span').forEach(el=>{
    gsap.from(el,{yPercent:112,rotate:1.2,duration:.9,ease:'power3.out',
     immediateRender:false,
     scrollTrigger:{trigger:el,start:'top 92%',once:true}})
   })
   /* subtle text parallax on scroll, headings and ledes drift
      a few px against the page, halved on small screens */
   const pAmt=innerWidth<768?.5:1
   gsap.utils.toArray('[data-parallax]').forEach(el=>{
    const amt=Number(el.dataset.parallax||16)*pAmt
    gsap.fromTo(el,{y:amt},{y:-amt,ease:'none',
     scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:.6}})
   })
   gsap.utils.toArray('.sec-head').forEach(el=>{
    gsap.fromTo(el,{y:12*pAmt},{y:-12*pAmt,ease:'none',
     scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:.6}})
   })
   gsap.utils.toArray('.chapter-lede').forEach(el=>{
    gsap.from(el,{opacity:0,duration:.9,ease:'power2.out',immediateRender:false,
     scrollTrigger:{trigger:el,start:'top 90%',once:true}})
   })
   /* manifesto: words light up as you read down the page */
   gsap.to('.m-word',{opacity:1,stagger:.06,ease:'none',
    scrollTrigger:{trigger:'.manifesto-text',start:'top 82%',end:'bottom 45%',scrub:.6}})
   /* approach: board wipes open, nodes pop in order, readout
      slides in from the side */
   gsap.fromTo('.floor-board',{clipPath:'inset(0 0 100% 0)'},
    {clipPath:'inset(0 0 0% 0)',duration:1.1,ease:'power3.inOut',clearProps:'clipPath',
     scrollTrigger:{trigger:'.floor-board',start:'top 82%',once:true}})
   gsap.from('.floor-nodes .node',{scale:.55,opacity:0,duration:.6,ease:'back.out(1.8)',
    stagger:.09,delay:.35,immediateRender:false,clearProps:'transform,opacity',
     scrollTrigger:{trigger:'.floor-board',start:'top 82%',once:true}})
   gsap.from('.floor-readout',{x:36*pAmt,opacity:0,duration:.85,delay:.25,
    ease:'power3.out',immediateRender:false,clearProps:'transform,opacity',
     scrollTrigger:{trigger:'.floor-board',start:'top 82%',once:true}})
   /* services rows stagger in from the left, work rows slide
      in from the right, opposite directions on purpose */
   gsap.utils.toArray('.acc-row').forEach((el,i)=>{
    gsap.from(el,{x:-38*pAmt,opacity:0,duration:.8,ease:'power3.out',
     delay:(i%4)*.05,immediateRender:false,clearProps:'transform,opacity',
     scrollTrigger:{trigger:el,start:'top 92%',once:true}})
   })
   gsap.utils.toArray('.index-row').forEach((el,i)=>{
    gsap.from(el,{x:44*pAmt,opacity:0,duration:.8,ease:'power3.out',
     delay:(i%4)*.05,immediateRender:false,clearProps:'transform,opacity',
     scrollTrigger:{trigger:el,start:'top 92%',once:true}})
   })
   /* studio: founder photos clip open top to bottom, names
      fade up after, portrait drifts inside the frame */
   gsap.utils.toArray('.member').forEach(m=>{
    gsap.fromTo(m.querySelector('.member-photo'),
     {clipPath:'inset(0 0 100% 0)'},
     {clipPath:'inset(0 0 0% 0)',duration:1,ease:'power3.inOut',clearProps:'clipPath',
      scrollTrigger:{trigger:m,start:'top 85%',once:true}})
    gsap.from(m.querySelectorAll('.member-head,.member-role'),
     {y:18,opacity:0,duration:.7,ease:'power3.out',stagger:.12,delay:.2,
      immediateRender:false,clearProps:'transform,opacity',
      scrollTrigger:{trigger:m,start:'top 85%',once:true}})
   })
   gsap.utils.toArray('.member-photo img').forEach(img=>{
    gsap.fromTo(img,{yPercent:-4,scale:1.09},{yPercent:4,scale:1.09,ease:'none',
     scrollTrigger:{trigger:img,start:'top bottom',end:'bottom top',scrub:.6}})
   })
   /* FAQ stays quiet: plain fade, one question at a time */
   gsap.utils.toArray('.faq-item').forEach((el,i)=>{
    gsap.from(el,{opacity:0,duration:.7,ease:'power2.out',delay:(i%3)*.07,
     immediateRender:false,clearProps:'opacity',
     scrollTrigger:{trigger:el,start:'top 94%',once:true}})
   })
   /* contact rises as one block, form first, details after */
   gsap.from('.contact .starter,.contact .contact-meta',
    {y:48,opacity:0,duration:.95,ease:'power3.out',stagger:.14,
     immediateRender:false,clearProps:'transform,opacity',
     scrollTrigger:{trigger:'.contact-grid',start:'top 88%',once:true}})
   gsap.to('.contact-arrow',{x:6,y:-6,duration:1.6,yoyo:true,repeat:-1,
    ease:'sine.inOut',display:'inline-block'})
   gsap.fromTo('.footer-word',{yPercent:36},{yPercent:0,ease:'none',
    scrollTrigger:{trigger:'.footer',start:'top bottom',end:'bottom bottom',scrub:.6}})
   /* process: pinned horizontal story on desktop */
   mm.add('(min-width:1024px)',()=>{
    const track=document.querySelector('.process-track')
    if(!track)return
    const pin=document.querySelector('.process-pin')
    const dist=()=>Math.max(0,track.scrollWidth-pin.clientWidth)
    gsap.to(track,{x:()=>-dist(),ease:'none',
     scrollTrigger:{trigger:pin,start:'top 20%',end:()=>'+='+dist(),
      scrub:.7,pin:true,anticipatePin:1,invalidateOnRefresh:true}})
   })
  },root)
  ScrollTrigger.refresh()
  return ()=>{ctx.revert();mm.revert()}
 },[loaded])
 return <div ref={root} className="app">
  <Loader onDone={()=>setLoaded(true)}/>
  <TopBar ready={loaded}/>
  <main>
   <Hero ready={loaded}/>
   <Manifesto/>
   <Floor/>
   <Services/>
   <Work/>
   <Studio/>
   <Faq/>
   <Contact/>
  </main>
  <Footer/>
 </div>
}
