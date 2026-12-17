import React, { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from './components/Loader.jsx'; import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'; import Hero from './components/Hero.jsx'
import { Manifesto, Work, Services, Stats, Process, Quote, Footer } from './components/Sections.jsx'
import { useReveal, reduced } from './components/widgets.jsx'
gsap.registerPlugin(ScrollTrigger)
export default function App(){
  const [loaded,setLoaded]=useState(false); const root=useRef(null)
  useReveal(root,[loaded])
  useEffect(()=>{ if(reduced()) return
    const lenis=new Lenis({lerp:.09,smoothWheel:true})
    lenis.on('scroll',ScrollTrigger.update)
    const raf=t=>lenis.raf(t*1000)
    gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0)
    return ()=>{gsap.ticker.remove(raf);lenis.destroy()} },[])
  useEffect(()=>{ document.body.style.overflow=loaded?'':'hidden'
    if(loaded) ScrollTrigger.refresh() },[loaded])
  return <div ref={root}>
    <Loader done={loaded} onDone={()=>setLoaded(true)}/>
    <Cursor/><Nav/>
    <main><Hero ready={loaded}/><Manifesto/><Work/><Services/><Stats/><Process/><Quote/></main>
    <Footer/></div>
}
