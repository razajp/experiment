import React,{useEffect,useRef,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {services,processSteps} from '../data.js'
import {reduced,Arrow} from './widgets.jsx'
gsap.registerPlugin(ScrollTrigger)
export const Head=({label,ghost,title})=>(
 <div className="sec-head"><span className="ghost" data-ghost aria-hidden="true">{ghost}</span>
  <p className="label" data-reveal><i/>{label}</p><h2 data-reveal>{title}</h2></div>)
export function Manifesto(){
 const ref=useRef(null)
 const text='We turn operational chaos — registers, spreadsheets, disconnected apps — into one calm system your whole team actually wants to use.'
 useEffect(()=>{if(reduced())return
  const ctx=gsap.context(()=>{gsap.to('.mani-word',{opacity:1,stagger:.06,ease:'none',
   scrollTrigger:{trigger:ref.current,start:'top 78%',end:'bottom 55%',scrub:.6}})},ref)
  return ()=>ctx.revert()},[])
 return <section className="manifesto" ref={ref}>
  <p className="label" data-reveal><i/>Manifesto</p>
  <p className="mani-text">{text.split(' ').map((w,i)=><span className="mani-word" key={i}>{w} </span>)}</p>
 </section>}
export function Services(){
 const [open,setOpen]=useState(0)
 return <section className="services" id="services">
  <Head label="What we do" ghost="SERVICES" title={<>Capabilities that <em className="serif-orange">compound</em></>}/>
  <div className="svc-list">{services.map((s,i)=>(
   <div className={'svc'+(open===i?' open':'')} key={s.n} data-reveal
    onMouseEnter={()=>setOpen(i)}>
    <button className="svc-row" aria-expanded={open===i} onClick={()=>setOpen(i)} data-cursor="OPEN">
     <span className="svc-n">{s.n}</span><span className="svc-t">{s.t}</span>
     <span className="svc-plus" aria-hidden="true">+</span></button>
    <AnimatePresence initial={false}>{open===i&&<motion.div className="svc-body"
      initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}
      transition={{duration:.55,ease:[.22,1,.36,1]}}>
      <div className="svc-inner"><p>{s.d}</p>
       <ul>{s.tags.map(t=><li key={t}>{t}</li>)}</ul></div></motion.div>}</AnimatePresence>
   </div>))}</div>
 </section>}
export function Process(){
 const wrap=useRef(null),track=useRef(null)
 useEffect(()=>{if(reduced()||innerWidth<900)return
  const ctx=gsap.context(()=>{
   const amt=()=>track.current.scrollWidth-innerWidth+80
   gsap.to(track.current,{x:()=>-amt(),ease:'none',
    scrollTrigger:{trigger:wrap.current,start:'top top',end:()=>'+='+amt(),
     pin:true,scrub:.7,invalidateOnRefresh:true}})})
  return ()=>ctx.revert()},[])
 return <section className="process" id="process" ref={wrap}>
  <Head label="How we work" ghost="PROCESS" title={<>From chaos to <em className="serif-orange">system</em></>}/>
  <div className="process-track" ref={track}>{processSteps.map(s=>(
   <article className="step" key={s.n}><span className="step-n">{s.n}</span>
    <h3>{s.t}</h3><p>{s.d}</p></article>))}
   <article className="step step-end"><h3>Your move.</h3>
    <a href="#contact" data-cursor="OPEN">Start a project <Arrow/></a></article>
  </div>
 </section>}
