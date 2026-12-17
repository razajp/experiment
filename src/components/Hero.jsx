import React from 'react'
import {motion} from 'framer-motion'
import {Split,FillButton,CountUp,Arrow} from './widgets.jsx'

const stats=[[150,'+','Projects delivered'],[8,'yrs','Experience'],
 [98,'%','Client satisfaction'],[12,'','Design Awards']]
const products=['GarmentsOS PRO','TexTradeOS','Nova Invoice','GarmentsOS',
 'EduSaaS','EmbroideryOS','Ad-Duha Manager','AquaFlow']
const ease=[.22,1,.36,1]

function RotatingBadge(){
 return <svg className="hero-badge-rot" viewBox="0 0 120 120" aria-hidden="true">
  <defs><path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs>
  <circle cx="60" cy="60" r="59" className="badge-disc"/>
  <text><textPath href="#badge-circle">
   SPARKPAIR STUDIO — KARACHI, PAKISTAN — EST. FOR INDUSTRY —
  </textPath></text>
  <path d="M48 78 66 44l-4 16h12L54 94l5-16z" className="badge-bolt"/>
 </svg>}

export default function Hero({ready}){
 const fade=(delay)=>({initial:{opacity:0,y:26},
  animate:ready?{opacity:1,y:0}:{},
  transition:{delay,duration:.85,ease}})
 return <section className="hero" id="top">
  <span className="hero-ghost" aria-hidden="true">S</span>
  <div className="hero-grid">
   <div className="hero-copy">
    <motion.p className="hero-eyebrow" {...fade(.15)}>
     <span className="badge"><i className="dot-live"/> Available for new projects</span>
     <span className="hero-eyebrow-note">Software studio — Karachi, PK</span>
    </motion.p>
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
         initial={{pathLength:0}} animate={ready?{pathLength:1}:{}}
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
     <FillButton href="#work" variant="ghost">Watch showreel</FillButton>
    </motion.div>
    <motion.p className="hero-scroll" aria-hidden="true" {...fade(1.35)}>
     <i/>Scroll to explore
    </motion.p>
   </div>
   <motion.figure className="hero-figure"
    initial={{clipPath:'inset(100% 0 0 0)'}}
    animate={ready?{clipPath:'inset(0% 0 0 0)'}:{}}
    transition={{delay:.7,duration:1.05,ease}}>
    <a href="#work" data-cursor="VIEW"
     aria-label="See GarmentsOS PRO in selected work">
     <span className="hero-img-wrap">
      <img src="/images/garmentsos-pro/garmentsos-pro.webp"
       alt="GarmentsOS PRO garment ERP interface" data-parallax/>
     </span>
    </a>
    <figcaption>
     <span>GarmentsOS PRO</span>
     <span>Enterprise garment ERP — Windows v1.0.1</span>
    </figcaption>
    <RotatingBadge/>
   </motion.figure>
  </div>
  <motion.dl className="hero-stats"
   initial={{opacity:0}} animate={ready?{opacity:1}:{}}
   transition={{delay:1.2,duration:.9}}>
   {stats.map(([n,s,l])=>(
    <div key={l}><dt><CountUp to={n} suffix={s}/></dt><dd>{l}</dd></div>))}
  </motion.dl>
  <div className="marquee" aria-hidden="true">
   <div className="marquee-track">
    {[0,1].map(k=>(
     <span key={k}>{products.map(p=>(
      <span key={p}>{p} <b>*</b>&nbsp;</span>))}</span>))}
   </div>
  </div>
 </section>}
