import React,{useCallback,useEffect,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {Logo,useModal,reduced} from './widgets.jsx'

const links=[
 ['Home','#top',false],
 ['Services','#services',true],
 ['Work','#work',true],
 ['Process','#process',false],
 ['Team','#team',false],
 ['Contact','#contact',true],
]

export function KarachiClock({className=''}){
 const [time,setTime]=useState('')
 useEffect(()=>{
  const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',
   hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})
  const tick=()=>setTime(fmt.format(new Date()))
  tick();const id=setInterval(tick,1000)
  return ()=>clearInterval(id)},[])
 return <span className={className}>Karachi {time} PKT</span>}

export default function Nav(){
 const [open,setOpen]=useState(false),[scrolled,setScrolled]=useState(false)
 const [hovered,setHovered]=useState(null),[active,setActive]=useState('Home')
 const close=useCallback(()=>setOpen(false),[])
 const wrapRef=useModal(open,close)
 useEffect(()=>{
  const fn=()=>setScrolled(scrollY>40)
  fn();addEventListener('scroll',fn,{passive:true})
  return ()=>removeEventListener('scroll',fn)},[])
 useEffect(()=>{
  const lenis=window.__sparkLenis
  if(open)lenis?.stop();else lenis?.start()},[open])
 const go=name=>()=>{window.__sparkLenis?.start();setActive(name);setOpen(false)}
 const still=reduced()
 return <div ref={wrapRef}>
 <header className={'nav'+(scrolled&&!open?' scrolled':'')+(open?' open':'')}>
  <a href="#top" aria-label="SparkPair home" tabIndex={open?-1:undefined}
   onClick={open?go('Home'):undefined}>
   <Logo/></a>
  <div className="nav-right">
   <a className="nav-pill nav-start" href="#contact" data-cursor="OPEN"
    tabIndex={open?-1:undefined}>
    <span className="nav-pill-roll">
     <span>Start a project <i aria-hidden="true">•</i></span>
     <span aria-hidden="true">→ Start a project</span>
    </span></a>
   <button className="nav-pill menu-btn" aria-expanded={open} aria-controls="site-menu"
    aria-label={open?'Close menu':'Open menu'} data-cursor="MENU"
    data-autofocus={open||undefined}
    onClick={()=>setOpen(!open)}>
    {open?<span>Close <i aria-hidden="true">✕</i></span>
     :<span>Menu <i aria-hidden="true">••</i></span>}
   </button>
  </div>
 </header>
 <AnimatePresence>{open&&<>
  <motion.div className="menu-backdrop" aria-hidden="true" onClick={close}
   initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
   transition={{duration:still?0:.35}}/>
  <motion.div id="site-menu" className="menu" role="dialog"
   aria-modal="true" aria-label="Site menu"
   initial={still?{opacity:0}:{opacity:0,x:56,y:-14,scale:.94}}
   animate={{opacity:1,x:0,y:0,scale:1}}
   exit={still?{opacity:0}:{opacity:0,x:64,y:-10,scale:.96}}
   transition={still?{duration:0}
    :{type:'spring',stiffness:280,damping:27,mass:.9}}>
   <p className="menu-label">Navigation</p>
   <nav className="menu-links" aria-label="Menu"
    onMouseLeave={()=>setHovered(null)}>
    {links.map(([t,h,arrow],i)=>(
     <motion.a key={t} href={h} onClick={go(t)} data-cursor="OPEN"
      className={active===t?'active':undefined}
      aria-current={active===t?'page':undefined}
      onMouseEnter={()=>setHovered(t)} onFocus={()=>setHovered(t)}
      onBlur={()=>setHovered(null)}
      initial={still?false:{opacity:0,x:28}}
      animate={{opacity:1,x:0}}
      transition={{delay:still?0:.16+i*.06,duration:.55,ease:[.22,1,.36,1]}}>
      {hovered===t&&<motion.span className="menu-hover" aria-hidden="true"
       layoutId="menu-hover"
       transition={{type:'spring',stiffness:420,damping:34,mass:.8}}/>}
      <span className="menu-link-text">{t}
       {active===t&&<i className="menu-dot" aria-hidden="true"/>}</span>
      <span className={'menu-arrow'+(arrow||hovered===t?' show':'')}
       aria-hidden="true">{hovered===t?'↗':'→'}</span>
     </motion.a>))}
   </nav>
   <motion.div className="menu-foot"
    initial={still?false:{opacity:0,y:14}} animate={{opacity:1,y:0}}
    transition={{delay:still?0:.5,duration:.5,ease:[.22,1,.36,1]}}>
    <span className="menu-pills">
     <a className="menu-chip" href="https://www.sparkpair.dev/downloads"
      target="_blank" rel="noreferrer">Downloads</a>
     <a className="menu-chip" href="mailto:hello@sparkpair.dev">
      hello@sparkpair.dev</a>
    </span>
    <span className="menu-socials">
     <a href="#top" onClick={go('Home')} aria-label="LinkedIn (placeholder)">in</a>
     <a href="#top" onClick={go('Home')} aria-label="GitHub (placeholder)">gh</a>
     <a href="#top" onClick={go('Home')} aria-label="Instagram (placeholder)">ig</a>
    </span>
   </motion.div>
  </motion.div>
 </>}</AnimatePresence></div>}
