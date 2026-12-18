import React,{useEffect,useRef,useState} from 'react'
import {motion} from 'framer-motion'
import {reduced} from './widgets.jsx'

const WORD='SPARKPAIR'
// Clean minimal loader: paper curtain, bolt mark draws itself, wordmark
// letters fade in, thin progress line + small mono percent. ~1.2s, then the
// curtain lifts with a soft curved edge. Repeat visits skip fast, reduced
// motion skips entirely, and a hard timeout guarantees it never gets stuck.
export default function Loader({onDone}){
 const skip=reduced()
 const [n,setN]=useState(skip?100:0)
 const [phase,setPhase]=useState(skip?'gone':'load')
 const doneRef=useRef(false)
 const finish=()=>{if(!doneRef.current){doneRef.current=true;onDone()}}

 useEffect(()=>{
  if(skip){finish();return}
  let repeat=false
  try{repeat=sessionStorage.getItem('sparkpair-loaded')==='1'
   sessionStorage.setItem('sparkpair-loaded','1')}catch(e){/* private mode */}
  const dur=repeat?420:1150
  const t0=performance.now()
  let raf,timer
  let exited=false
  const exit=()=>{if(exited)return;exited=true
   setN(100);setPhase('exit')
   // Hero reveal starts just as the curtain begins to lift.
   timer=setTimeout(()=>{finish();setTimeout(()=>setPhase('gone'),850)},180)}
  const tick=t=>{
   const p=Math.max(0,Math.min(1,(t-t0)/dur))
   setN(Math.round(100*(1-Math.pow(1-p,3))))
   if(p<1)raf=requestAnimationFrame(tick);else exit()}
  raf=requestAnimationFrame(tick)
  // Safety net: if rAF stalls (hidden tab, frozen frame), never block the page.
  const guard=setTimeout(()=>{cancelAnimationFrame(raf);exit()},dur+1600)
  return ()=>{cancelAnimationFrame(raf);clearTimeout(timer);clearTimeout(guard)}
 },[])

 if(phase==='gone')return null
 const leaving=phase==='exit'
 return <div className="loader" aria-hidden="true">
  <motion.div className="loader-curtain"
   initial={{y:0}} animate={{y:leaving?'-100%':0}}
   transition={{duration:.85,ease:[.76,0,.24,1],delay:leaving?.12:0}}>
   <motion.div className="loader-inner"
    animate={{opacity:leaving?0:1,y:leaving?-14:0}}
    transition={{duration:.3,ease:'easeOut'}}>
    <svg className="loader-bolt" viewBox="0 0 48 48" fill="none" aria-hidden="true">
     <motion.path d="M27 4 12 27h9l-4 17L34 20h-10l3-16z"
      stroke="#E8481F" strokeWidth="2" strokeLinejoin="round"
      initial={{pathLength:0,fill:'rgba(232,72,31,0)'}}
      animate={{pathLength:1,fill:'rgba(232,72,31,1)'}}
      transition={{pathLength:{duration:.85,ease:[.65,0,.35,1]},
       fill:{duration:.4,delay:.55}}}/>
    </svg>
    <span className="loader-word">
     {WORD.split('').map((c,i)=>(
      <motion.span key={i} className={i>=5?'loader-word-pair':''}
       initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}
       transition={{duration:.5,delay:.15+i*.045,ease:[.22,1,.36,1]}}>{c}</motion.span>))}
    </span>
    <span className="loader-progress">
     <span className="loader-line"><i style={{transform:`scaleX(${n/100})`}}/></span>
     <span className="loader-pct">{n}%</span>
    </span>
   </motion.div>
   <motion.div className="loader-meta"
    initial={{opacity:0}} animate={{opacity:leaving?0:1}}
    transition={{duration:.5,delay:leaving?0:.35}}>
    <span>Software studio — Karachi</span>
    <span>Loading experience</span>
   </motion.div>
  </motion.div>
 </div>}
