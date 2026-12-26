import React,{useEffect,useRef,useState} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {motion,AnimatePresence,useScroll,useTransform,useMotionValue,useSpring} from 'framer-motion'
import {services,projects,team,processSteps} from './data.js'
import {FillButton,Arrow,CountUp,reduced} from './components/widgets.jsx'
import {GlImage} from './components/gl.jsx'
gsap.registerPlugin(ScrollTrigger)
const EASE=[.22,1,.36,1]
function Clock(){const [t,setT]=useState('')
 useEffect(()=>{const f=()=>setT(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date()))
  f();const i=setInterval(f,1000);return ()=>clearInterval(i)},[])
 return <span className="clock">KHI {t} PKT</span>}
/* Loader (previous good version, not v5): webp project covers fly in from
   left/right into the centre bar, each landing steps the progress fill.
   The moment loading completes, the bottom covers strip EMERGES FROM
   THE BAR ITSELF: every cover starts as a sliver stacked on the bar
   line, then spills downward and fans out into the bending strip
   (centre cover first), while the bar swells into the logo with the
   wordmark appearing together.
   Page reveal = that same motion played through (Surya-style): the
   strip covers fold back up into the bar (outer covers first),
   wordmark letters sink back into their masks, logo box morphs back
   into the bar on the same [.65,0,.35,1] morph ease — then the bar
   stretches to full width and the black screen parts along that
   line, top half up, bottom half down. Hero enters in the loader's
   own grammar: type lines rise out of masks like the SPARKPAIR
   letters, stage drops in and settles like a strip cover landing,
   kicker/copy like the loader sub-line. */
const MORPH=[.65,0,.35,1]
function Loader({onDone}){
 const skip=reduced()
 const [stage,setStage]=useState(skip?3:0),[gone,setGone]=useState(skip)
 const rootRef=useRef(null),stageRef=useRef(0)
 useEffect(()=>{stageRef.current=stage
  /* settle every alive layer back to dead centre before the fold,
     so covers land exactly on the bar and the parting line is true */
  if(stage>=2&&rootRef.current)gsap.to(rootRef.current.querySelectorAll(
   '.loader4-centre,.loader4-strip,.loader4-flywrap,.loader4-glow'),
   {x:0,y:0,rotation:0,duration:.65,ease:'power3.out',overwrite:'auto'})},[stage])
 /* alive layer (GSAP): breathing warm glow, film grain, strip covers
    idling like a held hand of cards, a soft letter wave once the
    wordmark lands, and pointer parallax with depth — centre drifts
    least, covers most. All of it settles to centre at the fold. */
 useEffect(()=>{if(skip||gone||!rootRef.current)return
  const root=rootRef.current
  const ctx=gsap.context(()=>{
   gsap.to('.loader4-glow',{scale:1.14,duration:2.3,yoyo:true,repeat:-1,ease:'sine.inOut'})
   const grain=gsap.timeline({repeat:-1})
   for(let i=0;i<6;i++)grain.set('.loader4-grain',
    {x:gsap.utils.random(-36,36),y:gsap.utils.random(-24,24)},i*.13)
   grain.to({},{duration:.13})
   gsap.to('.loader4-strip figure img',{scale:1.13,yPercent:-2.5,duration:2.5,
    stagger:.16,yoyo:true,repeat:-1,ease:'sine.inOut',delay:1.95})
   gsap.fromTo('.loader4-strip',{rotation:-.35},{rotation:.35,transformOrigin:'50% 100%',
    duration:2.7,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2.35})
   gsap.to('.lw4-in',{y:-5,duration:.3,stagger:{each:.045,from:'center'},
    yoyo:true,repeat:1,ease:'sine.inOut',delay:2.62})
  },root)
  const layers=[['.loader4-centre',10,7],['.loader4-strip',-18,-9],
   ['.loader4-flywrap',14,9],['.loader4-glow',-24,-16]].map(([sel,fx,fy])=>({
    x:gsap.quickTo(root.querySelector(sel),'x',{duration:.9,ease:'power3'}),
    y:gsap.quickTo(root.querySelector(sel),'y',{duration:.9,ease:'power3'}),fx,fy}))
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches
  const move=e=>{if(!fine||stageRef.current>=2)return
   const nx=e.clientX/innerWidth*2-1,ny=e.clientY/innerHeight*2-1
   layers.forEach(l=>{l.x(nx*l.fx);l.y(ny*l.fy)})}
  addEventListener('pointermove',move,{passive:true})
  return ()=>{removeEventListener('pointermove',move);ctx.revert()}},[skip,gone])
 useEffect(()=>{if(skip){onDone();return}
  /* one timeline: covers land 1.02s..1.93s (fill steps on each landing),
     just before completion (1.85s) logo+word together AND strip spills out of
     the bar, folding back into the bar at 3.3s,
     bar stretches + screen parts + hero at 3.95s */
  const timers=[setTimeout(()=>setStage(1),1850),setTimeout(()=>setStage(2),3300),
   setTimeout(()=>{setStage(3);onDone()},3950),setTimeout(()=>setGone(true),5300)]
  return ()=>timers.forEach(clearTimeout)},[])
 if(gone)return null
 const covers=projects.slice(0,7),fly=projects.slice(0,8)
 /* strip geometry: how far each cover must travel to sit ON the bar.
    step = one cover + gap; rise = strip centre up to screen centre */
 const narrow=typeof innerWidth!=='undefined'&&innerWidth<680
 const step=narrow?44:19.5,rise=narrow?36:41
 const part={duration:.95,ease:MORPH,delay:.18}
 return <div className="loader4" aria-hidden="true" ref={rootRef}>
  <motion.div className="loader4-half top"
   animate={{y:stage>=3?'-100%':'0%'}} transition={stage>=3?part:{duration:0}}/>
  <motion.div className="loader4-half bottom"
   animate={{y:stage>=3?'100%':'0%'}} transition={stage>=3?part:{duration:0}}/>
  <motion.div className="loader4-glow" initial={{opacity:0}}
   animate={{opacity:stage>=3?0:stage===2?.32:.55}}
   transition={{duration:stage>=3?.7:1.1,ease:EASE}}/>
  <motion.div className="loader4-seam" initial={{scaleX:0,opacity:0}}
   animate={stage>=3?{scaleX:1,opacity:[0,1,0]}:{scaleX:0,opacity:0}}
   transition={stage>=3?{duration:1.15,delay:.32,times:[0,.35,1],ease:MORPH}:{duration:0}}/>
  <div className="loader4-flywrap">{fly.map((p,i)=>{
   const fromLeft=i%2===0
   return <motion.figure key={p.slug} className="loader4-fly"
    initial={{x:fromLeft?'-52vw':'52vw',y:(i%3-1)*16+'vh',scale:1,rotate:fromLeft?-6:6,opacity:0}}
    animate={{x:[fromLeft?'-52vw':'52vw',fromLeft?'-17vw':'17vw',fromLeft?'-5vw':'5vw','0vw'],
      y:[(i%3-1)*16+'vh',(i%3-1)*6+'vh','-1.6vh','0vh'],scale:[1,.84,.34,.06],
      rotate:[fromLeft?-6:6,fromLeft?-2:2,fromLeft?2.5:-2.5,0],opacity:[0,1,1,0]}}
    transition={{duration:.9,delay:.12+i*.13,times:[0,.52,.82,1],ease:[.22,1,.36,1],
      opacity:{duration:.9,delay:.12+i*.13,times:[0,.16,.86,1],ease:'linear'}}}>
    <img src={p.cover} alt=""/></motion.figure>})}</div>
  <div className="loader4-centre">
   <motion.div className="loader4-mark"
     animate={stage===1?{width:92,height:92,borderRadius:26,opacity:1}
       :stage>=3?{width:'100vw',height:2,borderRadius:0,opacity:0}
       :{width:'min(26rem,64vw)',height:2,borderRadius:2,opacity:1}}
     transition={stage>=3?{width:{duration:.55,ease:MORPH},height:{duration:.3},
        borderRadius:{duration:.3},opacity:{duration:.45,delay:.55,ease:EASE}}
       :{duration:stage===2?.6:.75,ease:MORPH}}>
    <motion.i className="loader4-fill"
      initial={{scaleX:0}}
      animate={stage===0?{scaleX:[0,.125,.25,.375,.5,.625,.75,.875,1]}:{scaleX:1}}
      transition={stage===0?{duration:1.81,delay:.12,times:[0,.497,.569,.641,.713,.785,.856,.928,1],ease:MORPH}:{duration:.3}}/>
    <motion.img src={`${import.meta.env.BASE_URL}images/spark-pair.png`} alt=""
      initial={{opacity:0,scale:.55}} animate={{opacity:stage===1?1:0,scale:stage===1?1:.55}}
      transition={{duration:stage===1?.7:.4,delay:stage===1?.1:0,ease:EASE}}/>
   </motion.div>
   {/* spark rides the fill tip, stepping on each cover landing —
       sibling of the mark so its glow is not clipped by the 2px bar */}
   <motion.i className="loader4-spark"
     initial={{left:'calc(50% - min(13rem,32vw))',opacity:0}}
     animate={stage===0?{opacity:1,left:[0,1,2,3,4,5,6,7,8].map(i=>
        `calc(50% - min(13rem,32vw) + min(${i*3.25}rem,${i*8}vw))`)}
       :{left:'calc(50% + min(13rem,32vw))',opacity:0}}
     transition={stage===0?{duration:1.81,delay:.12,times:[0,.497,.569,.641,.713,.785,.856,.928,1],ease:MORPH,
       opacity:{duration:.3,delay:.12}}:{duration:.35,ease:EASE}}/>
   <div className="loader4-word" aria-hidden="true">
    {'SPARKPAIR'.split('').map((c,i)=><span key={i} className="lw4-mask">
     <motion.span style={{transformOrigin:'0% 100%'}}
       initial={{y:'115%',rotate:4}} animate={{y:stage===1?0:'115%',rotate:stage===1?0:-3}}
       transition={{duration:stage===1?.85:.55,
        delay:stage===1?.1+i*.035:stage===2?(8-i)*.02:0,ease:EASE}}>
      <span className="lw4-in">{c}</span></motion.span>
    </span>)}
   </div>
   <motion.p className="loader4-sub" initial={{opacity:0,y:10}}
     animate={{opacity:stage===1?1:0,y:stage===1?0:10}}
     transition={{duration:stage===1?.7:.4,delay:stage===1?.5:0,ease:EASE}}>SOFTWARE THAT RUNS THE FLOOR — KARACHI</motion.p>
  </div>
  <div className="loader4-strip">
   {covers.map((p,i)=>{const d=i-3,bendY=(Math.abs(d)*Math.abs(d))+'vh'
    /* stacked on the bar: same centre point, sliver scale, flat */
    const onBar={x:(-d*step)+'vw',y:'-'+rise+'vh',scale:.045,rotate:0,rotateY:0,opacity:0}
    return <motion.figure key={p.slug} style={{transformOrigin:'50% 0%'}}
     initial={onBar}
     animate={stage===1
       ?{x:'0vw',y:bendY,scale:1,rotate:d*3.2,rotateY:d*-11,opacity:1}
       :onBar}
     transition={stage===1
       ?{duration:.95,delay:.08+Math.abs(d)*.07,ease:EASE,
         opacity:{duration:.35,delay:.08+Math.abs(d)*.07,ease:'linear'}}
       :stage>=2
       ?{duration:.62,delay:(3-Math.abs(d))*.045,ease:MORPH,
         opacity:{duration:.3,delay:(3-Math.abs(d))*.045+.32,ease:'linear'}}
       :{duration:0}}>
     <img src={p.cover} alt=""/></motion.figure>})}
  </div>
  <motion.div className="loader4-grain" initial={{opacity:0}}
   animate={{opacity:stage>=3?0:.045}} transition={{duration:.8,ease:EASE}}/>
 </div>}
/* BytesPlatform mechanics: pill pair, dots morph to X, ellipse reveal, letter-roll, sub-lists */
function Roll({text}){return <span className="roll" aria-label={text}>{text.split('').map((c,i)=>
 <span className="roll-c" key={i} style={{'--d':(i*16)+'ms'}}><span>{c===' '?'\u00a0':c}</span><span>{c===' '?'\u00a0':c}</span></span>)}</span>}
function Menu({open,setOpen}){
 const [view,setView]=useState('main')
 useEffect(()=>{if(open)setView('main')
  const esc=e=>{if(e.key==='Escape')setOpen(false)}
  addEventListener('keydown',esc);return ()=>removeEventListener('keydown',esc)},[open])
 const go=href=>{setOpen(false);requestAnimationFrame(()=>{const el=document.querySelector(href)
  if(el){if(window.__sparkLenis)window.__sparkLenis.scrollTo(el,{offset:-70,duration:1.3});else el.scrollIntoView({behavior:'smooth'})}})}
 const main=[['Home','#top'],['Work','#work'],['Services','#services'],['Studio','#studio'],['Contact','#contact']]
 return <AnimatePresence>{open&&<motion.div className="menu" role="dialog" aria-label="Menu"
   initial={{clipPath:'ellipse(0% 0% at 100% 0%)'}} animate={{clipPath:'ellipse(142% 142% at 100% 0%)'}}
   exit={{clipPath:'ellipse(0% 0% at 100% 0%)'}} transition={{duration:.6,ease:[.65,0,.35,1]}}>
  <div className="menu-in">
   <p className="menu-label">{view==='main'?'Navigation':view==='services'?'Services':'Work — P.01 to P.10'}</p>
   <AnimatePresence mode="wait">
   {view==='main'&&<motion.nav key="m" className="menu-links" initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-60}} transition={{duration:.45,ease:EASE}}>
    {main.map(([label,href])=><button key={label} onClick={()=>go(href)}><Roll text={label}/><Arrow/></button>)}
    <button onClick={()=>setView('services')}><Roll text="All services"/><span className="menu-sub">06 →</span></button>
    <button onClick={()=>setView('work')}><Roll text="All work"/><span className="menu-sub">10 →</span></button>
   </motion.nav>}
   {view!=='main'&&<motion.nav key={view} className="menu-links small" initial={{opacity:0,x:60}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} transition={{duration:.45,ease:EASE}}>
    <button className="menu-back" onClick={()=>setView('main')}>← Back</button>
    {(view==='services'?services.map(s=>[s.n+'  '+s.t,'#services']):projects.map((p,i)=>['P.'+String(i+1).padStart(2,'0')+'  '+p.name,'#work']))
     .map(([label,href])=><button key={label} onClick={()=>go(href)}><Roll text={label}/><Arrow/></button>)}
   </motion.nav>}
   </AnimatePresence>
   <aside className="menu-meta">
    <p className="menu-tag">Digital solutions <em>that spark</em> growth</p>
    <a href="mailto:hello@sparkpair.dev">hello@sparkpair.dev</a>
    <a href="tel:+923165825495">+92 316 5825495</a>
    <span>Karachi, Pakistan</span><Clock/>
   </aside>
  </div>
 </motion.div>}</AnimatePresence>}
function TopBar({ready}){
 const [scrolled,setScrolled]=useState(false),[open,setOpen]=useState(false)
 useEffect(()=>{const f=()=>setScrolled(scrollY>40);f();addEventListener('scroll',f,{passive:true});return ()=>removeEventListener('scroll',f)},[])
 useEffect(()=>{document.body.style.overflow=open?'hidden':'';if(window.__sparkLenis){open?window.__sparkLenis.stop():window.__sparkLenis.start()}},[open])
 return <><motion.header className={'topbar'+(scrolled&&!open?' scrolled':'')+(open?' menu-open':'')}
  initial={reduced()?false:{y:-28,opacity:0}} animate={ready?{y:0,opacity:1}:{}}
  transition={{delay:.35,duration:.95,ease:EASE}}>
  <a href="#top" className="brand" onClick={()=>setOpen(false)}><img src={`${import.meta.env.BASE_URL}images/spark-pair.png`} alt=""/><span>SPARK<em>PAIR</em></span></a>
  <div className="topbar-right">
   <span className="topbar-clock"><Clock/></span>
   <a className="pill pill-dark liquid" href="#contact" onClick={()=>setOpen(false)}>Start a project <i className="dot"/></a>
   <button className={'pill pill-menu'+(open?' open':'')} aria-expanded={open} aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>
    <span>{open?'Close':'Menu'}</span><i className="dots"><b/><b/></i></button>
  </div>
 </motion.header><Menu open={open} setOpen={setOpen}/></>}
const heroShots=[projects[0],projects[1],projects[5],projects[2]]
function Hero({ready}){
 const [idx,setIdx]=useState(0),ref=useRef(null),typeRef=useRef(null),tiltRef=useRef(null),parRef=useRef(null)
 /* cursor parallax: type drifts against the cursor, stage tilts toward it (depth, no follower) */
 const onParallax=e=>{if(reduced()||!matchMedia('(hover:hover) and (pointer:fine)').matches)return
  if(!parRef.current)parRef.current={
   tx:gsap.quickTo(typeRef.current,'x',{duration:.9,ease:'power3'}),ty:gsap.quickTo(typeRef.current,'y',{duration:.9,ease:'power3'}),
   ry:gsap.quickTo(tiltRef.current,'rotationY',{duration:.8,ease:'power3'}),rx:gsap.quickTo(tiltRef.current,'rotationX',{duration:.8,ease:'power3'}),
   sx:gsap.quickTo(tiltRef.current,'x',{duration:.9,ease:'power3'})}
  const nx=e.clientX/innerWidth*2-1,ny=e.clientY/innerHeight*2-1,q=parRef.current
  q.tx(nx*-14);q.ty(ny*-7);q.ry(nx*5);q.rx(ny*-4);q.sx(nx*10)}
 const offParallax=()=>{const q=parRef.current;if(!q)return;q.tx(0);q.ty(0);q.ry(0);q.rx(0);q.sx(0)}
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end start']})
 const yImg=useTransform(scrollYProgress,[0,1],[0,80])
 useEffect(()=>{if(reduced())return;const i=setInterval(()=>setIdx(v=>(v+1)%heroShots.length),3400);return ()=>clearInterval(i)},[])
 const p=heroShots[idx]
 /* reveal continues the loader: type lines rise out of masks exactly
    like the SPARKPAIR letters (.85s, EASE, stagger), as the black
    halves part along the bar line */
 const line=(text,i,cls)=><span className="h-mask" key={i}>
  <motion.span className={cls} style={{transformOrigin:'0% 100%'}}
   initial={reduced()?false:{y:'115%',rotate:1.4}}
   animate={ready?{y:0,rotate:0}:{}}
   transition={{duration:.85,delay:.12+i*.09,ease:EASE}}>{text}</motion.span></span>
 return <section className="hero hero3" id="top" ref={ref} onPointerMove={onParallax} onPointerLeave={offParallax}>
  <div className="hero-reveal">
  <motion.div className="hero-top"
   initial={reduced()?false:{opacity:0,y:10}} animate={ready?{opacity:1,y:0}:{}}
   transition={{duration:.7,delay:.55,ease:EASE}}>
   <p className="kicker"><i/>Available for new projects — Karachi, Pakistan</p>
   <span className="hero-index">Info — ERP · Apps · Automation</span>
  </motion.div>
  <h1 className="hero-type" ref={typeRef}>{line('SOFTWARE',0)}{line('THAT RUNS',1,'outline')}
   <span className="h-mask"><motion.span style={{transformOrigin:'0% 100%'}}
    initial={reduced()?false:{y:'115%',rotate:1.4}} animate={ready?{y:0,rotate:0}:{}}
    transition={{duration:.85,delay:.3,ease:EASE}}>
    THE <em className="floor-word" style={{'--floor-img':`url(${projects[0].cover})`}}>FLOOR.</em></motion.span></span></h1>
  <div className="hero-grid hero-grid3">
   <motion.div className="hero-copy" initial={reduced()?false:{opacity:0,y:28}} animate={ready?{opacity:1,y:0}:{}} transition={{delay:.68,duration:.85,ease:EASE}}>
    <p className="hero-sub">SparkPair builds ERP, garment systems, apps and automation around how your business actually works — registers out, one system in.</p>
    <div className="hero-cta">
     <FillButton href="#work">See the work <Arrow/></FillButton>
     <FillButton href="#floor" variant="ghost">Watch a lot move</FillButton>
    </div>
    <div className="hero-stats">
     {[[150,'+','Projects'],[8,'','Years'],[98,'%','Satisfaction'],[10,'','Systems live']].map(([n,s,l])=>
      <div key={l}><strong><CountUp to={n} suffix={s}/></strong><span>{l}</span></div>)}
    </div>
   </motion.div>
   <motion.div className="hero-stage" style={{y:reduced()?0:yImg}} initial={reduced()?false:{opacity:0,x:'5vw',scale:.92,rotate:2}} animate={ready?{opacity:1,x:0,scale:1,rotate:0}:{}} transition={{delay:.5,duration:1.15,ease:EASE}}>
    <div className="hero-tilt" ref={tiltRef}>
     <figure>
      <GlImage src={p.shots[0]||p.cover} alt={p.name+' interface'} className="hero-gl"/>
      <figcaption><span>P.{String(projects.indexOf(p)+1).padStart(2,'0')} — {p.name}</span><span>{p.metric}</span></figcaption>
     </figure>
    </div>
    <div className="hero-thumbs">{heroShots.map((s,i)=><button key={s.slug} aria-label={'Show '+s.name} aria-pressed={i===idx} className={i===idx?'on':''} onClick={()=>setIdx(i)}><img src={s.cover} alt=""/></button>)}</div>
   </motion.div>
  </div>
  </div>
  <motion.div className="ticker" aria-hidden="true"
   initial={reduced()?false:{opacity:0,y:16}} animate={ready?{opacity:1,y:0}:{}}
   transition={{duration:.8,delay:1,ease:EASE}}><div className="ticker-track">{[0,1].map(k=><span key={k}>{['Garment ERP','Inventory','Production','POS','eCommerce','AI Automation','Web Apps','Mobile Apps'].map(w=><b key={w}>{w}<i>✦</i></b>)}</span>)}</div></motion.div>
 </section>}
/* Signature: the floor, drawn — a lot travelling the production line */
const stages=[
 ['Order','Style, size ratio and delivery date booked once. The lot card is born here — no register, no re-entry.','Order booked'],
 ['Cutting','Fabric issued against the order, metres deducted from stock the same minute. Wastage visible, not guessed.','Fabric issued'],
 ['Stitching','Line-wise production counts as bundles move. Anyone can answer “lot kahan hai?” without walking the floor.','Bundles moving'],
 ['QC','Checks recorded against the lot. A fail holds the lot with a reason — it cannot quietly slip to packing.','QC passed'],
 ['Packing','Cartons, packing list and dispatch from the same record. Invoice raised from what actually shipped.','Ready to dispatch'],
]
function Floor(){
 const [active,setActive]=useState(0)
 useEffect(()=>{if(reduced())return;const i=setInterval(()=>setActive(v=>(v+1)%stages.length),3200);return ()=>clearInterval(i)},[])
 return <section className="chapter floor" id="floor">
  <SectionHead no="01" title={<>One lot, <em>drawn.</em></>} note="This is the system we sell, drawn as a line. Tap a stage — the lot card travels, the record never breaks."/>
  <div className="floor-board" data-reveal>
   <svg className="floor-svg" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
    <path className="thread-bg" d="M40 160 C 220 40, 340 200, 500 110 S 780 30, 960 130"/>
    <motion.path className="thread" d="M40 160 C 220 40, 340 200, 500 110 S 780 30, 960 130"
     initial={{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true,margin:'-80px'}} transition={{duration:1.8,ease:'easeInOut'}}/>
   </svg>
   <motion.div className="lot-card" animate={{left:(4+active*23)+'%'}} transition={{type:'spring',stiffness:120,damping:18}}>
    <span>LOT 1042</span><strong>{stages[active][2]}</strong>
   </motion.div>
   <div className="floor-nodes">{stages.map(([name],i)=>
    <button key={name} className={'node'+(i===active?' on':'')+(i<active?' done':'')} aria-pressed={i===active} onClick={()=>setActive(i)}>
     <i/><span>{String(i+1).padStart(2,'0')}</span><strong>{name}</strong></button>)}
   </div>
   <AnimatePresence mode="wait">
    <motion.p className="floor-detail" key={active} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.4,ease:EASE}}>
     <strong>{stages[active][0]}.</strong> {stages[active][1]}</motion.p>
   </AnimatePresence>
  </div>
 </section>}
function SectionHead({no,title,note,light}){
 return <div className={'sec-head'+(light?' light':'')} data-reveal>
  <span className="sec-no">{no}</span><h2>{title}</h2>{note&&<p>{note}</p>}</div>}
function Services(){
 const [open,setOpen]=useState(2)
 return <section className="chapter dark" id="services">
  <SectionHead no="02" title={<>What we <em>build</em></>} note="Six practices, one team. Tap a row — this is the whole menu, nothing hidden behind a sales call." light/>
  <div className="acc">{services.map((s,i)=>{
   const on=open===i
   return <div className={'acc-row'+(on?' on':'')} key={s.n}>
    <button className="acc-head" aria-expanded={on} onClick={()=>setOpen(on?-1:i)}>
     <span className="acc-n">{s.n}</span><span className="acc-t">{s.t}</span>
     <span className="acc-plus">{on?'−':'+'}</span></button>
    <AnimatePresence initial={false}>{on&&<motion.div className="acc-body" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.5,ease:EASE}}>
     <p>{s.d}</p><ul className="chips dark-chips">{s.tags.map(t=><li key={t}>{t}</li>)}</ul>
     <a className="acc-link" href="#contact">Start with {s.t.toLowerCase()} <Arrow/></a>
    </motion.div>}</AnimatePresence>
   </div>})}
  </div>
 </section>}
/* Surya index: P.01 rows, preview follows pointer, click expands proof */
function Work(){
 const [hover,setHover]=useState(null),[last,setLast]=useState(0),[open,setOpen]=useState(0),box=useRef(null)
 const mx=useMotionValue(0),my=useMotionValue(0)
 const sx=useSpring(mx,{stiffness:220,damping:26,mass:.5}),sy=useSpring(my,{stiffness:220,damping:26,mass:.5})
 const move=e=>{const r=box.current.getBoundingClientRect();mx.set(e.clientX-r.left);my.set(e.clientY-r.top)}
 return <section className="chapter" id="work">
  <SectionHead no="03" title={<>Work, <em>indexed.</em></>} note="P.01 to P.10 — real systems running real operations. Hover to preview, tap a row for the proof."/>
  <div className="index" ref={box} onMouseMove={move} onMouseLeave={()=>setHover(null)}>
   <motion.div className="index-preview" style={{x:sx,y:sy}} animate={{opacity:hover===null?0:1,scale:hover===null?.9:1,rotate:hover===null?0:(hover%2?2.5:-2.5)}} transition={{duration:.35,ease:EASE}} aria-hidden="true">
    <GlImage src={projects[hover??last].cover} alt="" className="preview-gl" strength={1.5}/>
   </motion.div>
   {projects.map((p,i)=><div className={'index-row'+(open===i?' on':'')} key={p.slug}>
    <button className="index-head" aria-expanded={open===i}
     onMouseEnter={()=>{if(matchMedia('(hover:hover)').matches){setHover(i);setLast(i)}}}
     onClick={()=>setOpen(open===i?-1:i)}>
     <span className="index-code">P.{String(i+1).padStart(2,'0')}</span>
     <span className="index-name">{p.name}</span>
     <span className="index-cat">{p.cat}</span>
     <span className="index-metric">{p.metric}</span>
     <Arrow/>
    </button>
    <AnimatePresence initial={false}>{open===i&&<motion.div className="index-body"
      initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.55,ease:EASE}}>
     <div className="index-detail">
      <GlImage src={p.shots[0]||p.cover} alt={p.name+' screenshot'} className="detail-gl"/>
      <div><p>{p.about}</p>
       <ul className="ticks">{p.deliver.map(d=><li key={d}>{d}</li>)}</ul>
       <ul className="chips">{p.stack.map(t=><li key={t}>{t}</li>)}</ul>
      </div>
     </div>
    </motion.div>}</AnimatePresence>
   </div>)}
  </div>
 </section>}
function Download(){
 return <section className="download" data-reveal>
  <span className="dl-tag">Free download — Windows</span>
  <h2>GarmentsOS PRO <em>v1.0.1</em></h2>
  <p>Our local-first garment ERP, ready to run on your factory PC. Production, inventory, orders and accounts — no cloud dependency on the floor.</p>
  <FillButton href="#contact" variant="light">Get the download <Arrow/></FillButton>
  <GlImage src={projects[0].shots[1]||projects[0].cover} alt="GarmentsOS PRO interface" className="download-gl"/>
 </section>}
function Studio(){
 const [open,setOpen]=useState(null)
 return <section className="chapter" id="studio">
  <SectionHead no="04" title={<>The <em>studio</em></>} note="Two founders, no account managers. The people you meet are the people who build."/>
  <div className="process-pin"><div className="process-track">
   {processSteps.map(s=><article key={s.n}><span>{s.n}</span><h3>{s.t}</h3><p>{s.d}</p></article>)}
   <article className="process-end"><h3>Your floor, next.</h3><a href="#contact">Start a project <Arrow/></a></article>
  </div></div>
  <div className="team">{team.map((m,i)=><article className="member" key={m.name} data-reveal>
   <button className="member-photo" aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>
    <img src={m.photo} alt={m.name}/><span>{open===i?'Close bio':'Read bio'} <Arrow/></span></button>
   <h3>{m.name}</h3><p className="member-role">{m.role} — Karachi</p>
   <AnimatePresence initial={false}>{open===i&&<motion.div className="member-bio" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.5,ease:EASE}}>
    <p>{m.bio}</p><ul className="chips">{m.expertise.map(e=><li key={e}>{e}</li>)}</ul>
    <ul className="ticks">{m.achievements.map(a=><li key={a}>{a}</li>)}</ul>
   </motion.div>}</AnimatePresence>
  </article>)}</div>
 </section>}
function Contact(){
 const [need,setNeed]=useState('ERP / CRM / HRM'),[name,setName]=useState(''),[msg,setMsg]=useState('')
 const href='mailto:hello@sparkpair.dev?subject='+encodeURIComponent('New project — '+need)+
  '&body='+encodeURIComponent('Assalamualaikum SparkPair,\n\nI need: '+need+'\n'+(name?'Name / business: '+name+'\n':'')+(msg?'\n'+msg+'\n':'')+'\n— sent from sparkpair.dev')
 return <section className="chapter dark contact" id="contact">
  <p className="kicker light"><i/>Next project — yours</p>
  <h2 className="contact-title" data-reveal>Let's <em>talk</em><span className="contact-arrow">↗</span></h2>
  <div className="contact-grid">
   <div className="starter">
    <p className="starter-label">I need…</p>
    <div className="need-chips">{services.map(s=><button key={s.n} aria-pressed={need===s.t} className={need===s.t?'on':''} onClick={()=>setNeed(s.t)}>{s.t}</button>)}</div>
    <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name / business" aria-label="Your name or business"/>
    <textarea value={msg} onChange={e=>setMsg(e.target.value)} rows="3" placeholder="One line about the problem — registers, stock, orders…" aria-label="About your project"/>
    <FillButton href={href} variant="orange">Send to hello@sparkpair.dev <Arrow/></FillButton>
   </div>
   <div className="contact-meta">
    <a href="mailto:hello@sparkpair.dev">hello@sparkpair.dev</a>
    <a href="tel:+923165825495">+92 316 5825495</a>
    <span>Karachi, Pakistan</span><Clock/>
    <p>Prefer WhatsApp? Call or message the number above — a founder replies, not a bot.</p>
   </div>
  </div>
 </section>}
function Footer(){
 return <footer className="footer">
  <div className="footer-row"><span>© {new Date().getFullYear()} SparkPair</span>
   <span>Digital solutions <em>that spark</em> growth</span><a href="#top">Back to top ↑</a></div>
  <div className="footer-word" aria-hidden="true">SPARKPAIR</div>
 </footer>}
export default function App(){
 const [loaded,setLoaded]=useState(false),root=useRef(null)
 useEffect(()=>{if(reduced())return
  const lenis=new Lenis({lerp:.09,smoothWheel:true});window.__sparkLenis=lenis
  lenis.on('scroll',ScrollTrigger.update)
  const raf=t=>lenis.raf(t*1000);gsap.ticker.add(raf);gsap.ticker.lagSmoothing(0)
  const anchor=e=>{const a=e.target.closest('a[href^="#"]');if(!a)return
   const el=document.querySelector(a.getAttribute('href'));if(!el)return
   e.preventDefault();lenis.scrollTo(el,{offset:-70,duration:1.35})}
  document.addEventListener('click',anchor)
  return ()=>{document.removeEventListener('click',anchor);gsap.ticker.remove(raf);delete window.__sparkLenis;lenis.destroy()}},[])
 useEffect(()=>{if(!loaded){document.body.style.overflow='hidden';window.__sparkLenis?.stop()}else{window.__sparkLenis?.start();if(!document.querySelector('.menu'))document.body.style.overflow=''}
  if(!loaded||reduced()||!root.current)return
  const mm=gsap.matchMedia()
  const ctx=gsap.context(()=>{
   gsap.utils.toArray('[data-reveal]').forEach(el=>{
    gsap.from(el,{y:36,opacity:0,duration:.95,ease:'power3.out',immediateRender:false,
     scrollTrigger:{trigger:el,start:'top 88%',once:true}})})
   gsap.fromTo('.footer-word',{yPercent:34},{yPercent:0,ease:'none',
    scrollTrigger:{trigger:'.footer',start:'top bottom',end:'bottom bottom',scrub:.6}})
   /* ticker leans with scroll velocity */
   const skew=gsap.quickTo('.ticker-track','skewX',{duration:.4,ease:'power3'})
   ScrollTrigger.create({onUpdate:self=>skew(gsap.utils.clamp(-7,7,self.getVelocity()/-260))})
   /* alive, not loud: FLOOR. image slowly pans inside the letters,
      index/service rows ripple in, contact arrow idles */
   gsap.to('.floor-word',{backgroundPosition:'50% 62%',duration:7,
    yoyo:true,repeat:-1,ease:'sine.inOut'})
   ;[['.index','.index-row'],['.acc','.acc-row']].forEach(([box,row])=>{
    gsap.from(row,{y:28,opacity:0,duration:.8,ease:'power3.out',stagger:.055,
     immediateRender:false,
     scrollTrigger:{trigger:box,start:'top 84%',once:true}})})
   /* scroll parallax: download shot and team photos drift inside their frames */
   gsap.fromTo('.download-gl',{y:-26},{y:26,ease:'none',
    scrollTrigger:{trigger:'.download',start:'top bottom',end:'bottom top',scrub:.6}})
   gsap.utils.toArray('.member-photo img').forEach(img=>{
    gsap.fromTo(img,{yPercent:-6,scale:1.14},{yPercent:6,scale:1.14,ease:'none',
     scrollTrigger:{trigger:img,start:'top bottom',end:'bottom top',scrub:.6}})})
   gsap.to('.contact-arrow',{x:6,y:-6,duration:1.6,yoyo:true,repeat:-1,
    ease:'sine.inOut',display:'inline-block'})
   /* process: pinned horizontal story on desktop */
   mm.add('(min-width:1024px)',()=>{
    const track=document.querySelector('.process-track');if(!track)return
    const dist=()=>Math.max(0,track.scrollWidth-document.querySelector('.process-pin').clientWidth)
    gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.process-pin',start:'top 22%',
     end:()=>'+='+dist(),scrub:.7,pin:true,anticipatePin:1,invalidateOnRefresh:true}})})
  },root)
  ScrollTrigger.refresh();return ()=>{ctx.revert();mm.revert()}},[loaded])
 return <div ref={root} className="app2">
  <Loader onDone={()=>setLoaded(true)}/><TopBar ready={loaded}/>
  <main><Hero ready={loaded}/><Floor/><Services/><Work/><Download/><Studio/><Contact/></main>
  <Footer/></div>}
