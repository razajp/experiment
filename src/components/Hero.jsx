import React,{useEffect,useRef} from 'react'
import gsap from 'gsap'
import {FillButton,CountUp,Arrow,reduced} from './widgets.jsx'
import {projects} from '../data.js'

const stats=[[150,'+','Projects delivered'],[8,'yrs','Experience'],
 [98,'%','Client satisfaction'],[12,'','Design Awards']]
const product=projects[0]

export default function Hero({ready}){
 const ref=useRef(null)

 useEffect(()=>{if(reduced()||!ready)return
  const ctx=gsap.context(()=>{
   gsap.fromTo('.hero-fade',{opacity:0,y:24},
    {opacity:1,y:0,duration:.9,stagger:.12,ease:'power3.out'})
  },ref)
  return ()=>ctx.revert()
 },[ready])

 return <section className="hero" id="top" ref={ref}>
  <div className="hero-inner">
   <p className="hero-fade"><span className="badge"><i className="dot-live"/> Available for new projects</span></p>
   <h1 className="hero-h hero-fade">Digital solutions<br/>
    <em className="serif-grey">that spark</em> growth</h1>
   <p className="hero-sub hero-fade">We partner with ambitious brands to create exceptional
    digital experiences through strategy, design, and technology.</p>
   <div className="hero-ctas hero-fade">
    <FillButton href="#contact">Start a project <Arrow/></FillButton>
    <FillButton href="#showreel" variant="ghost">Watch showreel</FillButton>
   </div>
  </div>

  <figure className="hero-shot hero-fade">
   <img src={product.shots[1]} alt="GarmentsOS PRO production dashboard"/>
   <figcaption>GarmentsOS PRO — Enterprise garment ERP</figcaption>
  </figure>

  <dl className="hero-stats hero-fade">
   {stats.map(([n,s,l])=>(
    <div key={l}><dt><CountUp to={n} suffix={s}/></dt><dd>{l}</dd></div>))}
  </dl>
 </section>}
