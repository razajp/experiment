import React,{useEffect,useRef,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {services,processSteps,projects} from '../data.js'
import {reduced,Arrow} from './widgets.jsx'
gsap.registerPlugin(ScrollTrigger)

export const Head=({label,ghost,title,index,note})=>(
 <div className="sec-head"><span className="ghost" data-ghost aria-hidden="true">{ghost}</span>
  <p className="label" data-reveal><i/>{index&&<span className="sec-index">{index}</span>}{label}
   {note&&<span className="sec-note">{note}</span>}</p>
  <h2>{title}</h2>
  <svg className="sec-line" viewBox="0 0 600 14" preserveAspectRatio="none" aria-hidden="true">
   <path d="M2 10 C 150 3, 300 13, 598 6" fill="none" stroke="#E8481F"
    strokeWidth="3" strokeLinecap="round" pathLength="1"
    strokeDasharray="1" strokeDashoffset="1"/></svg></div>)

export function Manifesto(){
 const ref=useRef(null)
 const text='We turn operational chaos — registers, spreadsheets, disconnected apps — into one calm system your whole team actually wants to use.'
 useEffect(()=>{if(reduced())return
  const ctx=gsap.context(()=>{gsap.to('.mani-word',{opacity:1,stagger:.06,ease:'none',
   scrollTrigger:{trigger:ref.current,start:'top 78%',end:'bottom 55%',scrub:.6}})},ref)
  return ()=>ctx.revert()},[])
 return <section className="manifesto" ref={ref}>
  <p className="label" data-reveal><i/><span className="sec-index">01</span>Manifesto<span className="sec-note">Why we exist</span></p>
  <p className="mani-text">{text.split(' ').map((w,i)=><span className="mani-word" key={i}>{w} </span>)}</p>
 </section>}

const reelShots=[projects[0],projects[1],projects[4],projects[7]]
export function Showreel(){
 const ref=useRef(null),[idx,setIdx]=useState(0)
 useEffect(()=>{
  if(reduced())return
  const id=setInterval(()=>setIdx(v=>(v+1)%reelShots.length),3000)
  const ctx=gsap.context(()=>{
   gsap.fromTo('.reel-panel',
    {clipPath:'inset(7% 5% 7% 5% round 2rem)',scale:.96},
    {clipPath:'inset(0% 0% 0% 0% round 0rem)',scale:1,ease:'none',
     scrollTrigger:{trigger:ref.current,start:'top 85%',end:'top 15%',scrub:.7}})
   gsap.fromTo('.reel-title span',{yPercent:115},{yPercent:0,stagger:.12,
    ease:'power3.out',
    scrollTrigger:{trigger:ref.current,start:'top 55%',once:true}})
   gsap.fromTo('.reel-img img',{scale:1.14},{scale:1,ease:'none',
    scrollTrigger:{trigger:ref.current,start:'top bottom',end:'bottom top',scrub:.8}})
  },ref)
  return ()=>{clearInterval(id);ctx.revert()}},[])
 const p=reelShots[idx]
 return <section className="showreel" id="showreel" ref={ref}
  aria-label="Showreel of SparkPair product screens">
  <div className="reel-panel">
   <AnimatePresence mode="popLayout">
    <motion.figure key={p.slug} className="reel-img"
     initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
     transition={{duration:reduced()?0:1}}>
     <img src={p.shots[0]||p.cover} alt={p.name+' product screen'} loading="lazy"/>
    </motion.figure>
   </AnimatePresence>
   <div className="reel-shade" aria-hidden="true"/>
   <p className="reel-kicker">Showreel — product screens</p>
   <h2 className="reel-title" aria-label="Featured work">
    <span aria-hidden="true">Featured</span>{' '}
    <span aria-hidden="true"><em>Work</em></span></h2>
   <p className="reel-now" aria-live="polite">{p.name} — {p.cat}</p>
   <div className="reel-dots" aria-hidden="true">
    {reelShots.map((s,i)=><i key={s.slug} className={i===idx?'on':''}/>)}
   </div>
  </div>
 </section>}

export function Services(){
 const ref=useRef(null)
 useEffect(()=>{if(reduced())return
  const ctx=gsap.context(()=>{
   gsap.utils.toArray('.svc-card').forEach((card,i,cards)=>{
    if(i===cards.length-1)return
    gsap.to(card,{scale:.93,rotate:i%2?.6:-.6,filter:'brightness(.82)',
     ease:'none',
     scrollTrigger:{trigger:cards[i+1],start:'top bottom',end:'top 22%',scrub:.6}})})
  },ref)
  return ()=>ctx.revert()},[])
 return <section className="services" id="services" ref={ref} data-bg="#F3EFE6">
  <Head index="02" note="Karachi studio" label="What we do" ghost="SERVICES"
   title={<>Capabilities that <em className="serif-orange">compound</em></>}/>
  <div className="svc-stack">{services.map((s,i)=>(
   <article className={'svc-card tone-'+(i%3)} id={'svc-'+s.n} key={s.n}
    style={{top:`calc(11vh + ${i*14}px)`}}>
    <div className="svc-card-top">
     <span className="svc-n">{s.n}</span>
     <span className="svc-count">{s.n} / 06</span></div>
    <h3>{s.t}</h3>
    <p>{s.d}</p>
    <ul className="chips">{s.tags.map(t=><li key={t}>{t}</li>)}</ul>
    <a className="svc-link" href="#contact">Discuss this <Arrow/></a>
   </article>))}
  </div>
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
  <Head index="04" note="No status decks" label="How we work" ghost="PROCESS"
   title={<>From chaos to <em className="serif-orange">system</em></>}/>
  <div className="process-track" ref={track}>{processSteps.map(s=>(
   <article className="step" key={s.n}><span className="step-n">{s.n}</span>
    <h3>{s.t}</h3><p>{s.d}</p></article>))}
   <article className="step step-end"><h3>Your move.</h3>
    <a href="#contact">Start a project <Arrow/></a></article>
  </div>
 </section>}
