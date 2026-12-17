import React,{useEffect,useRef,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {projects} from '../data.js'
import {Head} from './Sections.jsx'
import {useModal,FillButton,Arrow,reduced,Tilt} from './widgets.jsx'
import {DistortImage} from './gl.jsx'
gsap.registerPlugin(ScrollTrigger)

function CaseModal({p,onClose}){
 const [slide,setSlide]=useState(0),ref=useModal(!!p,onClose)
 useEffect(()=>setSlide(0),[p])
 return <AnimatePresence>{p&&<motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
   onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
  <motion.div ref={ref} className="case" role="dialog" aria-modal="true" aria-label={p.name+' case study'}
   initial={{y:70,opacity:0,rotate:1}} animate={{y:0,opacity:1,rotate:0}} exit={{y:50,opacity:0}}
   transition={{type:'spring',stiffness:210,damping:24,mass:.9}}>
   <button className="case-close" onClick={onClose} aria-label="Close case study">×</button>
   <p className="label"><i/>{p.cat}</p><h3>{p.name}</h3><p className="case-about">{p.about}</p>
   <div className="case-gallery"><AnimatePresence mode="wait">
     <motion.figure key={slide} className="case-shot" initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} transition={{duration:.4}}>
      <img src={p.shots[slide]} alt={p.name+' screenshot '+(slide+1)} loading="lazy"/>
      <figcaption>{p.name} — screen {slide+1} of {p.shots.length}</figcaption></motion.figure></AnimatePresence>
    <div className="case-nav">
     <button onClick={()=>setSlide((slide+p.shots.length-1)%p.shots.length)} aria-label="Previous screenshot">←</button>
     <span>{slide+1} / {p.shots.length}</span>
     <button onClick={()=>setSlide((slide+1)%p.shots.length)} aria-label="Next screenshot">→</button></div></div>
   <div className="case-cols">
    <div><h4>Stack</h4><ul className="chips">{p.stack.map(s=><li key={s}>{s}</li>)}</ul></div>
    <div><h4>Deliverables</h4><ul className="ticks">{p.deliver.map(d=><li key={d}>{d}</li>)}</ul></div>
   </div>
  </motion.div></motion.div>}</AnimatePresence>}

export default function Work(){
 const [sel,setSel]=useState(null)
 const wrap=useRef(null),track=useRef(null),bar=useRef(null)

 useEffect(()=>{
  const open=e=>{
   const p=projects.find(x=>x.slug===e.detail)
   if(p)setSel(p)}
  addEventListener('spark:open-case',open)
  return ()=>removeEventListener('spark:open-case',open)},[])

 useEffect(()=>{if(reduced()||innerWidth<900)return
  const ctx=gsap.context(()=>{
   const amt=()=>track.current.scrollWidth-innerWidth+96
   gsap.to(track.current,{x:()=>-amt(),ease:'none',
    scrollTrigger:{trigger:wrap.current,start:'top top',end:()=>'+='+amt(),
     pin:true,scrub:.7,invalidateOnRefresh:true,
     onUpdate:self=>{
      if(bar.current)bar.current.style.transform=`scaleX(${self.progress})`
      const skew=gsap.utils.clamp(-5,5,self.getVelocity()/-420)
      gsap.to(track.current,{skewX:skew,duration:.35,ease:'power2.out',
       overwrite:'auto',onComplete:()=>gsap.to(track.current,
        {skewX:0,duration:.7,ease:'power3.out'})})
      track.current.querySelectorAll('.work-card').forEach((c,i)=>{
       const r=c.getBoundingClientRect()
       const off=(r.left+r.width/2-innerWidth/2)/innerWidth
       c.style.transform=`rotate(${off*-2.2}deg) translateY(${Math.abs(off)*26}px)`})}}})
  },wrap)
  return ()=>ctx.revert()},[])

 return <><section className="work" id="work" ref={wrap} data-bg="#141311">
  <Head index="03" note="10 systems, live" label="Selected work" ghost="WORK"
   title={<>Systems in the <em className="serif-orange">wild</em></>}/>
  <div className="work-viewport">
   <div className="work-track" ref={track}>{projects.map((p,i)=>(
    <article className="work-card" key={p.name}>
     <Tilt><button className="work-visual" onClick={()=>setSel(p)}
      aria-label={'Open '+p.name+' case study'}>
      <DistortImage src={p.cover} alt={p.name+' — '+p.cat}/>
      <span className="work-caption">{p.cat} — tap for the story</span>
      <span className="work-idx">{String(i+1).padStart(2,'0')}</span>
      <span className="work-pill">{p.name}</span>
      <span className="work-metric">{p.metric}</span></button></Tilt>
     <div className="work-meta"><div><h3>{p.name}</h3><p>{p.desc}</p></div>
      <span className="work-cat">{p.cat}</span></div>
     <ul className="chips">{p.stack.slice(0,4).map(s=><li key={s}>{s}</li>)}</ul>
    </article>))}
    <article className="work-card work-end">
     <h3>Your system<br/>could be <em className="serif-orange">next.</em></h3>
     <a href="#contact">Start a project <Arrow/></a>
    </article>
   </div>
  </div>
  <div className="work-progress" aria-hidden="true"><i ref={bar}/></div>
  <div className="downloads" data-reveal>
   <div><p className="label light"><i/>Downloads</p>
    <h3>GarmentsOS <em className="serif-orange">PRO</em> for Windows</h3>
    <p>Local-first garment ERP — production, inventory, orders and accounts that keep running even when the internet doesn't. Version 1.0.1.</p>
    <ul className="ticks light">{['Local-first, works offline','Production stage tracking','Fabric & accessory stock','Order and accounts management'].map(f=><li key={f}>{f}</li>)}</ul></div>
   <div className="downloads-side">
    <img className="downloads-shot" src={projects[0].shots[0]||projects[0].cover}
     alt="GarmentsOS PRO desktop app screenshot" loading="lazy"/>
    <FillButton href="https://www.sparkpair.dev/downloads/garmentsos-pro" variant="orange">Download for Windows <Arrow/></FillButton></div>
  </div>
 </section>
 <CaseModal p={sel} onClose={()=>setSel(null)}/></>}
