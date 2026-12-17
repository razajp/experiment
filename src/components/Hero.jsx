import React,{useEffect,useRef} from 'react'
import {motion} from 'framer-motion'
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Split,FillButton,CountUp,Arrow,reduced} from './widgets.jsx'
import {projects} from '../data.js'
import {HeroGL} from './gl.jsx'
gsap.registerPlugin(ScrollTrigger)

const stats=[[150,'+','Projects delivered'],[8,'yrs','Experience'],
 [98,'%','Client satisfaction'],[12,'','Design Awards']]
const ease=[.22,1,.36,1]
const cards=[projects[0],projects[2],projects[5]]

export default function Hero({ready}){
 const ref=useRef(null)
 const fade=delay=>({initial:{opacity:0,y:24},
  animate:ready?{opacity:1,y:0}:{},
  transition:{delay,duration:.85,ease}})

 useEffect(()=>{if(reduced()||!ready)return
  const ctx=gsap.context(()=>{
   gsap.fromTo('.hero-line path',{strokeDashoffset:1},{
    strokeDashoffset:0,ease:'none',
    scrollTrigger:{trigger:ref.current,start:'top top',
     end:'bottom 35%',scrub:.6}})
   gsap.utils.toArray('.float-card').forEach((el,i)=>{
    gsap.to(el,{y:i%2?-70:-120,rotate:i%2?3:-3,ease:'none',
     scrollTrigger:{trigger:ref.current,start:'top top',
      end:'bottom top',scrub:.8}})})
   gsap.to('.hero-word',{xPercent:-4,ease:'none',
    scrollTrigger:{trigger:ref.current,start:'top top',
     end:'bottom top',scrub:.8}})
  },ref)
  const move=e=>{
   const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
   ref.current.querySelectorAll('.float-card').forEach((el,i)=>{
    gsap.to(el,{x:x*(14+i*10),duration:.9,ease:'power3.out',overwrite:'auto'})})}
  if(matchMedia('(hover:hover)').matches)
   addEventListener('pointermove',move,{passive:true})
  return ()=>{removeEventListener('pointermove',move);ctx.revert()}
 },[ready])

 return <section className="hero" id="top" ref={ref} data-bg="#FAF9F6">
  <HeroGL/>
  <svg className="hero-line" viewBox="0 0 1440 900" preserveAspectRatio="none"
   aria-hidden="true">
   <path d="M-40 760 C 320 620, 420 860, 760 700 S 1240 420, 1500 520"
    fill="none" stroke="#E8481F" strokeWidth="2" pathLength="1"
    strokeDasharray="1" strokeDashoffset="1"/>
  </svg>
  <div className="hero-top">
   <motion.p {...fade(.15)}>
    <span className="badge"><i className="dot-live"/> Available for new projects</span>
   </motion.p>
   <motion.p className="serving-line" {...fade(.25)}>
    Software studio — Karachi, serving brands worldwide</motion.p>
  </div>
  <h1 className="hero-h">
   <Split text="Digital solutions" ready={ready} delay={.25}/><br/>
   <motion.span className="hero-h-line"
    initial={{opacity:0,y:40}} animate={ready?{opacity:1,y:0}:{}}
    transition={{delay:.55,duration:.95,ease}}>
    <em className="serif-grey">that spark</em>{' '}
    <span className="growth-wrap">growth
     <svg className="growth-line" viewBox="0 0 100 12"
      preserveAspectRatio="none" aria-hidden="true">
      <motion.path d="M2 9 Q 50 2 98 8" fill="none" stroke="#E8481F"
       strokeWidth="4" strokeLinecap="round"
       initial={{pathLength:0}} animate={ready?{pathLength:1}:{} }
       transition={{delay:1.2,duration:.8,ease:'easeOut'}}/>
     </svg>
    </span>
   </motion.span>
  </h1>
  <motion.p className="hero-sub" {...fade(.85)}>
   We partner with ambitious brands to create exceptional digital
   experiences through strategy, design, and technology.
  </motion.p>
  <motion.div className="hero-ctas" {...fade(1)}>
   <FillButton href="#contact">Start a project <Arrow/></FillButton>
   <FillButton href="#showreel" variant="ghost">Watch showreel</FillButton>
  </motion.div>
  {cards.map((p,i)=>(
   <motion.figure key={p.slug} className={'float-card fc-'+i} aria-hidden="true"
    initial={{opacity:0,y:60,rotate:i%2?7:-7}}
    animate={ready?{opacity:1,y:0,rotate:i%2?4:-4}:{}}
    transition={{delay:.9+i*.16,duration:1,ease}}>
    <img src={p.cover} alt="" loading="eager"/>
    <figcaption>{p.name}<span>Karachi — in production</span></figcaption>
   </motion.figure>))}
  <div className="hero-word" aria-hidden="true">SPARK<span>PAIR</span></div>
  <motion.dl className="hero-stats"
   initial={{opacity:0}} animate={ready?{opacity:1}:{}}
   transition={{delay:1.25,duration:.9}}>
   {stats.map(([n,s,l])=>(
    <div key={l}><dt><CountUp to={n} suffix={s}/></dt><dd>{l}</dd></div>))}
  </motion.dl>
 </section>}
