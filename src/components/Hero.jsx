import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Split, Magnetic, reduced } from './widgets.jsx'
export default function Hero({ ready }){
  const ref=useRef(null), blob=useRef(null)
  useEffect(()=>{ if(!ready||reduced()) return
    const ctx=gsap.context(()=>{
      const tl=gsap.timeline({defaults:{ease:'power4.out'}})
      tl.from('.hero .char',{yPercent:115,rotate:8,duration:1.1,stagger:.035})
        .from('.hero-meta > *',{y:30,opacity:0,duration:.8,stagger:.1},'-=.6')
        .from('.hero-badge',{scale:0,rotate:-40,duration:.9,ease:'back.out(1.6)'},'-=.7')
        .from('.hero-marquee',{yPercent:100,duration:.8},'-=.6')
    },ref); return ()=>ctx.revert() },[ready])
  const move=e=>{ if(!blob.current) return
    const x=(e.clientX/innerWidth-.5)*120, y=(e.clientY/innerHeight-.5)*80
    gsap.to(blob.current,{x,y,duration:1.2,ease:'power3.out'}) }
  return <section className="hero" id="top" ref={ref} onMouseMove={move}>
    <div className="hero-blob" ref={blob} aria-hidden="true"/>
    <div className="hero-grid" aria-hidden="true"/>
    <div className="hero-badge" aria-hidden="true">
      <svg viewBox="0 0 100 100"><defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs>
      <text><textPath href="#circ">CREATIVE SOFTWARE STUDIO • KARACHI • </textPath></text></svg>
      <span>↓</span></div>
    <p className="hero-kicker hero-meta"><span>●</span> SparkPair — creative software studio</p>
    <h1 className="hero-title">
      <Split text="WE BUILD"/><br/>
      <Split text="SOFTWARE" className="outline"/><br/>
      <span className="hero-line3"><Split text="THAT"/><em><Split text="MOVES"/></em></span>
    </h1>
    <div className="hero-meta hero-bottom">
      <p>Custom ERP, garment systems, web apps &amp; AI automation — engineered around how your business actually runs.</p>
      <Magnetic className="btn-lime" label="OPEN" href="#work"
        onClick={e=>{e.preventDefault();document.querySelector('#work')?.scrollIntoView({behavior:'smooth'})}}>
        See the work ↗</Magnetic>
      <div className="scroll-hint" aria-hidden="true"><span/>Scroll</div>
    </div>
    <div className="hero-marquee" aria-hidden="true"><div className="marquee-track">
      {Array.from({length:8}).map((_,i)=><span key={i}>ERP ✦ GARMENT SYSTEMS ✦ WEB APPS ✦ AI AUTOMATION ✦ </span>)}
    </div></div>
  </section>
}
