import React, { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Split({ text, className='', as:Tag='span' }) {
  return <Tag className={`split ${className}`} aria-label={text}>{text.split('').map((c,i)=>(
    <span className="mask" key={i} aria-hidden="true"><span className="char">{c===' '?'\u00A0':c}</span></span>))}</Tag>
}
export function Magnetic({ children, className='', label, onClick, href }) {
  const ref=useRef(null); const x=useMotionValue(0), y=useMotionValue(0)
  const sx=useSpring(x,{stiffness:180,damping:14,mass:.4}), sy=useSpring(y,{stiffness:180,damping:14,mass:.4})
  const move=e=>{ const r=ref.current.getBoundingClientRect(); x.set((e.clientX-r.left-r.width/2)*.35); y.set((e.clientY-r.top-r.height/2)*.35) }
  const leave=()=>{x.set(0);y.set(0)}
  const Comp = href?'a':'button'
  return <motion.span className="magnetic-wrap" style={{x:sx,y:sy}} onMouseMove={move} onMouseLeave={leave}>
    <Comp ref={ref} href={href} onClick={onClick} className={`magnetic ${className}`} data-cursor={label||''}>{children}</Comp></motion.span>
}
export function CountUp({ to, suffix='' }) {
  const ref=useRef(null)
  useEffect(()=>{ const el=ref.current; if(reduced()){el.textContent=to+suffix;return}
    const obj={v:0}; const tween=gsap.to(obj,{v:to,duration:1.8,ease:'power3.out',
      scrollTrigger:{trigger:el,start:'top 85%',once:true},
      onUpdate:()=>{el.textContent=Math.round(obj.v)+suffix}})
    return ()=>{tween.scrollTrigger?.kill();tween.kill()} },[to,suffix])
  return <span ref={ref}>0{suffix}</span>
}
export function useReveal(scopeRef, deps=[]) {
  useEffect(()=>{ if(reduced()) return
    const ctx=gsap.context(()=>{
      gsap.utils.toArray('[data-reveal]').forEach(el=>{
        gsap.from(el,{y:60,opacity:0,rotate:2,duration:1,ease:'power3.out',
          scrollTrigger:{trigger:el,start:'top 88%',once:true}})})
      gsap.utils.toArray('[data-parallax]').forEach(el=>{
        gsap.to(el,{yPercent:parseFloat(el.dataset.parallax),ease:'none',
          scrollTrigger:{trigger:el.closest('section')||el,start:'top bottom',end:'bottom top',scrub:.8}})})
    },scopeRef)
    return ()=>ctx.revert() },deps)
}
