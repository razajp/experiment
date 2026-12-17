import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Magnetic } from './widgets.jsx'
const LINKS=[['Work','#work'],['Services','#services'],['Process','#process'],['Contact','#contact']]
export default function Nav(){
  const [open,setOpen]=useState(false)
  const go=(e,href)=>{e.preventDefault();setOpen(false);
    document.querySelector(href)?.scrollIntoView({behavior:'smooth'})}
  return <>
  <header className="nav">
    <a className="logo" href="#top" onClick={e=>go(e,'#top')} data-cursor="OPEN">SPARK<span>PAIR</span><i>®</i></a>
    <nav className="nav-links" aria-label="Primary">
      {LINKS.map(([t,h])=><a key={t} href={h} onClick={e=>go(e,h)} className="roll"><span>{t}</span><span aria-hidden="true">{t}</span></a>)}
    </nav>
    <Magnetic className="nav-cta" label="OPEN" href="#contact" onClick={e=>go(e,'#contact')}>Start a project</Magnetic>
    <button className="burger" aria-expanded={open} aria-label="Toggle menu" onClick={()=>setOpen(!open)}>
      <span className={open?'x1':''}/><span className={open?'x2':''}/></button>
  </header>
  <AnimatePresence>{open && (
    <motion.div className="menu-overlay" initial={{clipPath:'inset(0 0 100% 0)'}}
      animate={{clipPath:'inset(0 0 0% 0)'}} exit={{clipPath:'inset(0 0 100% 0)'}}
      transition={{duration:.7,ease:[.76,0,.24,1]}}>
      {LINKS.map(([t,h],i)=>(
        <motion.a key={t} href={h} onClick={e=>go(e,h)} data-cursor="OPEN"
          initial={{y:80,opacity:0,rotate:3}} animate={{y:0,opacity:1,rotate:0}}
          transition={{delay:.15+i*.08,duration:.7,ease:[.22,1,.36,1]}}>
          <small>0{i+1}</small>{t}</motion.a>))}
      <p>Karachi — working worldwide</p>
    </motion.div>)}</AnimatePresence></>
}
