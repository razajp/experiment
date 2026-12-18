import React,{useEffect,useRef,useState} from 'react'
import {motion,useMotionValue,useSpring} from 'framer-motion'
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export const reduced=()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const Logo=({light=false,size=34})=>(<span className="logo" aria-label="SparkPair">
 <img className="logo-mark" src="/images/spark-pair.png" alt="" width={size} height={size}/>
 <span className="logo-word" style={{color:light?'#FAF9F6':'#0A0A0A'}}>SPARK<em>PAIR</em></span></span>)
export function Magnetic({children,className='',strength=.35}){
 const ref=useRef(null),x=useMotionValue(0),y=useMotionValue(0)
 const sx=useSpring(x,{stiffness:180,damping:14,mass:.4}),sy=useSpring(y,{stiffness:180,damping:14,mass:.4})
 const move=e=>{if(reduced())return;const r=ref.current.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*strength);y.set((e.clientY-r.top-r.height/2)*strength)}
 const leave=()=>{x.set(0);y.set(0)}
 return <motion.span ref={ref} className={'magnetic '+className} style={{x:sx,y:sy}} onMouseMove={move} onMouseLeave={leave}>{children}</motion.span>}
// One button system site-wide: a fill circle grows from the exact point the
// cursor enters and shrinks back toward the point it leaves (Ramos-style).
// Spread liquidProps on any element with the .liquid class; --fill sets colour.
const fillOrigin=e=>{const el=e.currentTarget,r=el.getBoundingClientRect()
 el.style.setProperty('--fx',((e.clientX-r.left)/r.width*100)+'%')
 el.style.setProperty('--fy',((e.clientY-r.top)/r.height*100)+'%')
 el.style.setProperty('--fd',(Math.hypot(r.width,r.height)*2.2)+'px')}
const fillCentre=e=>{const el=e.currentTarget,r=el.getBoundingClientRect()
 el.style.setProperty('--fx','50%');el.style.setProperty('--fy','50%')
 el.style.setProperty('--fd',(Math.hypot(r.width,r.height)*2.2)+'px')}
export const liquidProps={onMouseEnter:fillOrigin,onMouseLeave:fillOrigin,
 onPointerDown:fillOrigin,onFocus:fillCentre}
export function FillButton({children,href,variant='dark',size,onClick,type,ariaLabel,className=''}){
 const Tag=href?'a':'button'
 return <Magnetic><Tag href={href} type={href?undefined:(type||'button')} onClick={onClick}
  aria-label={ariaLabel} {...liquidProps}
  className={'btn liquid btn-'+variant+(size?' btn-'+size:'')+' '+className}>
  <span className="btn-label">{children}</span></Tag></Magnetic>}
export function Split({text,className='',ready=true,delay=0}){
 return <span className={'split '+className} aria-label={text}>{text.split(' ').map((w,i)=>(
  <span className="split-mask" key={i} aria-hidden="true"><motion.span className="split-word"
   initial={reduced()?false:{y:'112%'}} animate={ready?{y:'0%'}:{}}
   transition={{duration:.9,delay:delay+i*.06,ease:[.22,1,.36,1]}}>{w}{i<text.split(' ').length-1?'\u00A0':''}</motion.span></span>))}</span>}
export function CountUp({to,suffix='',duration=1.6}){
 const ref=useRef(null),[v,setV]=useState(reduced()?to:0)
 useEffect(()=>{if(reduced())return;const obj={n:0};let tween
  const run=()=>{tween=gsap.to(obj,{n:to,duration,ease:'power3.out',
   onUpdate:()=>setV(Math.round(obj.n)),onComplete:()=>setV(to)})}
  // IntersectionObserver fires for elements already on screen at mount too,
  // unlike a ScrollTrigger onEnter created after its start point passed.
  if(!('IntersectionObserver' in window)){run();return ()=>tween?.kill()}
  const io=new IntersectionObserver(([e])=>{
   if(e.isIntersecting){io.disconnect();run()}},{threshold:.4})
  if(ref.current)io.observe(ref.current)
  return ()=>{io.disconnect();tween?.kill()}},[to,duration])
 return <span ref={ref}>{v}{suffix}</span>}
export function useReveal(root,deps=[]){
 useEffect(()=>{if(!root.current||reduced())return
  const ctx=gsap.context(()=>{
   // One calm reveal language site-wide: gentle fade-up, headlines mask up.
   // fromTo with immediateRender:false keeps content visible if GSAP fails.
   gsap.utils.toArray('[data-reveal]').forEach(el=>{
    if(el.tagName==='H2'){
     gsap.fromTo(el,{y:26,clipPath:'inset(-12% 0 112% 0)'},
      {y:0,clipPath:'inset(-12% 0 -12% 0)',duration:1,ease:'power3.out',
       immediateRender:false,
       scrollTrigger:{trigger:el,start:'top 88%',once:true}})
    }else{
     gsap.from(el,{y:28,opacity:0,duration:.9,ease:'power3.out',immediateRender:false,
      scrollTrigger:{trigger:el,start:'top 88%',once:true}})}})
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
  const el=ref.current;const focusables=()=>el?[...el.querySelectorAll('button,a,input,[tabindex]')].filter(n=>!n.disabled&&n.tabIndex>=0):[]
  ;(el?.querySelector('[data-autofocus]')||focusables()[0])?.focus()
  const key=e=>{if(e.key==='Escape')onClose()
   if(e.key==='Tab'){const f=focusables();if(!f.length)return
    const first=f[0],last=f[f.length-1]
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}
  window.addEventListener('keydown',key)
  return ()=>{document.body.style.overflow='';window.removeEventListener('keydown',key);prev.current?.focus?.()}},[open,onClose])
 return ref}
export const Arrow=()=>(<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14 14 2M5 2h9v9" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>)
