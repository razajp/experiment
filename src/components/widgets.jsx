import React,{useEffect,useRef,useState} from 'react'
import {motion,useMotionValue,useSpring} from 'framer-motion'
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export const reduced=()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const Logo=({light=false,size=34})=>(<span className="logo" aria-label="SparkPair">
 <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true"><path d="M27 3 10 27h11l-4 18L36 19H24l3-16z" fill="#E8481F"/><path d="M38 10 26 28h8l-3 13L44 22h-9l3-12z" fill="#E8481F" opacity=".55"/></svg>
 <span className="logo-word" style={{color:light?'#FAF9F6':'#0A0A0A'}}>SPARK<em>PAIR</em></span></span>)
export function Magnetic({children,className='',strength=.35}){
 const ref=useRef(null),x=useMotionValue(0),y=useMotionValue(0)
 const sx=useSpring(x,{stiffness:180,damping:14,mass:.4}),sy=useSpring(y,{stiffness:180,damping:14,mass:.4})
 const move=e=>{if(reduced())return;const r=ref.current.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*strength);y.set((e.clientY-r.top-r.height/2)*strength)}
 const leave=()=>{x.set(0);y.set(0)}
 return <motion.span ref={ref} className={'magnetic '+className} style={{x:sx,y:sy}} onMouseMove={move} onMouseLeave={leave}>{children}</motion.span>}
export function FillButton({children,href='#contact',variant='dark',onClick}){
 const ref=useRef(null)
 const enter=e=>{const r=ref.current.getBoundingClientRect();ref.current.style.setProperty('--fx',((e.clientX-r.left)/r.width*100)+'%');ref.current.style.setProperty('--fy',((e.clientY-r.top)/r.height*100)+'%')}
 const Tag=href?'a':'button'
 return <Magnetic><Tag ref={ref} href={href} onClick={onClick} onMouseEnter={enter} className={'btn btn-'+variant} data-cursor="OPEN"><span className="btn-fill" aria-hidden="true"/><span className="btn-label">{children}</span></Tag></Magnetic>}
export function Split({text,className='',ready=true,delay=0}){
 return <span className={'split '+className} aria-label={text}>{text.split(' ').map((w,i)=>(
  <span className="split-mask" key={i} aria-hidden="true"><motion.span className="split-word"
   initial={reduced()?false:{y:'115%',rotate:6}} animate={ready?{y:'0%',rotate:0}:{}}
   transition={{duration:.95,delay:delay+i*.07,ease:[.22,1,.36,1]}}>{w}{i<text.split(' ').length-1?'\u00A0':''}</motion.span></span>))}</span>}
export function CountUp({to,suffix='',duration=1.6}){
 const ref=useRef(null),[v,setV]=useState(reduced()?to:0)
 useEffect(()=>{if(reduced())return;const obj={n:0}
  const st=ScrollTrigger.create({trigger:ref.current,start:'top 88%',once:true,onEnter:()=>{
   gsap.to(obj,{n:to,duration,ease:'power3.out',onUpdate:()=>setV(Math.round(obj.n))})}})
  return ()=>st.kill()},[to,duration])
 return <span ref={ref}>{v}{suffix}</span>}
export function useReveal(root,deps=[]){
 useEffect(()=>{if(!root.current||reduced())return
  const ctx=gsap.context(()=>{
   gsap.utils.toArray('[data-reveal]').forEach(el=>{
    gsap.from(el,{y:56,opacity:0,rotate:1.2,duration:1,ease:'power3.out',immediateRender:false,
     scrollTrigger:{trigger:el,start:'top 86%',once:true}})})
   gsap.utils.toArray('[data-ghost]').forEach(el=>{
    gsap.fromTo(el,{xPercent:4},{xPercent:-6,ease:'none',
     scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:.8}})})
   gsap.utils.toArray('[data-parallax]').forEach(el=>{
    gsap.fromTo(el,{yPercent:-6},{yPercent:6,ease:'none',
     scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:.8}})})
  },root)
  return ()=>ctx.revert()},deps)}
export function useModal(open,onClose){
 const ref=useRef(null),prev=useRef(null)
 useEffect(()=>{if(!open)return;prev.current=document.activeElement
  document.body.style.overflow='hidden'
  const el=ref.current;const focusables=()=>el?[...el.querySelectorAll('button,a,input,[tabindex]')].filter(n=>!n.disabled):[]
  focusables()[0]?.focus()
  const key=e=>{if(e.key==='Escape')onClose()
   if(e.key==='Tab'){const f=focusables();if(!f.length)return
    const first=f[0],last=f[f.length-1]
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}
  window.addEventListener('keydown',key)
  return ()=>{document.body.style.overflow='';window.removeEventListener('keydown',key);prev.current?.focus?.()}},[open,onClose])
 return ref}
export const Arrow=()=>(<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14 14 2M5 2h9v9" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>)
