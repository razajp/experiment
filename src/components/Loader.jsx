import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
const WORDS=['DESIGN','CODE','MOTION','SPARKPAIR']
export default function Loader({ done, onDone }) {
  const [n,setN]=useState(0)
  useEffect(()=>{ if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){onDone();return}
    const t0=performance.now(); let raf
    const tick=t=>{ const p=Math.min(1,(t-t0)/1900); setN(Math.round(p*100))
      if(p<1) raf=requestAnimationFrame(tick); else setTimeout(onDone,180) }
    raf=requestAnimationFrame(tick); return ()=>cancelAnimationFrame(raf) },[])
  const word=WORDS[Math.min(WORDS.length-1,Math.floor(n/28))]
  return <AnimatePresence>{!done && (
    <motion.div className="loader" exit={{yPercent:-100}} transition={{duration:.9,ease:[.76,0,.24,1]}} aria-hidden="true">
      {[0,1,2,3,4].map(i=><motion.div key={i} className="loader-band" style={{left:`${i*20}%`}}
        exit={{yPercent:-100}} transition={{duration:.8,delay:i*.07,ease:[.76,0,.24,1]}}/>)}
      <div className="loader-inner">
        <div className="loader-word" key={word}>{word}</div>
        <div className="loader-line"><span style={{transform:`scaleX(${n/100})`}}/></div>
        <div className="loader-count">{n}%</div>
      </div>
    </motion.div>)}</AnimatePresence>
}
