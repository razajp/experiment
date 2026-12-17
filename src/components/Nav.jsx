import React,{useEffect,useRef,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {Logo,Magnetic} from './widgets.jsx'
const links=[['Services','#services'],['Work','#work'],['Process','#process'],['Team','#team'],['Contact','#contact']]
export default function Nav(){
 const [open,setOpen]=useState(false),[hidden,setHidden]=useState(false),last=useRef(0)
 useEffect(()=>{const fn=()=>{const y=scrollY;setHidden(y>last.current&&y>320&&!open);last.current=y}
  addEventListener('scroll',fn,{passive:true});return ()=>removeEventListener('scroll',fn)},[open])
 useEffect(()=>{document.body.style.overflow=open?'hidden':''},[open])
 return <>
 <motion.header className="nav" animate={{y:hidden?-110:0}} transition={{duration:.45,ease:[.22,1,.36,1]}}>
  <a href="#top" aria-label="SparkPair home"><Logo/></a>
  <nav className="nav-links" aria-label="Primary">{links.map(([t,h])=>(
   <a key={t} href={h} className="roll"><span>{t}</span><span aria-hidden="true">{t}</span></a>))}</nav>
  <span className="nav-cta"><Magnetic><a className="btn btn-dark btn-sm" href="#contact" data-cursor="OPEN"><span className="btn-fill"/><span className="btn-label">Start a project</span></a></Magnetic></span>
  <button className="burger" aria-expanded={open} aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>
   <i/><i/></button>
 </motion.header>
 <AnimatePresence>{open&&<motion.div className="menu" role="dialog" aria-modal="true" aria-label="Menu"
   initial={{clipPath:'inset(0 0 100% 0)'}} animate={{clipPath:'inset(0 0 0% 0)'}} exit={{clipPath:'inset(0 0 100% 0)'}}
   transition={{duration:.6,ease:[.76,0,.24,1]}}>
  <button className="menu-close" onClick={()=>setOpen(false)} aria-label="Close menu">×</button>
  <nav aria-label="Menu">{links.map(([t,h],i)=>(
   <span className="menu-mask" key={t}><motion.a href={h} onClick={()=>setOpen(false)}
    initial={{y:'110%'}} animate={{y:'0%'}} transition={{delay:.15+i*.07,duration:.7,ease:[.22,1,.36,1]}}>
    <small>0{i+1}</small>{t}</motion.a></span>))}</nav>
  <p className="menu-foot">hello@sparkpair.dev — Karachi, Pakistan</p>
 </motion.div>}</AnimatePresence></>}
