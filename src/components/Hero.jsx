import React,{useEffect,useRef} from 'react'
import gsap from 'gsap'
import {FillButton,CountUp,Arrow,reduced} from './widgets.jsx'
import {projects} from '../data.js'

const stats=[[150,'+','Projects delivered'],[8,'yrs','Experience'],
 [98,'%','Client satisfaction'],[12,'','Design Awards']]
const product=projects[0]

export default function Hero({ready}){
 const ref=useRef(null)

 // Calm composed reveal once the loader curtain lifts: badge, headline
 // lines mask up, subtext, buttons, image clip/scale settle, stats.
 // Nothing is hidden in CSS, so content shows even if GSAP never runs.
 useEffect(()=>{if(reduced()||!ready)return
  const ctx=gsap.context(()=>{
   const tl=gsap.timeline({defaults:{ease:'power3.out'}})
   tl.fromTo('.hero-badge',{opacity:0,y:16},
      {opacity:1,y:0,duration:.7},0)
     .fromTo('.hero-line',{yPercent:112},
      {yPercent:0,duration:1,stagger:.13},.08)
     .fromTo('.hero-sub',{opacity:0,y:20},
      {opacity:1,y:0,duration:.8},.45)
     .fromTo('.hero-ctas',{opacity:0,y:20},
      {opacity:1,y:0,duration:.8},.58)
     .fromTo('.hero-shot',
      {opacity:0,y:36,clipPath:'inset(5% 3% 5% 3% round 24px)'},
      {opacity:1,y:0,clipPath:'inset(0% 0% 0% 0% round 24px)',duration:1.1},.7)
     .fromTo('.hero-shot img',{scale:1.06},
      {scale:1,duration:1.3},.7)
     .fromTo('.hero-stats',{opacity:0,y:24},
      {opacity:1,y:0,duration:.8},.95)
  },ref)
  return ()=>ctx.revert()
 },[ready])

 return <section className="hero" id="top" ref={ref}>
  <div className="hero-inner">
   <p className="hero-badge"><span className="badge"><i className="dot-live"/> Available for new projects</span></p>
   <h1 className="hero-h" aria-label="Digital solutions that spark growth">
    <span className="hero-line-mask" aria-hidden="true">
     <span className="hero-line">Digital solutions</span></span>
    <span className="hero-line-mask" aria-hidden="true">
     <span className="hero-line"><em className="serif-grey">that spark</em> growth</span></span>
   </h1>
   <p className="hero-sub">We partner with ambitious brands to create exceptional
    digital experiences through strategy, design, and technology.</p>
   <div className="hero-ctas">
    <FillButton href="#contact">Start a project <Arrow/></FillButton>
    <FillButton href="#showreel" variant="ghost">Watch showreel</FillButton>
   </div>
  </div>

  <figure className="hero-shot">
   <img src={product.shots[1]} alt="GarmentsOS PRO production dashboard"/>
   <figcaption>GarmentsOS PRO — Enterprise garment ERP</figcaption>
  </figure>

  <dl className="hero-stats">
   {stats.map(([n,s,l])=>(
    <div key={l}><dt><CountUp to={n} suffix={s}/></dt><dd>{l}</dd></div>))}
  </dl>
 </section>}
