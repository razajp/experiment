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
export function FillButton({children,href='#contact',variant='dark',onClick}){
 const ref=useRef(null)
 const enter=e=>{const r=ref.current.getBoundingClientRect();ref.current.style.setProperty('--fx',((e.clientX-r.left)/r.width*100)+'%');ref.current.style.setProperty('--fy',((e.clientY-r.top)/r.height*100)+'%')}
 const Tag=href?'a':'button'
 return <Magnetic><Tag ref={ref} href={href} onClick={onClick} onMouseEnter={enter} className={'btn btn-'+variant}><span className="btn-fill" aria-hidden="true"/><span className="btn-label">{children}</span></Tag></Magnetic>}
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
export function TrailCanvas(){
 const ref=useRef(null)
 useEffect(()=>{
  if(reduced()||matchMedia('(hover: none) and (pointer: coarse)').matches)return
  const cv=ref.current,ctx=cv.getContext('2d')
  let w,h,raf=0,last={x:-99,y:-99}
  const pearls=[]
  const size=()=>{const d=Math.min(devicePixelRatio||1,1.5)
   w=innerWidth;h=innerHeight;cv.width=w*d;cv.height=h*d
   ctx.setTransform(d,0,0,d,0,0)}
  size();addEventListener('resize',size)
  const draw=()=>{
   ctx.clearRect(0,0,w,h)
   for(let i=pearls.length-1;i>=0;i--){const p=pearls[i]
    p.life-=.016;p.y-=.35;p.r+=.12
    if(p.life<=0){pearls.splice(i,1);continue}
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7)
    ctx.fillStyle=p.orange?`rgba(232,72,31,${p.life*.5})`:`rgba(17,17,17,${p.life*.28})`
    ctx.fill()}
   raf=pearls.length?requestAnimationFrame(draw):0}
  const move=e=>{
   if(document.hidden)return
   const dx=e.clientX-last.x,dy=e.clientY-last.y
   if(dx*dx+dy*dy<260)return
   last={x:e.clientX,y:e.clientY}
   pearls.push({x:e.clientX,y:e.clientY,r:2.4,life:.85,orange:pearls.length%3===0})
   if(pearls.length>42)pearls.shift()
   if(!raf)raf=requestAnimationFrame(draw)}
  addEventListener('pointermove',move,{passive:true})
  return ()=>{removeEventListener('resize',size)
   removeEventListener('pointermove',move);cancelAnimationFrame(raf)}},[])
 return <canvas ref={ref} className="trail-canvas" aria-hidden="true"/>}

const paths={
 linkedin:'M6.2 9.2V19M6.2 5.2v.1M10.6 19v-5.5a4 4 0 0 1 8 0V19M10.6 9.2V19',
 github:'M12 3.5a8.5 8.5 0 0 0-2.7 16.6c.4.1.6-.2.6-.4v-1.5c-2.5.5-3-1.2-3-1.2-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.2-2-.2-4.1-1-4.1-4.4 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.3 0 0 .7-.2 2.4.9a8.3 8.3 0 0 1 4.4 0c1.7-1.1 2.4-.9 2.4-.9.5 1.2.2 2.1.1 2.3.6.6.9 1.4.9 2.4 0 3.4-2.1 4.2-4.1 4.4.3.3.6.8.6 1.7v2.5c0 .2.1.5.6.4A8.5 8.5 0 0 0 12 3.5Z',
 instagram:'M7 3.5h10A3.5 3.5 0 0 1 20.5 7v10a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17V7A3.5 3.5 0 0 1 7 3.5Zm5 13.2a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4Zm5.4-10.4h.01'}
export const SocialIcon=({name})=>(
 <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"
  fill="none" stroke="currentColor" strokeWidth="1.7"
  strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>)
export const RollLink=({href,children,className=''})=>(
 <a href={href} className={'roll-link '+className}>
  <span className="roll-link-in"><span>{children}</span>
  <span aria-hidden="true">{children}</span></span></a>)
export function Tilt({children,className=''}){
 const ref=useRef(null)
 const move=e=>{if(reduced()||!matchMedia('(hover:hover)').matches)return
  const r=ref.current.getBoundingClientRect()
  const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
  ref.current.style.transform=
   `perspective(900px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-4px)`}
 const leave=()=>{ref.current.style.transform=''}
 return <div ref={ref} className={'tilt '+className}
  onMouseMove={move} onMouseLeave={leave}>{children}</div>}
