import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'
import { CountUp, Magnetic, reduced } from './widgets.jsx'
gsap.registerPlugin(ScrollTrigger)

export function Manifesto(){
  const ref=useRef(null)
  const text='We replace registers, spreadsheets and guesswork with software that fits your floor, your store and your team — designed to be felt, built to be used every single day.'
  useEffect(()=>{ if(reduced()) return
    const ctx=gsap.context(()=>{
      gsap.to('.manifesto .w',{color:'#f4f1ea',stagger:.06,ease:'none',
        scrollTrigger:{trigger:ref.current,start:'top 75%',end:'bottom 55%',scrub:.6}})
    },ref); return ()=>ctx.revert() },[])
  return <section className="manifesto" ref={ref}>
    <p className="eyebrow" data-reveal>( Manifesto )</p>
    <h2>{text.split(' ').map((w,i)=><span className="w" key={i}>{w} {i===7&&<span className="chip chip-a" aria-hidden="true"/>}{i===16&&<span className="chip chip-b" aria-hidden="true"/>}</span>)}</h2>
  </section>
}

const PROJECTS=[
 ['01','Garment ERP','Production, orders & size-wise stock in one live system','ERP / Textile','linear-gradient(135deg,#c8f31d,#3f6212)'],
 ['02','Inventory OS','Multi-store stock that answers in seconds, not registers','Inventory / Retail','linear-gradient(135deg,#7c5cff,#1e1b4b)'],
 ['03','AI Order Agent','WhatsApp orders parsed, confirmed and tracked automatically','AI / Automation','linear-gradient(135deg,#ff5c39,#7f1d1d)'],
 ['04','Commerce Suite','Storefront, POS and billing sharing one brain','E-commerce / POS','linear-gradient(135deg,#38bdf8,#0c2a4d)']]
export function Work(){
  return <section className="work" id="work">
    <div className="sec-head"><p className="eyebrow" data-reveal>( Selected work )</p>
      <h2 data-reveal>Work that<br/><span className="outline">works.</span></h2></div>
    <div className="work-grid">{PROJECTS.map(([n,t,d,tag,g],i)=>(
      <article className={`project ${i%2?'alt':''}`} key={n} data-reveal data-cursor="VIEW" tabIndex="0">
        <div className="project-visual" style={{background:g}}>
          <div className="pv-ui" data-parallax="-8">
            <div className="pv-bar"><i/><i/><i/></div>
            <div className="pv-rows"><span/><span/><span/></div>
            <div className="pv-chart">{[40,65,50,85,60,95].map((h,j)=><b key={j} style={{height:h+'%'}}/>)}</div>
          </div><span className="project-num">{n}</span></div>
        <div className="project-meta"><h3>{t}</h3><p>{d}</p><small>{tag}</small></div>
      </article>))}</div>
  </section>
}

const SERVICES=[
 ['Custom ERP & Business Systems','Workflows modelled on your operation — orders, production, accounts, approvals — not the other way round.'],
 ['Garment & Textile Software','Size/colour matrices, metre-wise stock, design orders, sampling to bulk. Built with the floor, for the floor.'],
 ['Web Apps & E-commerce','Fast storefronts, portals and dashboards with React/Next.js, designed to studio standard.'],
 ['AI Automation & Agents','Order parsing, follow-ups, reporting and support agents wired into your existing tools.'],
 ['POS, Billing & Inventory','Multi-branch stock, billing and reporting that stays in sync in real time.']]
export function Services(){
  const [open,setOpen]=useState(0)
  return <section className="services" id="services">
    <div className="sec-head"><p className="eyebrow" data-reveal>( What we do )</p>
      <h2 data-reveal>Capabilities</h2></div>
    <div>{SERVICES.map(([t,d],i)=>(
      <div className={`svc ${open===i?'open':''}`} key={t}>
        <button aria-expanded={open===i} data-cursor="OPEN"
          onMouseEnter={()=>setOpen(i)} onClick={()=>setOpen(open===i?-1:i)}>
          <small>0{i+1}</small><span>{t}</span><b aria-hidden="true">{open===i?'×':'+'}</b></button>
        <AnimatePresence initial={false}>{open===i&&(
          <motion.div className="svc-body" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}}
            exit={{height:0,opacity:0}} transition={{duration:.55,ease:[.22,1,.36,1]}}>
            <p>{d}</p><div className="svc-tags"><span>Strategy</span><span>Design</span><span>Build</span><span>Support</span></div>
          </motion.div>)}</AnimatePresence>
      </div>))}</div>
  </section>
}

export function Stats(){
  const stats=[[40,'+','Systems shipped'],[12,'','Industries served'],[98,'%','Clients who stay'],[24,'/7','Support mindset']]
  return <section className="stats">{stats.map(([n,s,l])=>(
    <div className="stat" key={l} data-reveal><strong><CountUp to={n} suffix={s}/></strong><p>{l}</p></div>))}
  </section>
}

const STEPS=[['Discover','We sit with your team and map how work really flows.'],
 ['Design','Interfaces your staff learn in minutes, motion included.'],
 ['Build','Weekly demos, real data, no big-bang surprises.'],
 ['Launch','Training, migration and go-live hand-holding.'],
 ['Grow','Reports, automation and new modules as you scale.']]
export function Process(){
  const ref=useRef(null), track=useRef(null)
  useEffect(()=>{ if(reduced()||innerWidth<900) return
    const ctx=gsap.context(()=>{
      const amt=()=>track.current.scrollWidth-innerWidth+80
      gsap.to(track.current,{x:()=>-amt(),ease:'none',
        scrollTrigger:{trigger:ref.current,start:'top top',end:()=>'+='+amt(),
          scrub:.8,pin:true,anticipatePin:1,invalidateOnRefresh:true}})
    },ref); return ()=>ctx.revert() },[])
  return <section className="process" id="process" ref={ref}>
    <div className="sec-head"><p className="eyebrow">( Process )</p><h2>How it moves</h2></div>
    <div className="process-track" ref={track}>{STEPS.map(([t,d],i)=>(
      <article className="step" key={t} data-cursor="DRAG"><small>0{i+1}</small><h3>{t}</h3><p>{d}</p></article>))}
    </div></section>
}

export function Quote(){
  return <section className="quote"><p className="eyebrow" data-reveal>( Word on the floor )</p>
    <blockquote data-reveal>“Pehle stock ginna parta tha. Ab system <em>khud batata hai</em> kya kahan hai.”</blockquote>
    <cite data-reveal>— Operations head, Karachi garment manufacturer</cite></section>
}

export function Footer(){
  const [time,setTime]=useState('')
  useEffect(()=>{ const f=()=>setTime(new Date().toLocaleTimeString('en-GB',
    {timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',second:'2-digit'}))
    f(); const id=setInterval(f,1000); return ()=>clearInterval(id) },[])
  return <footer className="footer" id="contact">
    <div className="footer-marquee" aria-hidden="true"><div className="marquee-track rev">
      {Array.from({length:6}).map((_,i)=><span key={i}>LET'S BUILD ✦ LET'S BUILD ✦ </span>)}</div></div>
    <p className="eyebrow" data-reveal>( Got a system to build? )</p>
    <h2 className="talk" data-reveal>{`LET'S TALK`.split('').map((c,i)=>(
      <span className="talk-char" key={i} style={{transitionDelay:(i*25)+'ms'}}>{c===' '?'\u00A0':c}</span>))}</h2>
    <Magnetic className="btn-circle" label="OPEN" href="mailto:hello@sparkpair.dev">Start ↗</Magnetic>
    <div className="footer-row">
      <span>Karachi, PK — {time} PKT</span>
      <nav aria-label="Footer">{['Work','Services','Process'].map(t=>(
        <a key={t} className="roll" href={'#'+t.toLowerCase()}
          onClick={e=>{e.preventDefault();document.querySelector('#'+t.toLowerCase())?.scrollIntoView({behavior:'smooth'})}}>
          <span>{t}</span><span aria-hidden="true">{t}</span></a>))}</nav>
      <a className="roll" href="mailto:hello@sparkpair.dev"><span>hello@sparkpair.dev</span><span aria-hidden="true">hello@sparkpair.dev</span></a>
      <span>© 2026 SparkPair</span>
    </div></footer>
}
