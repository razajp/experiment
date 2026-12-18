import React,{useEffect,useRef,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {reduced} from './widgets.jsx'
const phrases=['ALIGNING VISION','DESIGNING SYSTEMS','WIRING AUTOMATION','SPARKING GROWTH']
// Original loader restored: five black bands exit in a staircase, ghost S,
// cycling status phrases, big counter, progress line, SPARKPAIR — KARACHI.
// Layout refined: phrase top-left, brand bottom-left, counter bottom-right,
// line full-width along the bottom edge.
export default function Loader({onDone}){
 const skip=reduced()
 const [n,setN]=useState(skip?100:0),[gone,setGone]=useState(skip)
 const doneRef=useRef(false)
 useEffect(()=>{
  if(skip){onDone();return}
  const t0=performance.now(),dur=1750;let raf,timer,guard,exited=false
  const exit=()=>{if(exited)return;exited=true;setN(100)
   if(!doneRef.current){doneRef.current=true;onDone()}
   timer=setTimeout(()=>setGone(true),800)}
  const tick=t=>{const p=Math.max(0,Math.min(1,(t-t0)/dur))
   setN(Math.round(100*(1-Math.pow(1-p,3))))
   if(p<1)raf=requestAnimationFrame(tick);else exit()}
  raf=requestAnimationFrame(tick)
  guard=setTimeout(()=>{cancelAnimationFrame(raf);exit()},dur+1600)
  return ()=>{cancelAnimationFrame(raf);clearTimeout(timer);clearTimeout(guard)}},[])
 const phrase=phrases[Math.min(phrases.length-1,Math.floor(n/26))]
 return <AnimatePresence>{!gone&&<motion.div className="loader" aria-hidden="true">
  {[0,1,2,3,4].map(i=><motion.div key={i} className="loader-band" style={{top:(i*20)+'%'}}
    initial={{scaleY:1}} animate={{scaleY:n>=100?0:1}} transition={{duration:.7,delay:i*.07,ease:[.76,0,.24,1]}}/>)}
  <motion.div className="loader-inner" animate={{opacity:n>=100?0:1,y:n>=100?-30:0}} transition={{duration:.35}}>
   <span className="loader-ghost">S</span>
   <span className="loader-phrase">{phrase}</span>
   <span className="loader-brand">SPARK<em>PAIR</em> — KARACHI</span>
   <span className="loader-count">{n}<small>%</small></span>
   <span className="loader-line"><i style={{transform:`scaleX(${n/100})`}}/></span>
  </motion.div></motion.div>}</AnimatePresence>}
