import React from 'react'
import {motion} from 'framer-motion'
import {Split,FillButton,CountUp,Arrow} from './widgets.jsx'

const stats=[[150,'+','Projects delivered'],[8,'yrs','Experience'],
 [98,'%','Client satisfaction'],[12,'','Design Awards']]
const ease=[.22,1,.36,1]

export default function Hero({ready}){
 const fade=(delay)=>({initial:{opacity:0,y:24},
  animate:ready?{opacity:1,y:0}:{},
  transition:{delay,duration:.85,ease}})
 return <section className="hero" id="top">
  <div className="hero-copy">
   <motion.p {...fade(.15)}>
    <span className="badge"><i className="dot-live"/> Available for new projects</span>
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
  </div>
  <motion.dl className="hero-stats"
   initial={{opacity:0}} animate={ready?{opacity:1}:{}}
   transition={{delay:1.2,duration:.9}}>
   {stats.map(([n,s,l])=>(
    <div key={l}><dt><CountUp to={n} suffix={s}/></dt><dd>{l}</dd></div>))}
  </motion.dl>
  <motion.p className="hero-scroll" aria-hidden="true" {...fade(1.45)}>
   <span className="hero-mouse"><i/></span>Scroll
  </motion.p>
 </section>}
