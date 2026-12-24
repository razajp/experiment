import React,{useEffect,useRef,useState} from 'react'
import {motion,useMotionValue,useSpring} from 'framer-motion'
import gsap from 'gsap'
export const reduced=()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches
function Magnetic({children}){
 const ref=useRef(null),x=useMotionValue(0),y=useMotionValue(0)
 const sx=useSpring(x,{stiffness:180,damping:14,mass:.4}),sy=useSpring(y,{stiffness:180,damping:14,mass:.4})
 const move=e=>{if(reduced())return;const r=ref.current.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.3);y.set((e.clientY-r.top-r.height/2)*.3)}
 return <motion.span ref={ref} className="magnetic" style={{x:sx,y:sy}} onMouseMove={move} onMouseLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.span>}
// Cursor-origin liquid fill: grows from entry point, shrinks toward exit point.
const origin=e=>{const el=e.currentTarget,r=el.getBoundingClientRect()
 el.style.setProperty('--fx',((e.clientX-r.left)/r.width*100)+'%')
 el.style.setProperty('--fy',((e.clientY-r.top)/r.height*100)+'%')
 el.style.setProperty('--fd',(Math.hypot(r.width,r.height)*2.2)+'px')}
const centre=e=>{const el=e.currentTarget,r=el.getBoundingClientRect()
 el.style.setProperty('--fx','50%');el.style.setProperty('--fy','50%')
 el.style.setProperty('--fd',(Math.hypot(r.width,r.height)*2.2)+'px')}
export function FillButton({children,href,variant='dark',size}){
 return <Magnetic><a href={href} onMouseEnter={origin} onMouseLeave={origin} onPointerDown={origin} onFocus={centre}
  className={'btn liquid btn-'+variant+(size?' btn-'+size:'')}><span className="btn-label">{children}</span></a></Magnetic>}
export function CountUp({to,suffix=''}){
 const ref=useRef(null),[v,setV]=useState(reduced()?to:0)
 useEffect(()=>{if(reduced())return;const obj={n:0};let tween
  const run=()=>{tween=gsap.to(obj,{n:to,duration:1.6,ease:'power3.out',onUpdate:()=>setV(Math.round(obj.n)),onComplete:()=>setV(to)})}
  if(!('IntersectionObserver' in window)){run();return ()=>tween?.kill()}
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();run()}},{threshold:.4})
  if(ref.current)io.observe(ref.current)
  return ()=>{io.disconnect();tween?.kill()}},[to])
 return <span ref={ref}>{v}{suffix}</span>}
export const Arrow=()=>(<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14 14 2M5 2h9v9" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>)
