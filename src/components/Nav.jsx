import React,{useCallback,useEffect,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {Logo,useModal,Arrow} from './widgets.jsx'

const links=[
 ['Services','#services','/images/embroideryos/embroideryos.webp','EmbroideryOS — production system'],
 ['Work','#work','/images/garmentsos-pro/garmentsos-pro.webp','GarmentsOS PRO — garment ERP'],
 ['Process','#process','/images/textradeos/textradeos.webp','TexTradeOS — textile trading'],
 ['Team','#team','/hasan.webp','Hasan Raza — co-founder'],
 ['Contact','#contact','/images/novainvoice/novainvoice.webp','Nova Invoice — FBR invoicing'],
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
 const [active,setActive]=useState(1)
 const close=useCallback(()=>setOpen(false),[])
 const panelRef=useModal(open,close)
 useEffect(()=>{
  const fn=()=>setScrolled(scrollY>40)
  fn();addEventListener('scroll',fn,{passive:true})
  return ()=>removeEventListener('scroll',fn)},[])
 useEffect(()=>{
  const lenis=window.__sparkLenis
  if(open)lenis?.stop();else lenis?.start()},[open])
 const go=()=>{window.__sparkLenis?.start();setOpen(false)}
 const [, , img,cap]=links[active]
 return <>
 <header className={'nav'+(scrolled&&!open?' scrolled':'')+(open?' open':'')}>
  <a href="#top" aria-label="SparkPair home" onClick={open?go:undefined}>
   <Logo light={open}/></a>
  <div className="nav-right">
   <KarachiClock className="nav-clock"/>
   <a className="nav-start" href="#contact" data-cursor="OPEN">
    Start a project <Arrow/></a>
   <button className="menu-btn" aria-expanded={open} aria-controls="site-menu"
    aria-label={open?'Close menu':'Open menu'} data-cursor="MENU"
    onClick={()=>setOpen(!open)}>
    <span className="menu-btn-label">{open?'Close':'Menu'}</span>
    <span className="menu-btn-lines" aria-hidden="true"><i/><i/></span>
   </button>
  </div>
 </header>
 <AnimatePresence>{open&&
 <motion.div ref={panelRef} id="site-menu" className="menu" role="dialog"
   aria-modal="true" aria-label="Site menu"
   initial={{clipPath:'inset(0 0 100% 0)'}}
   animate={{clipPath:'inset(0 0 0% 0)'}}
   exit={{clipPath:'inset(0 0 100% 0)'}}
   transition={{duration:.65,ease:[.76,0,.24,1]}}>
  <div className="menu-grid">
   <nav className="menu-links" aria-label="Menu">
    {links.map(([t,h],i)=>(
     <span className="menu-mask" key={t}>
      <motion.a href={h} onClick={go} data-cursor="OPEN"
       onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)}
       initial={{y:'112%'}} animate={{y:'0%'}}
       transition={{delay:.18+i*.07,duration:.75,ease:[.22,1,.36,1]}}>
       <small>0{i+1}</small>
       <span className="menu-roll"><span>{t}</span>
        <span className="menu-roll-alt" aria-hidden="true">{t}</span></span>
      </motion.a>
     </span>))}
   </nav>
   <motion.figure className="menu-figure"
    initial={{opacity:0,y:32}} animate={{opacity:1,y:0}}
    transition={{delay:.4,duration:.8,ease:[.22,1,.36,1]}}>
    <AnimatePresence mode="popLayout">
     <motion.img key={img} src={img} alt=""
      initial={{opacity:0,scale:1.06}} animate={{opacity:1,scale:1}}
      exit={{opacity:0}} transition={{duration:.45,ease:'easeOut'}}/>
    </AnimatePresence>
    <figcaption>{cap}</figcaption>
   </motion.figure>
  </div>
  <motion.div className="menu-foot"
   initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.55,duration:.6}}>
   <a href="mailto:hello@sparkpair.dev">hello@sparkpair.dev</a>
   <a href="tel:+923165825495">+92 316 5825495</a>
   <span className="menu-socials">
    <a href="#contact" onClick={go}>LinkedIn</a>
    <a href="#contact" onClick={go}>Instagram</a>
    <a href="#contact" onClick={go}>GitHub</a>
   </span>
   <KarachiClock className="menu-clock"/>
  </motion.div>
 </motion.div>}
 </AnimatePresence></>}
