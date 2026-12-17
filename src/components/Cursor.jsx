import React,{useEffect,useRef,useState} from 'react'
import {reduced} from './widgets.jsx'
export default function Cursor(){
 const dot=useRef(null),ring=useRef(null),[label,setLabel]=useState(''),[on,setOn]=useState(false)
 useEffect(()=>{if(reduced()||window.matchMedia('(pointer:coarse)').matches)return
  let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,px=mx,py=my,raf
  const move=e=>{mx=e.clientX;my=e.clientY;setOn(true)
   const t=e.target.closest('[data-cursor],a,button');setLabel(t?.dataset?.cursor||'')}
  const loop=()=>{rx+=(mx-rx)*.16;ry+=(my-ry)*.16
   const vx=mx-px,vy=my-py,sp=Math.min(1,Math.hypot(vx,vy)/60),ang=Math.atan2(vy,vx)
   px+=(mx-px)*.35;py+=(my-py)*.35
   if(dot.current)dot.current.style.transform=`translate(${mx}px,${my}px)`
   if(ring.current)ring.current.style.transform=`translate(${rx}px,${ry}px) rotate(${ang}rad) scale(${1+sp*.55},${1-sp*.3})`
   raf=requestAnimationFrame(loop)}
  addEventListener('mousemove',move);raf=requestAnimationFrame(loop)
  return ()=>{removeEventListener('mousemove',move);cancelAnimationFrame(raf)}},[])
 return <div className={'cursor-wrap'+(on?' on':'')} aria-hidden="true">
  <span ref={ring} className={'cursor-ring'+(label?' labelled':'')}><span>{label}</span></span>
  <span ref={dot} className="cursor-dot"/></div>}
