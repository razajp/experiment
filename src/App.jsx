import React,{useEffect,useRef,useState} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Loader from './components/Loader.jsx'
import Nav from './components/Nav.jsx'; import Hero from './components/Hero.jsx'
import {Manifesto,Showreel,Services,Process} from './components/Sections.jsx'
import Work from './components/Work.jsx'
import {Story,Stats,Testimonials,Clients,Team,Contact,Footer}
 from './components/TeamContact.jsx'
import {useReveal,reduced,TrailCanvas} from './components/widgets.jsx'
gsap.registerPlugin(ScrollTrigger)
export default function App(){
 const [loaded,setLoaded]=useState(false),root=useRef(null)
 useReveal(root,[loaded])
 useEffect(()=>{if(reduced())return
  const lenis=new Lenis({lerp:.09,smoothWheel:true})
  window.__sparkLenis=lenis
  lenis.on('scroll',ScrollTrigger.update)
  const raf=t=>lenis.raf(t*1000)
  gsap.ticker.add(raf);gsap.ticker.lagSmoothing(0)
  const anchor=e=>{const a=e.target.closest('a[href^="#"]');if(!a)return
   const el=document.querySelector(a.getAttribute('href'));if(!el)return
   e.preventDefault();lenis.scrollTo(el,{offset:-70,duration:1.4})}
  document.addEventListener('click',anchor)
  return ()=>{document.removeEventListener('click',anchor);gsap.ticker.remove(raf)
   delete window.__sparkLenis;lenis.destroy()}},[])
 useEffect(()=>{document.body.style.overflow=loaded?'':'hidden'
  if(loaded)ScrollTrigger.refresh()},[loaded])
 return <div ref={root} className="app">
  <Loader onDone={()=>setLoaded(true)}/><TrailCanvas/><Nav/>
  <main>
   <Hero ready={loaded}/><Manifesto/><Showreel/><Services/><Work/>
   <div className="sheet">
    <Process/><Story/><Team/><Stats/><Testimonials/><Clients/><Contact/>
   </div>
  </main>
  <Footer/></div>}
