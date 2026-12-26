import React,{useEffect,useRef,useState} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {motion,AnimatePresence,useScroll,useTransform,useMotionValue,useSpring} from 'framer-motion'
import {services,projects,team,processSteps} from './data.js'
import {FillButton,Arrow,CountUp,reduced} from './components/widgets.jsx'
gsap.registerPlugin(ScrollTrigger)
const EASE=[.22,1,.36,1]
function Clock(){const [t,setT]=useState('')
 useEffect(()=>{const f=()=>setT(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date()))
  f();const i=setInterval(f,1000);return ()=>clearInterval(i)},[])
 return <span className="clock">KHI {t} PKT</span>}
/* Loader v5: line -> mark swell (overshoot) -> giant wordmark expands ->
   bending covers strip with velocity skew -> curtain lift. Original code,
   mechanics studied from reference descriptions; no assets/code copied. */
function Loader({onDone}){
 const skip=reduced()
 const [stage,setStage]=useState(skip?4:0),[gone,setGone]=useState(skip),[count,setCount]=useState(0)
 useEffect(()=>{if(skip){onDone();return}
  const t0=performance.now();let raf
  const tick=t=>{const k=Math.min(1,(t-t0)/2100);setCount(Math.round(100*(1-Math.pow(1-k,3))));if(k<1)raf=requestAnimationFrame(tick)}
  raf=requestAnimationFrame(tick)
  const timers=[setTimeout(()=>setStage(1),1050),setTimeout(()=>setStage(2),1650),
   setTimeout(onDone,2250),setTimeout(()=>setStage(3),2900),setTimeout(()=>setGone(true),3850)]
  return ()=>{timers.forEach(clearTimeout);cancelAnimationFrame(raf)}},[])
 if(gone)return null
 const covers=projects.slice(0,7)
 return <motion.div className="loader4" aria-hidden="true"
   animate={{y:stage>=3?'-100%':0}} transition={{duration:.9,ease:[.76,0,.24,1]}}>
  <motion.span className="loader4-ghost" initial={{x:'4vw',opacity:0}}
    animate={{x:stage>=2?'-6vw':'4vw',opacity:stage>=1?.07:0}}
    transition={{duration:2.2,ease:[.22,1,.36,1]}}>SPARK</motion.span>
  <div className="loader4-meta tl">SPARKPAIR — STUDIO</div>
  <div className="loader4-meta tr">KARACHI, PK</div>
  <div className="loader4-meta bl">ERP · APPS · AUTOMATION</div>
  <div className="loader4-count">{String(count).padStart(3,'0')}<i>%</i></div>
  <div className="loader4-centre">
   <motion.div className="loader4-mark"
     animate={stage===0?{width:'min(34rem,78vw)',height:3,borderRadius:3,backgroundColor:'rgba(250,249,246,.14)',scale:1}
       :stage===1?{width:128,height:128,borderRadius:34,backgroundColor:'#FAF9F6',scale:[1,1.14,.97,1]}
       :{width:76,height:76,borderRadius:20,backgroundColor:'#FAF9F6',y:-10,scale:1}}
     transition={{duration:stage===1?.8:.6,ease:[.76,0,.24,1]}}>
    {stage===0&&<motion.i className="loader4-fill"
      initial={{scaleX:0}} animate={{scaleX:1}}
      transition={{duration:1.02,ease:[.65,0,.35,1]}}/>}
    <motion.img src={`${import.meta.env.BASE_URL}images/spark-pair.png`} alt=""
      initial={{opacity:0,scale:.3,rotate:-14}}
      animate={{opacity:stage>=1?1:0,scale:stage>=1?1:.3,rotate:stage>=1?0:-14}}
      transition={{type:'spring',stiffness:210,damping:17,delay:stage===1?.22:0}}/>
   </motion.div>
   <motion.div className="loader4-word"
     animate={{letterSpacing:stage>=2?'-0.045em':'0.22em',scale:stage>=2?1:.86}}
     transition={{duration:1.05,ease:[.22,1,.36,1]}}>
    {'SPARKPAIR'.split('').map((c,i)=><span key={i} className="lw4-mask">
     <motion.span className={i>=5?'lw4-orange':''} initial={{y:'118%',rotate:7}}
       animate={{y:stage>=2?0:'118%',rotate:stage>=2?0:7}}
       transition={{duration:.85,delay:stage>=2?i*.05:0,ease:[.22,1,.36,1]}}>{c}</motion.span>
    </span>)}
   </motion.div>
   <motion.p className="loader4-sub" initial={{opacity:0,y:12}}
     animate={{opacity:stage>=2?1:0,y:stage>=2?0:12}}
     transition={{duration:.6,delay:.5,ease:EASE}}>SOFTWARE THAT RUNS THE FLOOR</motion.p>
  </div>
  <motion.div className="loader4-strip"
    initial={{opacity:0,x:'16vw',y:90,skewX:-7}}
    animate={stage>=2?{opacity:1,x:'-12vw',y:0,skewX:0}:{opacity:0,x:'16vw',y:90,skewX:-7}}
    transition={{duration:1.65,ease:[.22,1,.36,1]}}>
   {covers.map((p,i)=>{const d=i-3;return <motion.figure key={p.slug}
     initial={{y:130,rotate:d*7,opacity:0}}
     animate={stage>=2?{y:Math.abs(d)*Math.abs(d)*11,rotate:d*3.4,opacity:1}:{y:130,rotate:d*7,opacity:0}}
     transition={{duration:1.05,delay:stage>=2?Math.abs(d)*.07:0,ease:[.22,1,.36,1]}}
     style={{transformOrigin:'50% 120%'}}>
     <img src={p.cover} alt=""/><figcaption>P.{String(i+1).padStart(2,'0')} — {p.name}</figcaption>
    </motion.figure>})}
  </motion.div>
  <motion.i className="loader4-edge" animate={{scaleX:stage>=3?1:0}}
    transition={{duration:.9,ease:[.76,0,.24,1]}}/>
 </motion.div>}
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
function TopBar(){
 const [scrolled,setScrolled]=useState(false),[open,setOpen]=useState(false)
 useEffect(()=>{const f=()=>setScrolled(scrollY>40);f();addEventListener('scroll',f,{passive:true});return ()=>removeEventListener('scroll',f)},[])
 useEffect(()=>{document.body.style.overflow=open?'hidden':'';if(window.__sparkLenis){open?window.__sparkLenis.stop():window.__sparkLenis.start()}},[open])
 return <><header className={'topbar'+(scrolled&&!open?' scrolled':'')+(open?' menu-open':'')}>
  <a href="#top" className="brand" onClick={()=>setOpen(false)}><img src={`${import.meta.env.BASE_URL}images/spark-pair.png`} alt=""/><span>SPARK<em>PAIR</em></span></a>
  <div className="topbar-right">
   <span className="topbar-clock"><Clock/></span>
   <a className="pill pill-dark liquid" href="#contact" onClick={()=>setOpen(false)}>Start a project <i className="dot"/></a>
   <button className={'pill pill-menu'+(open?' open':'')} aria-expanded={open} aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>
    <span>{open?'Close':'Menu'}</span><i className="dots"><b/><b/></i></button>
  </div>
 </header><Menu open={open} setOpen={setOpen}/></>}
const heroShots=[projects[0],projects[1],projects[5],projects[2]]
function Hero({ready}){
 const [idx,setIdx]=useState(0),ref=useRef(null)
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end start']})
 const yImg=useTransform(scrollYProgress,[0,1],[0,80])
 useEffect(()=>{if(reduced())return;const i=setInterval(()=>setIdx(v=>(v+1)%heroShots.length),3400);return ()=>clearInterval(i)},[])
 const p=heroShots[idx]
 const line=(text,i,cls)=><span className="h-mask" key={i}><motion.span className={cls}
  initial={{y:'112%'}} animate={ready?{y:0}:{}} transition={{delay:.06+i*.11,duration:.95,ease:EASE}}>{text}</motion.span></span>
 return <section className="hero hero3" id="top" ref={ref}>
  <div className="hero-top">
   <p className="kicker"><i/>Available for new projects — Karachi, Pakistan</p>
   <span className="hero-index">Info — ERP · Apps · Automation</span>
  </div>
  <h1 className="hero-type">{line('SOFTWARE',0)}{line('THAT RUNS',1,'outline')}
   <span className="h-mask"><motion.span initial={{y:'112%'}} animate={ready?{y:0}:{}} transition={{delay:.28,duration:.95,ease:EASE}}>
    THE <em className="floor-word" style={{backgroundImage:`url(${projects[0].cover})`}}>FLOOR.</em></motion.span></span></h1>
  <div className="hero-grid hero-grid3">
   <motion.div className="hero-copy" initial={{opacity:0,y:26}} animate={ready?{opacity:1,y:0}:{}} transition={{delay:.5,duration:.8,ease:EASE}}>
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
   <motion.div className="hero-stage" style={{y:reduced()?0:yImg}} initial={{opacity:0,scale:.96}} animate={ready?{opacity:1,scale:1}:{}} transition={{delay:.35,duration:1,ease:EASE}}>
    <AnimatePresence mode="wait">
     <motion.figure key={p.slug} initial={{clipPath:'inset(0 0 100% 0)'}} animate={{clipPath:'inset(0 0 0% 0)'}} exit={{clipPath:'inset(100% 0 0 0)'}} transition={{duration:.65,ease:EASE}}>
      <img src={p.shots[0]||p.cover} alt={p.name+' interface'}/>
      <figcaption><span>P.{String(projects.indexOf(p)+1).padStart(2,'0')} — {p.name}</span><span>{p.metric}</span></figcaption>
     </motion.figure>
    </AnimatePresence>
    <div className="hero-thumbs">{heroShots.map((s,i)=><button key={s.slug} aria-label={'Show '+s.name} aria-pressed={i===idx} className={i===idx?'on':''} onClick={()=>setIdx(i)}><img src={s.cover} alt=""/></button>)}</div>
   </motion.div>
  </div>
  <div className="ticker" aria-hidden="true"><div className="ticker-track">{[0,1].map(k=><span key={k}>{['Garment ERP','Inventory','Production','POS','eCommerce','AI Automation','Web Apps','Mobile Apps'].map(w=><b key={w}>{w}<i>✦</i></b>)}</span>)}</div></div>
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
 const [hover,setHover]=useState(null),[open,setOpen]=useState(0),box=useRef(null)
 const mx=useMotionValue(0),my=useMotionValue(0)
 const sx=useSpring(mx,{stiffness:220,damping:26,mass:.5}),sy=useSpring(my,{stiffness:220,damping:26,mass:.5})
 const move=e=>{const r=box.current.getBoundingClientRect();mx.set(e.clientX-r.left);my.set(e.clientY-r.top)}
 return <section className="chapter" id="work">
  <SectionHead no="03" title={<>Work, <em>indexed.</em></>} note="P.01 to P.10 — real systems running real operations. Hover to preview, tap a row for the proof."/>
  <div className="index" ref={box} onMouseMove={move} onMouseLeave={()=>setHover(null)}>
   <motion.div className="index-preview" style={{x:sx,y:sy}} animate={{opacity:hover===null?0:1,scale:hover===null?.9:1,rotate:hover===null?0:(hover%2?2.5:-2.5)}} transition={{duration:.35,ease:EASE}} aria-hidden="true">
    {hover!==null&&<img src={projects[hover].cover} alt=""/>}
   </motion.div>
   {projects.map((p,i)=><div className={'index-row'+(open===i?' on':'')} key={p.slug}>
    <button className="index-head" aria-expanded={open===i}
     onMouseEnter={()=>{if(matchMedia('(hover:hover)').matches)setHover(i)}}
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
      <img src={p.shots[0]||p.cover} alt={p.name+' screenshot'}/>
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
  <img src={projects[0].shots[1]||projects[0].cover} alt="GarmentsOS PRO interface"/>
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
 useEffect(()=>{if(!loaded)document.body.style.overflow='hidden';else if(!document.querySelector('.menu'))document.body.style.overflow=''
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
   /* process: pinned horizontal story on desktop */
   mm.add('(min-width:1024px)',()=>{
    const track=document.querySelector('.process-track');if(!track)return
    const dist=()=>Math.max(0,track.scrollWidth-document.querySelector('.process-pin').clientWidth)
    gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.process-pin',start:'top 22%',
     end:()=>'+='+dist(),scrub:.7,pin:true,anticipatePin:1,invalidateOnRefresh:true}})})
  },root)
  ScrollTrigger.refresh();return ()=>{ctx.revert();mm.revert()}},[loaded])
 return <div ref={root} className="app2">
  <Loader onDone={()=>setLoaded(true)}/><TopBar/>
  <main><Hero ready={loaded}/><Floor/><Services/><Work/><Download/><Studio/><Contact/></main>
  <Footer/></div>}
