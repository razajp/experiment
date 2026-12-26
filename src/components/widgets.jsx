import React,{useEffect,useRef,useState} from 'react'
import gsap from 'gsap'
export const reduced=()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches
// Cursor-origin liquid fill: grows from entry point, shrinks toward exit point.
// The button itself never moves, only the fill inside it does.
const origin=e=>{const el=e.currentTarget,r=el.getBoundingClientRect()
 el.style.setProperty('--fx',((e.clientX-r.left)/r.width*100)+'%')
 el.style.setProperty('--fy',((e.clientY-r.top)/r.height*100)+'%')
 el.style.setProperty('--fd',(Math.hypot(r.width,r.height)*2.2)+'px')}
const centre=e=>{const el=e.currentTarget,r=el.getBoundingClientRect()
 el.style.setProperty('--fx','50%');el.style.setProperty('--fy','50%')
 el.style.setProperty('--fd',(Math.hypot(r.width,r.height)*2.2)+'px')}
// Shared by every button on the site, navbar pills included,
// so the hover fill behaves the same everywhere.
export const liquidProps={onMouseEnter:origin,onMouseLeave:origin,onPointerDown:origin,onFocus:centre}
export function FillButton({children,href,variant='dark'}){
 return <a href={href} {...liquidProps}
  className={'btn liquid btn-'+variant}><span className="btn-label">{children}</span></a>}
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
