import React,{useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {projects} from '../data.js'
import {Head} from './Sections.jsx'
import {useModal,FillButton,Arrow} from './widgets.jsx'
export const Mock=({p,slide=0,big=false})=>(
 <div className={'mock'+(big?' mock-big':'')} style={{'--hue':p.hue}} aria-hidden="true">
  <div className="mock-bar"><i/><i/><i/><span>{p.name}</span></div>
  <div className="mock-body">
   <div className="mock-side"><b/><b/><b/><b/></div>
   <div className="mock-main">
    <div className="mock-kpis">{[0,1,2].map(i=><span key={i}><small>{['Orders','Stock','Revenue'][i]}</small>
     <strong>{[(128+slide*17)+'','94%','Rs '+(42+slide*9)+'L'][i]}</strong></span>)}</div>
    <div className="mock-chart">{[38,62,45,80,56,92,70,100].map((h,i)=>(
     <i key={i} style={{height:((h+slide*13+i*7)%85+15)+'%'}}/>))}</div>
    <div className="mock-rows"><b/><b/><b/></div>
   </div></div>
  <span className="mock-metric">{p.metric}</span>
 </div>)
function CaseModal({p,onClose}){
 const [slide,setSlide]=useState(0),ref=useModal(!!p,onClose)
 return <AnimatePresence>{p&&<motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
   onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
  <motion.div ref={ref} className="case" role="dialog" aria-modal="true" aria-label={p.name+' case study'}
   initial={{y:70,opacity:0,rotate:1}} animate={{y:0,opacity:1,rotate:0}} exit={{y:50,opacity:0}}
   transition={{duration:.55,ease:[.22,1,.36,1]}}>
   <button className="case-close" onClick={onClose} aria-label="Close case study">×</button>
   <p className="label"><i/>{p.cat}</p><h3>{p.name}</h3><p className="case-about">{p.about}</p>
   <div className="case-gallery"><AnimatePresence mode="wait">
     <motion.div key={slide} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} transition={{duration:.4}}>
      <Mock p={p} slide={slide} big/></motion.div></AnimatePresence>
    <div className="case-nav">
     <button onClick={()=>setSlide((slide+2)%3)} aria-label="Previous visual">←</button>
     <span>{slide+1} / 3</span>
     <button onClick={()=>setSlide((slide+1)%3)} aria-label="Next visual">→</button></div></div>
   <div className="case-cols">
    <div><h4>Stack</h4><ul className="chips">{p.stack.map(s=><li key={s}>{s}</li>)}</ul></div>
    <div><h4>Deliverables</h4><ul className="ticks">{p.deliver.map(d=><li key={d}>{d}</li>)}</ul></div>
   </div>
  </motion.div></motion.div>}</AnimatePresence>}
export default function Work(){
 const [sel,setSel]=useState(null)
 return <><section className="work" id="work">
  <Head label="Selected work" ghost="WORK" title={<>Systems in the <em className="serif-orange">wild</em></>}/>
  <div className="work-grid">{projects.map((p,i)=>(
   <article className={'work-card'+(i%2?' offset':'')} key={p.name} data-reveal>
    <button className="work-visual" onClick={()=>setSel(p)} data-cursor="VIEW"
     aria-label={'Open '+p.name+' case study'}>
     <span className="work-par" data-parallax><Mock p={p}/></span>
     <span className="work-idx">{String(i+1).padStart(2,'0')}</span></button>
    <div className="work-meta"><div><h3>{p.name}</h3><p>{p.desc}</p></div>
     <span className="work-cat">{p.cat}</span></div>
    <ul className="chips">{p.stack.slice(0,4).map(s=><li key={s}>{s}</li>)}</ul>
   </article>))}</div>
  <div className="downloads" data-reveal>
   <div><p className="label light"><i/>Downloads</p>
    <h3>GarmentsOS <em className="serif-orange">PRO</em> for Windows</h3>
    <p>Local-first garment ERP — production, inventory, orders and accounts that keep running even when the internet doesn't. Version 1.0.1.</p>
    <ul className="ticks light">{['Local-first, works offline','Production stage tracking','Fabric & accessory stock','Order and accounts management'].map(f=><li key={f}>{f}</li>)}</ul></div>
   <FillButton href="https://www.sparkpair.dev/downloads/garmentsos-pro" variant="orange">Download for Windows <Arrow/></FillButton>
  </div>
 </section>
 <CaseModal p={sel} onClose={()=>setSel(null)}/></>}
