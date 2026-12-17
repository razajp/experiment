import React,{useEffect,useRef} from 'react'
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {FillButton,CountUp,Arrow,reduced} from './widgets.jsx'
import {projects} from '../data.js'
gsap.registerPlugin(ScrollTrigger)

const stats=[[150,'+','Projects delivered'],[8,'yrs','Experience'],
 [98,'%','Client satisfaction'],[12,'','Design Awards']]
const product=projects[0]

export default function Hero({ready}){
 const ref=useRef(null),panelRef=useRef(null)

 useEffect(()=>{if(reduced()||!ready)return
  const ctx=gsap.context(()=>{
   const tl=gsap.timeline({defaults:{ease:'power4.out'}})
   tl.fromTo('.hero-top>*',{opacity:0,y:18},{opacity:1,y:0,duration:.8,stagger:.1})
    .fromTo('.h-line-in',{yPercent:118,rotate:2.5},
     {yPercent:0,rotate:0,duration:1.15,stagger:.13},'-=.45')
    .fromTo('.h-chip',{scaleX:.35,opacity:0},
     {scaleX:1,opacity:1,duration:.9,ease:'expo.out'},'-=.75')
    .fromTo('.hero-panel',{clipPath:'inset(100% 0 0 0 round 1.25rem)'},
     {clipPath:'inset(0% 0 0 0 round 1.25rem)',duration:1.15,ease:'expo.out'},'-=.85')
    .fromTo('.hero-panel img',{scale:1.28},{scale:1.02,duration:1.4,ease:'expo.out'},'<')
    .fromTo('.hero-meta>*',{opacity:0,y:26},
     {opacity:1,y:0,duration:.85,stagger:.1},'-=1')
    .fromTo('.hero-line path',{strokeDashoffset:1},
     {strokeDashoffset:0,duration:1.5,ease:'power2.inOut'},'-=1.1')
    .fromTo('.wm-letter',{yPercent:112},
     {yPercent:0,duration:1,stagger:.045,ease:'expo.out'},'-=1.15')
    .fromTo('.hero-stats>div',{opacity:0,y:20},
     {opacity:1,y:0,duration:.7,stagger:.07},'-=.65')

   const scrub={trigger:ref.current,start:'top top',end:'bottom top',scrub:.7}
   gsap.to('.hero-word',{yPercent:34,opacity:.12,ease:'none',scrollTrigger:scrub})
   gsap.to('.hero-main',{yPercent:-7,ease:'none',scrollTrigger:scrub})
   gsap.to('.hero-panel',{y:-56,ease:'none',scrollTrigger:scrub})
   gsap.to('.hero-line',{yPercent:16,opacity:.15,ease:'none',scrollTrigger:scrub})
   gsap.to('.hero-bolt',{yPercent:-22,rotate:-4,ease:'none',scrollTrigger:scrub})
  },ref)

  const panel=panelRef.current
  const tilt=e=>{
   const r=panel.getBoundingClientRect()
   const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
   gsap.to(panel,{rotateY:x*5,rotateX:y*-5,transformPerspective:900,
    duration:.6,ease:'power3.out'})}
  const untilt=()=>gsap.to(panel,{rotateX:0,rotateY:0,duration:.8,ease:'power3.out'})
  if(panel&&matchMedia('(hover:hover) and (pointer:fine)').matches){
   panel.addEventListener('pointermove',tilt)
   panel.addEventListener('pointerleave',untilt)}
  return ()=>{panel?.removeEventListener('pointermove',tilt)
   panel?.removeEventListener('pointerleave',untilt);ctx.revert()}
 },[ready])

 return <section className="hero" id="top" ref={ref}>
  <svg className="hero-bolt" viewBox="0 0 100 160" aria-hidden="true">
   <path d="M58 4 16 88h26L34 156 88 62H58Z" fill="none"
    stroke="rgba(17,17,17,.09)" strokeWidth="1.2"/>
  </svg>
  <svg className="hero-line" viewBox="0 0 1440 900" preserveAspectRatio="none"
   aria-hidden="true">
   <path d="M-40 690 C 300 560, 520 800, 840 640 S 1260 380, 1500 470"
    fill="none" stroke="#E8481F" strokeWidth="2" pathLength="1"
    strokeDasharray="1" strokeDashoffset="1"/>
  </svg>

  <div className="hero-top">
   <p><span className="badge"><i className="dot-live"/> Available for new projects</span></p>
   <p className="serving-line">Software studio — Karachi, serving brands worldwide</p>
  </div>

  <div className="hero-main">
   <h1 className="hero-h">
    <span className="h-line"><span className="h-line-in">Digital</span></span>
    <span className="h-line"><span className="h-line-in">solutions
     <span className="h-chip" aria-hidden="true">
      <img src={product.shots[0]} alt=""/></span></span></span>
    <span className="h-line"><span className="h-line-in">
     <em className="serif-grey">that spark</em>{' '}
     <span className="growth-wrap">growth
      <svg className="growth-line" viewBox="0 0 100 12"
       preserveAspectRatio="none" aria-hidden="true">
       <path d="M2 9 Q 50 2 98 8" fill="none" stroke="#E8481F"
        strokeWidth="4" strokeLinecap="round"/></svg>
     </span></span></span>
   </h1>

   <div className="hero-side">
    <figure className="hero-panel" ref={panelRef}>
     <img src={product.shots[1]} alt="GarmentsOS PRO production dashboard"/>
     <figcaption><span>GarmentsOS PRO</span><span>Enterprise garment ERP</span></figcaption>
    </figure>
    <div className="hero-meta">
     <p className="hero-sub">We partner with ambitious brands to create exceptional
      digital experiences through strategy, design, and technology.</p>
     <div className="hero-ctas">
      <FillButton href="#contact">Start a project <Arrow/></FillButton>
      <FillButton href="#showreel" variant="ghost">Watch showreel</FillButton>
     </div>
     <a className="scroll-cue" href="#manifesto">
      <span className="scroll-cue-line" aria-hidden="true"/>Scroll to explore</a>
    </div>
   </div>
  </div>

  <div className="hero-word" aria-hidden="true">
   {'SPARK'.split('').map((c,i)=><span className="wm-mask" key={i}>
    <span className="wm-letter">{c}</span></span>)}
   {'PAIR'.split('').map((c,i)=><span className="wm-mask wm-orange" key={i}>
    <span className="wm-letter">{c}</span></span>)}
  </div>

  <dl className="hero-stats">
   {stats.map(([n,s,l])=>(
    <div key={l}><dt><CountUp to={n} suffix={s}/></dt><dd>{l}</dd></div>))}
  </dl>
 </section>}
