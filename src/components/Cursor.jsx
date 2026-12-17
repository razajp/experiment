import React,{useEffect,useRef,useState} from 'react'
import {reduced} from './widgets.jsx'

// Difference-blend follower: the white dot and ring invert whatever sits
// under them, so one cursor reads on off-white, black and orange alike.
export default function Cursor(){
 const dot=useRef(null),ring=useRef(null)
 const [label,setLabel]=useState(''),[hover,setHover]=useState(false)
 const [down,setDown]=useState(false),[on,setOn]=useState(false)
 const labelled=useRef(false)
 useEffect(()=>{labelled.current=!!label},[label])
 useEffect(()=>{
  if(reduced()||window.matchMedia('(pointer:coarse)').matches)return
  document.documentElement.classList.add('has-cursor')
  let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,px=mx,py=my,raf
  const move=e=>{mx=e.clientX;my=e.clientY;setOn(true)
   const t=e.target.closest('[data-cursor]')
   setLabel(t?t.dataset.cursor:'')
   setHover(!t&&!!e.target.closest('a,button,input,textarea,select'))}
  const press=()=>setDown(true),release=()=>setDown(false)
  const leave=()=>setOn(false)
  const loop=()=>{
   rx+=(mx-rx)*.14;ry+=(my-ry)*.14
   const vx=mx-px,vy=my-py
   px+=(mx-px)*.3;py+=(my-py)*.3
   if(dot.current)dot.current.style.transform=`translate3d(${mx}px,${my}px,0)`
   if(ring.current){
    const sp=labelled.current?0:Math.min(1,Math.hypot(vx,vy)/70)
    ring.current.style.transform=
     `translate3d(${rx}px,${ry}px,0) rotate(${Math.atan2(vy,vx)}rad) scale(${1+sp*.35},${1-sp*.22})`}
   raf=requestAnimationFrame(loop)}
  addEventListener('mousemove',move)
  addEventListener('mousedown',press);addEventListener('mouseup',release)
  document.documentElement.addEventListener('mouseleave',leave)
  raf=requestAnimationFrame(loop)
  return ()=>{removeEventListener('mousemove',move)
   removeEventListener('mousedown',press);removeEventListener('mouseup',release)
   document.documentElement.removeEventListener('mouseleave',leave)
   cancelAnimationFrame(raf)
   document.documentElement.classList.remove('has-cursor')}},[])
 const cls='cursor-disc'+(label?' labelled':hover?' hover':'')+(down?' down':'')
 return <div className={'cursor-wrap'+(on?' on':'')} aria-hidden="true">
  <span ref={ring} className="cursor-ring"><span className={cls}><span>{label}</span></span></span>
  <span ref={dot} className={'cursor-dot'+(label?' hidden':'')}/></div>}
