import React,{useEffect,useRef,useState} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {motion,AnimatePresence,useScroll,useTransform} from 'framer-motion'
import {services,projects,team,processSteps} from './data.js'
import {FillButton,Arrow,CountUp,reduced} from './components/widgets.jsx'
gsap.registerPlugin(ScrollTrigger)
const nav=[['Home','#top'],['Work','#work'],['Services','#services'],['Studio','#studio'],['Contact','#contact']]
function Clock(){const [t,setT]=useState('')
 useEffect(()=>{const f=()=>setT(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date()))
  f();const i=setInterval(f,1000);return ()=>clearInterval(i)},[])
 return <span className="clock">KHI {t} PKT</span>}
function Loader({onDone}){
 const skip=reduced();const [n,setN]=useState(skip?100:0),[gone,setGone]=useState(skip)
 useEffect(()=>{if(skip){onDone();return}
  const t0=performance.now();let raf,timer
  const tick=t=>{const p=Math.min(1,(t-t0)/1400);setN(Math.round(100*(1-Math.pow(1-p,3))))
   if(p<1)raf=requestAnimationFrame(tick);else{onDone();timer=setTimeout(()=>setGone(true),750)}}
  raf=requestAnimationFrame(tick);return ()=>{cancelAnimationFrame(raf);clearTimeout(timer)}},[])
 return <AnimatePresence>{!gone&&<motion.div className="loader2" animate={{y:n>=100?'-100%':'0%'}} transition={{duration:.75,ease:[.76,0,.24,1]}}>
  <div className="loader2-word">{'SPARKPAIR'.split('').map((c,i)=><span className="lw-mask" key={i}><motion.span initial={{y:'112%'}} animate={{y:0}} transition={{delay:i*.05,duration:.7,ease:[.22,1,.36,1]}}>{c}</motion.span></span>)}</div>
  <div className="loader2-meta"><span>Karachi — Software Studio</span><span>{n}%</span></div>
  <i className="loader2-line" style={{transform:`scaleX(${n/100})`}}/>
 </motion.div>}</AnimatePresence>}
function TopBar(){
 const [scrolled,setScrolled]=useState(false)
 useEffect(()=>{const f=()=>setScrolled(scrollY>40);f();addEventListener('scroll',f,{passive:true});return ()=>removeEventListener('scroll',f)},[])
 return <header className={'topbar'+(scrolled?' scrolled':'')}>
  <a href="#top" className="brand"><img src="/images/spark-pair.png" alt=""/><span>SPARK<em>PAIR</em></span></a>
  <span className="topbar-mid">ERP · Apps · Automation — Karachi</span>
  <div className="topbar-right"><Clock/><FillButton href="#contact" size="sm">Start a project <Arrow/></FillButton></div>
 </header>}
function Dock(){
 const [active,setActive]=useState('Home')
 useEffect(()=>{const secs=nav.map(([,h])=>document.querySelector(h)).filter(Boolean)
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
   const i=secs.indexOf(e.target);if(i>=0)setActive(nav[i][0])}}),{rootMargin:'-40% 0px -55% 0px'})
  secs.forEach(s=>io.observe(s));return ()=>io.disconnect()},[])
 return <nav className="dock" aria-label="Primary">
  {nav.map(([label,href])=><a key={label} href={href} className={active===label?'on':''} onClick={()=>setActive(label)}>
   {active===label&&<motion.i layoutId="dock-pill" transition={{type:'spring',stiffness:420,damping:34}}/>}
   <span>{label}</span></a>)}
 </nav>}
const heroShots=[projects[0],projects[1],projects[5],projects[2]]
function Hero({ready}){
 const [idx,setIdx]=useState(0),ref=useRef(null)
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end start']})
 const yImg=useTransform(scrollYProgress,[0,1],[0,90]),yType=useTransform(scrollYProgress,[0,1],[0,-60])
 useEffect(()=>{if(reduced())return;const i=setInterval(()=>setIdx(v=>(v+1)%heroShots.length),3400);return ()=>clearInterval(i)},[])
 const p=heroShots[idx]
 return <section className="hero" id="top" ref={ref}>
  <div className="hero-grid">
   <motion.div className="hero-copy" style={{y:reduced()?0:yType}}>
    <p className="kicker"><i/>Available for new projects — Karachi, Pakistan</p>
    <h1>{['Software','that runs','the '].map((line,i)=><span className="h-mask" key={i}><motion.span initial={{y:'112%'}} animate={ready?{y:0}:{}} transition={{delay:.08+i*.1,duration:.95,ease:[.22,1,.36,1]}}>{line}{i===2&&<em>floor.</em>}</motion.span></span>)}</h1>
    <motion.p className="hero-sub" initial={{opacity:0,y:24}} animate={ready?{opacity:1,y:0}:{}} transition={{delay:.45,duration:.8}}>
     SparkPair builds ERP, garment systems, apps and automation around how your business actually works — not the other way round.</motion.p>
    <motion.div className="hero-cta" initial={{opacity:0,y:24}} animate={ready?{opacity:1,y:0}:{}} transition={{delay:.58,duration:.8}}>
     <FillButton href="#work">See the work <Arrow/></FillButton>
     <FillButton href="#services" variant="ghost">What we build</FillButton>
    </motion.div>
    <div className="hero-stats">
     {[[150,'+','Projects delivered'],[8,'','Years of craft'],[98,'%','Client satisfaction'],[12,'','Design awards']].map(([n,s,l])=>
      <div key={l}><strong><CountUp to={n} suffix={s}/></strong><span>{l}</span></div>)}
    </div>
   </motion.div>
   <motion.div className="hero-stage" style={{y:reduced()?0:yImg}} initial={{opacity:0,scale:.96}} animate={ready?{opacity:1,scale:1}:{}} transition={{delay:.3,duration:1,ease:[.22,1,.36,1]}}>
    <AnimatePresence mode="wait">
     <motion.figure key={p.slug} initial={{opacity:0,scale:1.04}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.985}} transition={{duration:.65,ease:[.22,1,.36,1]}}>
      <img src={p.shots[0]||p.cover} alt={p.name+' interface'}/>
      <figcaption><span>{p.name}</span><span>{p.metric}</span></figcaption>
     </motion.figure>
    </AnimatePresence>
    <div className="hero-thumbs">{heroShots.map((s,i)=><button key={s.slug} aria-label={'Show '+s.name} aria-pressed={i===idx} className={i===idx?'on':''} onClick={()=>setIdx(i)}><img src={s.cover} alt=""/></button>)}</div>
    <span className="hero-badge">EST. KARACHI ↗</span>
   </motion.div>
  </div>
  <div className="ticker" aria-hidden="true"><div className="ticker-track">{[0,1].map(k=><span key={k}>{['Garment ERP','Inventory','Production','POS','eCommerce','AI Automation','Web Apps','Mobile Apps'].map(w=><b key={w}>{w}<i>✦</i></b>)}</span>)}</div></div>
 </section>}
function SectionHead({no,title,note,light}){
 return <div className={'sec-head'+(light?' light':'')} data-reveal>
  <span className="sec-no">{no}</span><h2>{title}</h2>{note&&<p>{note}</p>}</div>}
function Services(){
 const [open,setOpen]=useState(2)
 return <section className="chapter dark" id="services">
  <SectionHead no="01" title={<>What we <em>build</em></>} note="Six practices, one team. Tap a row — this is the whole menu, nothing hidden behind a sales call." light/>
  <div className="acc">{services.map((s,i)=>{
   const on=open===i
   return <div className={'acc-row'+(on?' on':'')} key={s.n}>
    <button className="acc-head" aria-expanded={on} onClick={()=>setOpen(on?-1:i)}>
     <span className="acc-n">{s.n}</span><span className="acc-t">{s.t}</span>
     <span className="acc-plus">{on?'−':'+'}</span></button>
    <AnimatePresence initial={false}>{on&&<motion.div className="acc-body" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.5,ease:[.22,1,.36,1]}}>
     <p>{s.d}</p><ul className="chips dark-chips">{s.tags.map(t=><li key={t}>{t}</li>)}</ul>
     <a className="acc-link" href="#contact">Start with {s.t.toLowerCase()} <Arrow/></a>
    </motion.div>}</AnimatePresence>
   </div>})}
  </div>
 </section>}
function Work(){
 const [idx,setIdx]=useState(0),[shot,setShot]=useState(0)
 const p=projects[idx]
 const pick=i=>{setIdx(i);setShot(0)}
 return <section className="chapter" id="work">
  <SectionHead no="02" title={<>Selected <em>work</em></>} note="Real systems, running real operations. Pick a project — the stage changes, the proof stays."/>
  <div className="work-grid">
   <div className="work-stage">
    <AnimatePresence mode="wait">
     <motion.figure key={p.slug+shot} initial={{opacity:0,y:26}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-18}} transition={{duration:.55,ease:[.22,1,.36,1]}}>
      <img src={p.shots[shot]||p.cover} alt={p.name+' screenshot'}/>
     </motion.figure>
    </AnimatePresence>
    <div className="work-shots">{p.shots.map((s,i)=><button key={s} aria-label={'Screenshot '+(i+1)} aria-pressed={i===shot} className={i===shot?'on':''} onClick={()=>setShot(i)}><img src={s} alt=""/></button>)}</div>
    <AnimatePresence mode="wait">
     <motion.div className="work-detail" key={p.slug} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.45}}>
      <div><h3>{p.name}</h3><span className="work-cat">{p.cat} · {p.metric}</span></div>
      <p>{p.about}</p>
      <ul className="ticks">{p.deliver.map(d=><li key={d}>{d}</li>)}</ul>
      <ul className="chips">{p.stack.map(t=><li key={t}>{t}</li>)}</ul>
     </motion.div>
    </AnimatePresence>
   </div>
   <ol className="work-list">{projects.map((pr,i)=><li key={pr.slug}>
    <button className={i===idx?'on':''} aria-pressed={i===idx} onClick={()=>pick(i)} onMouseEnter={()=>{if(matchMedia('(hover:hover)').matches)pick(i)}}>
     <span className="work-idx">{String(i+1).padStart(2,'0')}</span>
     <span className="work-name">{pr.name}</span>
     <span className="work-meta">{pr.cat}</span>
     <Arrow/>
    </button></li>)}
   </ol>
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
  <SectionHead no="03" title={<>The <em>studio</em></>} note="Two founders, no account managers. The people you meet are the people who build."/>
  <div className="process">{processSteps.map(s=><article key={s.n} data-reveal>
   <span>{s.n}</span><h3>{s.t}</h3><p>{s.d}</p></article>)}</div>
  <div className="team">{team.map((m,i)=><article className="member" key={m.name} data-reveal>
   <button className="member-photo" aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>
    <img src={m.photo} alt={m.name}/><span>{open===i?'Close bio':'Read bio'} <Arrow/></span></button>
   <h3>{m.name}</h3><p className="member-role">{m.role} — Karachi</p>
   <AnimatePresence initial={false}>{open===i&&<motion.div className="member-bio" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.5,ease:[.22,1,.36,1]}}>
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
   e.preventDefault();lenis.scrollTo(el,{offset:-76,duration:1.35})}
  document.addEventListener('click',anchor)
  return ()=>{document.removeEventListener('click',anchor);gsap.ticker.remove(raf);delete window.__sparkLenis;lenis.destroy()}},[])
 useEffect(()=>{document.body.style.overflow=loaded?'':'hidden'
  if(!loaded||reduced()||!root.current)return
  const ctx=gsap.context(()=>{
   gsap.utils.toArray('[data-reveal]').forEach(el=>{
    gsap.from(el,{y:36,opacity:0,duration:.95,ease:'power3.out',immediateRender:false,
     scrollTrigger:{trigger:el,start:'top 88%',once:true}})})
   gsap.fromTo('.footer-word',{yPercent:34},{yPercent:0,ease:'none',
    scrollTrigger:{trigger:'.footer',start:'top bottom',end:'bottom bottom',scrub:.6}})
  },root)
  ScrollTrigger.refresh();return ()=>ctx.revert()},[loaded])
 return <div ref={root} className="app2">
  <Loader onDone={()=>setLoaded(true)}/><TopBar/><Dock/>
  <main><Hero ready={loaded}/><Services/><Work/><Download/><Studio/><Contact/></main>
  <Footer/></div>}
