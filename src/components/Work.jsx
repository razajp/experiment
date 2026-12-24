import React,{useEffect,useRef,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import gsap from 'gsap'
import {projects} from '../data.js'
import {Head} from './Sections.jsx'
import {useModal,FillButton,Arrow,reduced,liquidProps} from './widgets.jsx'

const code=p=>p.name.split(/[^A-Za-z]+/).filter(Boolean).map(w=>w[0]).join('').slice(0,3).toUpperCase()

function CaseModal({p,onClose}){
 const [slide,setSlide]=useState(0),ref=useModal(!!p,onClose)
 useEffect(()=>setSlide(0),[p])
 return <AnimatePresence>{p&&<motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
   onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
  <motion.div ref={ref} className="case" role="dialog" aria-modal="true" aria-label={p.name+' case study'}
   initial={{y:60,opacity:0}} animate={{y:0,opacity:1}} exit={{y:40,opacity:0}}
   transition={{duration:.5,ease:[.22,1,.36,1]}}>
   <button className="case-close liquid" {...liquidProps} onClick={onClose} aria-label="Close case study">×</button>
   <p className="label"><i/>{p.cat} — {p.metric}</p><h3>{p.name}</h3>
   <p className="case-about">{p.desc}</p><p className="case-about">{p.about}</p>
   <div className="case-gallery"><AnimatePresence mode="wait">
     <motion.figure key={slide} className="case-shot" initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} transition={{duration:.4}}>
      <img src={p.shots[slide]} alt={p.name+' screenshot '+(slide+1)} loading="lazy"/>
      <figcaption>{p.name} — screen {slide+1} of {p.shots.length}</figcaption></motion.figure></AnimatePresence>
    <div className="case-nav">
     <button className="liquid" {...liquidProps} onClick={()=>setSlide((slide+p.shots.length-1)%p.shots.length)} aria-label="Previous screenshot"><span>←</span></button>
     <span>{slide+1} / {p.shots.length}</span>
     <button className="liquid" {...liquidProps} onClick={()=>setSlide((slide+1)%p.shots.length)} aria-label="Next screenshot"><span>→</span></button></div></div>
   <div className="case-cols">
    <div><h4>Stack</h4><ul className="chips">{p.stack.map(s=><li key={s}>{s}</li>)}</ul></div>
    <div><h4>What we built</h4><ul className="ticks">{p.deliver.map(d=><li key={d}>{d}</li>)}</ul></div>
   </div>
  </motion.div></motion.div>}</AnimatePresence>}

export default function Work(){
 const [sel,setSel]=useState(null),[hover,setHover]=useState(null)
 const preview=useRef(null),list=useRef(null)

 useEffect(()=>{
  const open=e=>{const p=projects.find(x=>x.slug===e.detail);if(p)setSel(p)}
  addEventListener('spark:open-case',open)
  return ()=>removeEventListener('spark:open-case',open)},[])

 useEffect(()=>{
  if(reduced()||!matchMedia('(hover:hover) and (pointer:fine)').matches)return
  const el=preview.current
  const xTo=gsap.quickTo(el,'x',{duration:.55,ease:'power3'}),
        yTo=gsap.quickTo(el,'y',{duration:.55,ease:'power3'}),
        rTo=gsap.quickTo(el,'rotation',{duration:.6,ease:'power3'})
  let lastX=0
  const move=e=>{
   const r=list.current.getBoundingClientRect()
   xTo(e.clientX-r.left);yTo(e.clientY-r.top)
   rTo(gsap.utils.clamp(-7,7,(e.clientX-lastX)*.45));lastX=e.clientX}
  const node=list.current
  node.addEventListener('mousemove',move)
  return ()=>node.removeEventListener('mousemove',move)},[])

 return <><section className="work" id="work">
  <Head label="02 — Work index" note="*hover karo, system dikhega*"
   title={<>Systems in the <em className="serif-orange">wild</em></>}/>
  <div className="work-index" ref={list} onMouseLeave={()=>setHover(null)}>
   <div className="work-preview" ref={preview} aria-hidden="true"
    data-on={hover?'1':'0'}>
    {projects.map(p=><img key={p.slug} src={p.shots[0]||p.cover} alt=""
     className={hover===p.slug?'on':''} loading="lazy"/>)}
    <span>{hover?projects.find(p=>p.slug===hover).metric:''}</span>
   </div>
   {projects.map((p,i)=>(
    <button className="work-row" key={p.slug} data-reveal
     onMouseEnter={()=>setHover(p.slug)} onFocus={()=>setHover(p.slug)}
     onClick={()=>setSel(p)} aria-label={'Open '+p.name+' case study'}>
     <span className="work-code">P.{String(i+1).padStart(2,'0')} {code(p)}</span>
     <span className="work-name">{p.name}</span>
     <span className="work-thumb"><img src={p.shots[0]||p.cover} alt="" loading="lazy"/></span>
     <span className="work-cat">{p.cat}</span>
     <span className="work-metric">{p.metric}</span>
     <span className="work-arrow" aria-hidden="true"><Arrow/></span>
    </button>))}
  </div>
  <div className="downloads" id="downloads" data-reveal>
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
