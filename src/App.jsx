import React,{useEffect,useMemo,useRef,useState} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {motion,AnimatePresence,useScroll,useTransform,useMotionValue,useSpring} from 'framer-motion'
import {services,projects,team,processSteps} from './data.js'
import {FillButton,Arrow,CountUp,reduced} from './components/widgets.jsx'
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

/* Loader — professional, restrained: one centre progress line,
   one big counter bottom-right. Subtle pointer parallax and
   click-to-skip are the only interaction; the sheet lift is the
   reveal, same beat and easing as the hero entrance. */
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
  return dirs.map((d,i)=>({d,delay:order[i]*.07}))
 },[])
 const doneRef=useRef(false)
 const finish=()=>{
  if(doneRef.current)return
  doneRef.current=true
  setCount(100);setLift(true);onDone()
  setTimeout(()=>setGone(true),1400)
 }
 const mx=useMotionValue(0),my=useMotionValue(0)
 const lx=useSpring(mx,{stiffness:50,damping:18})
 const ly=useSpring(my,{stiffness:50,damping:18})
 const cx=useTransform(lx,v=>v*-.55)
 const cy=useTransform(ly,v=>v*-.55)
 const onMove=e=>{
  if(lift)return
  mx.set((e.clientX/innerWidth-.5)*10)
  my.set((e.clientY/innerHeight-.5)*6)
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
 return <div className="loader" aria-hidden="true" onMouseMove={onMove} onClick={finish}>
  <div className="loader-cols">{cols.map((c,i)=>
   <motion.span key={i} className="loader-col"
    animate={{y:lift?(c.d<0?'-100%':'100%'):'0%'}}
    transition={lift?{duration:.95,delay:c.delay,ease:[.76,0,.24,1]}:{duration:0}}/>)}</div>
  <motion.div className="loader-in"
   animate={{opacity:lift?0:1,y:lift?-14:0}}
   transition={lift?{duration:.4,ease:[.76,0,.24,1]}:{duration:0}}>
   <header className="loader-top">
    <img className="loader-logo" src={`${import.meta.env.BASE_URL}images/spark-pair6.png`} alt=""/>
   </header>
   <motion.div className="loader-centre" style={{x:lx,y:ly}}>
    <div className="loader-line-meta"><span>LOADING</span><span>SOFTWARE STUDIO</span></div>
    <div className="loader-line"><i style={{width:count+'%'}}/></div>
   </motion.div>
   <footer className="loader-bottom">
    <motion.span className="loader-count" style={{x:cx,y:cy}}>{count}<i>%</i></motion.span>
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
 const main=[['Home','#top'],['The floor','#floor'],['Services','#services'],['Work','#work'],['Studio','#studio'],['Contact','#contact']]
 return <AnimatePresence>{open&&<motion.div className="menu" role="dialog" aria-modal="true" aria-label="Menu"
   initial={{clipPath:'ellipse(0% 0% at 100% 0%)'}}
   animate={{clipPath:'ellipse(145% 145% at 100% 0%)'}}
   exit={{clipPath:'ellipse(0% 0% at 100% 0%)'}}
   transition={{duration:.6,ease:[.65,0,.35,1]}}>
  <div className="menu-in">
   <p className="menu-label">{view==='main'?'Navigation':view==='services'?'Services — 01 to 06':'Work — P.01 to P.10'}</p>
   <AnimatePresence mode="wait">
    {view==='main'&&<motion.nav key="m" className="menu-links"
      initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-60}}
      transition={{duration:.45,ease:EASE}}>
     {main.map(([label,href])=><button key={label} onClick={()=>go(href)}><Roll text={label}/><Arrow/></button>)}
     <button onClick={()=>setView('services')}><Roll text="All services"/><span className="menu-sub">06 →</span></button>
     <button onClick={()=>setView('work')}><Roll text="All work"/><span className="menu-sub">10 →</span></button>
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
    <p className="menu-tag">Digital solutions <em>that spark</em> growth</p>
    <a href="mailto:hello@sparkpair.dev">hello@sparkpair.dev</a>
    <a href="tel:+923165825495">+92 316 5825495</a>
    <span>Karachi, Pakistan</span>
    <Clock/>
   </aside>
  </div>
 </motion.div>}</AnimatePresence>
}
function TopBar({ready}){
 const [scrolled,setScrolled]=useState(false)
 const [open,setOpen]=useState(false)
 useEffect(()=>{
  const f=()=>setScrolled(scrollY>40)
  f();addEventListener('scroll',f,{passive:true})
  return ()=>removeEventListener('scroll',f)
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
    <img src={`${import.meta.env.BASE_URL}images/spark-pair6.png`} alt="SparkPair"/>
   </a>
   <nav className="topbar-nav" aria-label="Sections">
    {[['Work','#work'],['Services','#services'],['Studio','#studio']].map(([l,h])=>
     <a key={l} href={h} onClick={()=>setOpen(false)}>{l}</a>)}
   </nav>
   <div className="topbar-right">
    <span className="topbar-clock"><Clock/></span>
    <a className="pill pill-dark liquid" href="#contact" onClick={()=>setOpen(false)}>
     <span className="btn-label">Start a project <i className="dot"/></span>
    </a>
    <button className={'pill pill-menu'+(open?' open':'')} aria-expanded={open}
     aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>
     <span>{open?'Close':'Menu'}</span><i className="dots"><b/><b/></i>
    </button>
   </div>
  </motion.header>
  <Menu open={open} setOpen={setOpen}/>
 </>
}

const heroShots=[projects[0],projects[1],projects[5],projects[2]]
function Hero({ready}){
 const [idx,setIdx]=useState(0)
 const ref=useRef(null),typeRef=useRef(null),tiltRef=useRef(null),quickRef=useRef(null)
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end start']})
 const yStage=useTransform(scrollYProgress,[0,1],[0,90])
 const yType=useTransform(scrollYProgress,[0,1],[0,-46])
 useEffect(()=>{
  if(reduced())return
  const i=setInterval(()=>setIdx(v=>(v+1)%heroShots.length),3400)
  return ()=>clearInterval(i)
 },[])
 /* depth, not a follower: type drifts against the cursor, the stage
    tilts toward it, both on damped springs */
 const onParallax=e=>{
  if(reduced()||!matchMedia('(hover:hover) and (pointer:fine)').matches)return
  if(!quickRef.current)quickRef.current={
   tx:gsap.quickTo(typeRef.current,'x',{duration:.9,ease:'power3'}),
   ty:gsap.quickTo(typeRef.current,'y',{duration:.9,ease:'power3'}),
   ry:gsap.quickTo(tiltRef.current,'rotationY',{duration:.8,ease:'power3'}),
   rx:gsap.quickTo(tiltRef.current,'rotationX',{duration:.8,ease:'power3'}),
   sx:gsap.quickTo(tiltRef.current,'x',{duration:.9,ease:'power3'}),
  }
  const nx=e.clientX/innerWidth*2-1,ny=e.clientY/innerHeight*2-1,q=quickRef.current
  q.tx(nx*-14);q.ty(ny*-7);q.ry(nx*5);q.rx(ny*-4);q.sx(nx*10)
 }
 const offParallax=()=>{
  const q=quickRef.current
  if(!q)return
  q.tx(0);q.ty(0);q.ry(0);q.rx(0);q.sx(0)
 }
 const p=heroShots[idx]
 const line=(children,i,cls='')=><span className="h-mask" key={i}>
  <motion.span className={cls} style={{transformOrigin:'0% 100%'}}
   initial={reduced()?false:{y:'115%',rotate:1.4}}
   animate={ready?{y:0,rotate:0}:{}}
   transition={{duration:.85,delay:.12+i*.09,ease:EASE}}>{children}</motion.span>
 </span>
 const fade=delay=>({
  initial:reduced()?false:{opacity:0,y:26},
  animate:ready?{opacity:1,y:0}:{},
  transition:{duration:.85,delay,ease:EASE},
 })
 return <section className="hero" id="top" ref={ref} onPointerMove={onParallax} onPointerLeave={offParallax}>
  <div className="wrap">
   <motion.div className="hero-meta" {...fade(.5)}>
    <p className="kicker"><i/>Available for new projects</p>
    <span className="hero-meta-mid">ERP · Apps · Automation</span>
    <span>Karachi, Pakistan</span>
   </motion.div>
   <motion.div style={{y:reduced()?0:yType}}>
    <h1 className="hero-type" ref={typeRef}>
     {line('SOFTWARE',0)}
     {line(<>THAT RUNS
       <span className="hero-chip" aria-hidden="true">
        <AnimatePresence mode="wait">
         <motion.img key={p.slug} src={p.cover} alt=""
          initial={{opacity:0,scale:1.18}} animate={{opacity:1,scale:1}} exit={{opacity:0}}
          transition={{duration:.55,ease:EASE}}/>
        </AnimatePresence>
       </span></>,1,'outline-row')}
     {line(<>THE <em>floor.</em></>,2)}
    </h1>
   </motion.div>
   <div className="hero-grid">
    <motion.div className="hero-copy" {...fade(.68)}>
     <p className="hero-sub">SparkPair builds ERP, garment systems, apps and automation around how your business actually works — registers out, one system in.</p>
     <div className="hero-cta">
      <FillButton href="#work">See the work <Arrow/></FillButton>
      <FillButton href="#floor" variant="ghost">Watch a lot move</FillButton>
     </div>
     <div className="hero-stats">
      <div><strong><CountUp to={150} suffix="+"/></strong><span>Projects</span></div>
      <div><strong><CountUp to={8}/></strong><span>Years</span></div>
      <div><strong><CountUp to={98} suffix="%"/></strong><span>Satisfaction</span></div>
      <div><strong className="stat-place">KHI</strong><span>Karachi, PK</span></div>
     </div>
    </motion.div>
    <motion.div className="hero-stage" style={{y:reduced()?0:yStage}}
     initial={reduced()?false:{opacity:0,x:'5vw',scale:.94,rotate:2}}
     animate={ready?{opacity:1,x:0,scale:1,rotate:0}:{}}
     transition={{delay:.5,duration:1.15,ease:EASE}}>
     <div className="hero-tilt" ref={tiltRef}>
      <figure>
       <GlImage src={p.shots[0]||p.cover} alt={p.name+' interface'} className="hero-gl"/>
       <figcaption>
        <span>P.{pad(projects.indexOf(p)+1)} — {p.name}</span>
        <span>{p.metric}</span>
       </figcaption>
      </figure>
     </div>
     <div className="hero-thumbs">
      {heroShots.map((s,i)=><button key={s.slug} aria-label={'Show '+s.name}
        aria-pressed={i===idx} className={i===idx?'on':''} onClick={()=>setIdx(i)}>
       <img src={s.cover} alt=""/><span>{pad(i+1)}</span>
      </button>)}
     </div>
    </motion.div>
   </div>
  </div>
  <motion.div className="ticker" aria-hidden="true" {...fade(1)}>
   <div className="ticker-track">{[0,1].map(k=><span key={k}>
    {['Garment ERP','Inventory','Production','POS','eCommerce','AI Automation','Web Apps','Mobile Apps']
     .map(w=><b key={w}>{w}<i>✦</i></b>)}
   </span>)}</div>
  </motion.div>
 </section>
}

function Manifesto(){
 const text='Most factories still run on registers, WhatsApp threads and memory. We replace the patchwork with one system — orders, stock, production and accounts, live on a single screen.'
 const hot=new Set(['one','system'])
 return <section className="manifesto">
  <div className="wrap">
   <p className="sec-tag" data-reveal><span>00</span> The problem, plainly</p>
   <p className="manifesto-text" aria-label={text}>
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
 {name:'Order',status:'Order booked',
  d:'Style, size ratio and delivery date booked once. The lot card is born here — no register, no re-entry.',
  fields:[['STYLE','SP-1042'],['SIZE RATIO','S : M : L — 1:2:1'],['DELIVERY','BOOKED']]},
 {name:'Cutting',status:'Fabric issued',
  d:'Fabric issued against the order, metres deducted from stock the same minute. Wastage visible, not guessed.',
  fields:[['FABRIC','ISSUED AGAINST LOT'],['STOCK','DEDUCTED LIVE'],['WASTAGE','ON RECORD']]},
 {name:'Stitching',status:'Bundles moving',
  d:'Line-wise production counts as bundles move. Anyone can answer “lot kahan hai?” without walking the floor.',
  fields:[['LINE','COUNTED PER BUNDLE'],['STATUS','VISIBLE TO ALL'],['REGISTER','NONE']]},
 {name:'QC',status:'QC passed',
  d:'Checks recorded against the lot. A fail holds the lot with a reason — it cannot quietly slip to packing.',
  fields:[['CHECK','AGAINST THE LOT'],['FAIL','HOLDS WITH REASON'],['SLIP-THROUGH','BLOCKED']]},
 {name:'Packing',status:'Ready to dispatch',
  d:'Cartons, packing list and dispatch from the same record. Invoice raised from what actually shipped.',
  fields:[['CARTONS','FROM SAME RECORD'],['DISPATCH','TRACKED'],['INVOICE','WHAT SHIPPED']]},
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
 return <section className="chapter floor" id="floor">
  <div className="wrap">
   <SectionHead no="01" note="The signature — tap a stage"
    title={<>One lot, <em>drawn.</em></>}/>
   <div className="floor-board" data-reveal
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
      <span>LOT 1042</span><strong>{s.status}</strong>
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
     <p className="readout-head"><span>Record — Lot 1042</span><b>{pad(active+1)} / {pad(stages.length)}</b></p>
     <AnimatePresence mode="wait">
      <motion.dl key={active} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}
       exit={{opacity:0,y:-8}} transition={{duration:.35,ease:EASE}}>
       {s.fields.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </motion.dl>
     </AnimatePresence>
     <p className="readout-foot">One record, order to dispatch. Nothing re-typed, nothing lost between departments.</p>
    </aside>
   </div>
  </div>
 </section>
}

function Services(){
 const [open,setOpen]=useState(2)
 return <section className="chapter dark" id="services">
  <div className="wrap">
   <SectionHead no="02" note="Six practices, one team" light
    title={<>What we <em>build</em></>}/>
   <p className="chapter-lede light" data-reveal>The whole menu, up front — nothing hidden behind a sales call. Open a row.</p>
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
        <p>{s.d}</p>
        <ul className="chips dark-chips">{s.tags.map(t=><li key={t}>{t}</li>)}</ul>
        <a className="acc-link" href="#contact">Start with {s.t.toLowerCase()} <Arrow/></a>
       </motion.div>}
      </AnimatePresence>
     </div>
    })}
   </div>
  </div>
 </section>
}

/* Surya index: P.01 rows, a GLSL preview rides the pointer,
   a tap opens the proof — gallery, deliverables, stack. */
function ProjectDetail({p}){
 const [shot,setShot]=useState(0)
 const gallery=[p.cover,...p.shots]
 return <div className="index-detail">
  <div className="detail-stage">
   <GlImage src={gallery[shot]} alt={p.name+' screenshot'} className="detail-gl"/>
   <div className="detail-thumbs">
    {gallery.map((g,i)=><button key={g} aria-label={'Screenshot '+(i+1)}
      aria-pressed={i===shot} className={i===shot?'on':''} onClick={()=>setShot(i)}>
     <img src={g} alt=""/></button>)}
   </div>
  </div>
  <div className="detail-copy">
   <p className="detail-cat">{p.cat} — {p.metric}</p>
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
   <SectionHead no="03" note="P.01 to P.10 — real systems, real operations"
    title={<>Work, <em>indexed.</em></>}/>
   <p className="chapter-lede" data-reveal>Hover to preview. Tap a row for the proof — screenshots, deliverables, stack.</p>
   <div className="index" ref={box} onMouseMove={move} onMouseLeave={()=>setHover(null)}>
    <motion.div className="index-preview" style={{x:sx,y:sy}} aria-hidden="true"
     animate={{opacity:hover===null?0:1,scale:hover===null?.9:1,
      rotate:hover===null?0:(hover%2?2.5:-2.5)}}
     transition={{duration:.35,ease:EASE}}>
     <GlImage src={projects[hover??last].cover} alt="" className="preview-gl" strength={1.1}/>
     <span>P.{pad((hover??last)+1)} — {projects[hover??last].name}</span>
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

function Download(){
 return <section className="download-wrap">
  <div className="download" data-reveal>
   <span className="dl-tag">Free download — Windows</span>
   <h2 data-mask><span>GarmentsOS PRO <em>v1.0.1</em></span></h2>
   <p>Our local-first garment ERP, ready to run on your factory PC. Production, inventory, orders and accounts — no cloud dependency on the floor.</p>
   <FillButton href="#contact" variant="light">Get the download <Arrow/></FillButton>
   <div className="download-frame">
    <GlImage src={projects[0].shots[1]||projects[0].cover} alt="GarmentsOS PRO interface" className="download-gl"/>
   </div>
  </div>
 </section>
}

function Studio(){
 const [open,setOpen]=useState(null)
 return <section className="chapter" id="studio">
  <div className="wrap">
   <SectionHead no="04" note="Two founders, no account managers"
    title={<>The <em>studio</em></>}/>
   <p className="chapter-lede" data-reveal>The people you meet are the people who build. This is how a project moves:</p>
  </div>
  <div className="process-pin">
   <div className="process-track">
    {processSteps.map(s=><article key={s.n}>
     <span className="process-n">{s.n}</span>
     <h3>{s.t}</h3><p>{s.d}</p>
    </article>)}
    <article className="process-end">
     <span className="process-n">06</span>
     <h3>Your floor, next.</h3>
     <a href="#contact">Start a project <Arrow/></a>
    </article>
   </div>
  </div>
  <div className="wrap">
   <div className="team">
    {team.map((m,i)=><article className="member" key={m.name} data-reveal>
     <button className="member-photo" aria-expanded={open===i}
      onClick={()=>setOpen(open===i?null:i)}>
      <img src={m.photo} alt={m.name}/>
      <span>{open===i?'Close bio':'Read bio'} <Arrow/></span>
     </button>
     <div className="member-head">
      <h3>{m.name}</h3>
      <span className="member-idx">{pad(i+1)} / {pad(team.length)}</span>
     </div>
     <p className="member-role">{m.role} — Karachi</p>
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

function Contact(){
 const [need,setNeed]=useState('ERP / CRM / HRM')
 const [name,setName]=useState('')
 const [msg,setMsg]=useState('')
 const href='mailto:hello@sparkpair.dev?subject='+encodeURIComponent('New project — '+need)+
  '&body='+encodeURIComponent('Assalamualaikum SparkPair,\n\nI need: '+need+'\n'+
   (name?'Name / business: '+name+'\n':'')+(msg?'\n'+msg+'\n':'')+'\n— sent from sparkpair.dev')
 return <section className="chapter dark contact" id="contact">
  <div className="wrap">
   <p className="sec-tag light" data-reveal><span>05</span><em>Next project — yours</em></p>
   <h2 className="contact-title" data-mask>
    <span>LET'S <em>talk</em><span className="contact-arrow">↗</span></span>
   </h2>
   <div className="contact-grid">
    <div className="starter" data-reveal>
     <p className="starter-label">I need…</p>
     <div className="need-chips">
      {services.map(s=><button key={s.n} aria-pressed={need===s.t}
        className={need===s.t?'on':''} onClick={()=>setNeed(s.t)}>{s.t}</button>)}
     </div>
     <input value={name} onChange={e=>setName(e.target.value)}
      placeholder="Your name / business" aria-label="Your name or business"/>
     <textarea value={msg} onChange={e=>setMsg(e.target.value)} rows="3"
      placeholder="One line about the problem — registers, stock, orders…"
      aria-label="About your project"/>
     <FillButton href={href} variant="orange">Send to hello@sparkpair.dev <Arrow/></FillButton>
    </div>
    <div className="contact-meta" data-reveal>
     <a href="mailto:hello@sparkpair.dev">hello@sparkpair.dev</a>
     <a href="tel:+923165825495">+92 316 5825495</a>
     <span>Karachi, Pakistan</span>
     <Clock/>
     <p>Prefer WhatsApp? Call or message the number above — a founder replies, not a bot.</p>
    </div>
   </div>
  </div>
 </section>
}

function Footer(){
 return <footer className="footer">
  <div className="wrap footer-row">
   <span>© {new Date().getFullYear()} SparkPair</span>
   <span>Digital solutions <em>that spark</em> growth</span>
   <a href="#top">Back to top ↑</a>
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
   /* one reveal language site-wide: rise + fade, once */
   gsap.utils.toArray('[data-reveal]').forEach(el=>{
    gsap.from(el,{y:36,opacity:0,duration:.95,ease:'power3.out',immediateRender:false,
     scrollTrigger:{trigger:el,start:'top 88%',once:true}})
   })
   /* section heads mask up like the loader word */
   gsap.utils.toArray('[data-mask] > span').forEach(el=>{
    gsap.from(el,{yPercent:112,rotate:1.2,duration:.9,ease:'power3.out',
     immediateRender:false,
     scrollTrigger:{trigger:el,start:'top 92%',once:true}})
   })
   /* manifesto: words light up as you read down the page */
   gsap.to('.m-word',{opacity:1,stagger:.06,ease:'none',
    scrollTrigger:{trigger:'.manifesto-text',start:'top 82%',end:'bottom 45%',scrub:.6}})
   /* rows ripple in, contact arrow idles, ticker leans with velocity */
   ;[['.index','.index-row'],['.acc','.acc-row']].forEach(([box,row])=>{
    gsap.from(row,{y:28,opacity:0,duration:.8,ease:'power3.out',stagger:.05,
     immediateRender:false,
     scrollTrigger:{trigger:box,start:'top 84%',once:true}})
   })
   const skew=gsap.quickTo('.ticker-track','skewX',{duration:.4,ease:'power3'})
   ScrollTrigger.create({onUpdate:self=>
    skew(gsap.utils.clamp(-7,7,self.getVelocity()/-260))})
   gsap.to('.contact-arrow',{x:6,y:-6,duration:1.6,yoyo:true,repeat:-1,
    ease:'sine.inOut',display:'inline-block'})
   /* parallax inside frames: download shot, founder portraits */
   gsap.fromTo('.download-gl',{y:-24},{y:24,ease:'none',
    scrollTrigger:{trigger:'.download',start:'top bottom',end:'bottom top',scrub:.6}})
   gsap.utils.toArray('.member-photo img').forEach(img=>{
    gsap.fromTo(img,{yPercent:-6,scale:1.14},{yPercent:6,scale:1.14,ease:'none',
     scrollTrigger:{trigger:img,start:'top bottom',end:'bottom top',scrub:.6}})
   })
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
   <Download/>
   <Studio/>
   <Contact/>
  </main>
  <Footer/>
 </div>
}
