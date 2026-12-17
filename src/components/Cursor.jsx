import React, { useEffect, useRef, useState } from 'react'
export default function Cursor(){
  const dot=useRef(null), ring=useRef(null); const [label,setLabel]=useState('')
  useEffect(()=>{ if(window.matchMedia('(pointer: coarse)').matches) return
    let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,px=mx,py=my,raf
    const move=e=>{mx=e.clientX;my=e.clientY
      const t=e.target.closest('[data-cursor]'); setLabel(t?t.dataset.cursor:'')}
    const loop=()=>{ const vx=mx-px,vy=my-py; px=mx;py=my
      rx+=(mx-rx)*.16; ry+=(my-ry)*.16
      const speed=Math.min(1,Math.hypot(vx,vy)/40), ang=Math.atan2(vy,vx)*180/Math.PI
      if(dot.current) dot.current.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`
      if(ring.current) ring.current.style.transform=
        `translate(${rx}px,${ry}px) translate(-50%,-50%) rotate(${ang}deg) scale(${1+speed*.7},${1-speed*.35})`
      raf=requestAnimationFrame(loop) }
    addEventListener('mousemove',move); raf=requestAnimationFrame(loop)
    return ()=>{removeEventListener('mousemove',move);cancelAnimationFrame(raf)} },[])
  return <><div ref={dot} className="cursor-dot" aria-hidden="true"/>
    <div ref={ring} className={`cursor-ring ${label?'big':''}`} aria-hidden="true"><span>{label}</span></div></>
}
