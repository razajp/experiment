import React,{useEffect,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {reduced} from './widgets.jsx'
const phrases=['ALIGNING VISION','DESIGNING SYSTEMS','WIRING AUTOMATION','SPARKING GROWTH']
export default function Loader({onDone}){
 const [n,setN]=useState(reduced()?100:0),[gone,setGone]=useState(false)
 useEffect(()=>{if(reduced()){onDone();setGone(true);return}
  const t0=performance.now(),dur=1900;let raf
  const tick=t=>{const p=Math.max(0,Math.min(1,(t-t0)/dur));setN(Math.round(100*(1-Math.pow(1-p,3))))
   if(p<1)raf=requestAnimationFrame(tick);else{onDone();setTimeout(()=>setGone(true),650)}}
  raf=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(raf)},[])
 const phrase=phrases[Math.min(phrases.length-1,Math.floor(n/26))]
 return <AnimatePresence>{!gone&&<motion.div className="loader" aria-hidden="true">
  {[0,1,2,3,4].map(i=><motion.div key={i} className="loader-band" style={{top:(i*20)+'%'}}
    initial={{scaleY:1}} animate={{scaleY:n>=100?0:1}} transition={{duration:.7,delay:i*.07,ease:[.76,0,.24,1]}}/>)}
  <motion.div className="loader-inner" animate={{opacity:n>=100?0:1,y:n>=100?-30:0}} transition={{duration:.35}}>
   <span className="loader-ghost">S</span>
   <span className="loader-phrase">{phrase}</span>
   <span className="loader-count">{n}<small>%</small></span>
   <span className="loader-line"><i style={{transform:`scaleX(${n/100})`}}/></span>
   <span className="loader-brand">SPARK<em>PAIR</em> — KARACHI</span>
  </motion.div></motion.div>}</AnimatePresence>}
