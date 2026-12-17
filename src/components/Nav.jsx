import React,{useCallback,useEffect,useRef,useState} from 'react'
import {Logo,useModal,reduced,liquidProps} from './widgets.jsx'
import {services,projects} from '../data.js'

export function KarachiClock({className=''}){
 const [time,setTime]=useState('')
 useEffect(()=>{
  const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',
   hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})
  const tick=()=>setTime(fmt.format(new Date()))
  tick();const id=setInterval(tick,1000)
  return ()=>clearInterval(id)},[])
 return <span className={className}>Karachi {time} PKT</span>}

function Roll({text}){
 return <span className="roll-text">
  <span className="sr-only">{text}</span>
  <span className="roll-letters" aria-hidden="true">
   {[...text].map((c,i)=>(
    <span key={i} style={{'--c':i}}>
     <span data-char={c===' '?'\u00A0':c}>{c===' '?'\u00A0':c}</span>
    </span>))}
  </span></span>}

const mainLinks=[
 {label:'Home',href:'#top'},
 {label:'Process',href:'#process'},
 {label:'Team',href:'#team'},
 {label:'Contact',href:'#contact'},
]

export default function Nav(){
 const [open,setOpen]=useState(false)
 const [group,setGroup]=useState(null)
 const [active,setActive]=useState('Home')
 const [scrolled,setScrolled]=useState(false)
 const panelRef=useRef(null)
 const animating=useRef(false)
 const openedOnce=useRef(false)
 const groupBtns=useRef({})
 const backBtns=useRef({})
 const close=useCallback(()=>{if(!animating.current)setOpen(false)},[])
 const wrapRef=useModal(open,close)

 useEffect(()=>{
  const fn=()=>setScrolled(scrollY>40)
  fn();addEventListener('scroll',fn,{passive:true})
  return ()=>removeEventListener('scroll',fn)},[])

 useEffect(()=>{
  const lenis=window.__sparkLenis
  if(open){lenis?.stop();document.body.style.overflow='hidden'}
  else{lenis?.start();document.body.style.overflow=''}
  return ()=>{document.body.style.overflow=''}},[open])

 useEffect(()=>{
  const panel=panelRef.current
  if(!panel||(!open&&!openedOnce.current))return
  openedOnce.current=true
  animating.current=true
  const phone=matchMedia('(max-width:639px)').matches
  const still=reduced()
  const closed='ellipse(0% 0% at 100% 0%)'
  const opened='ellipse(142% 142% at 100% 0%)'
  panel.style.visibility='visible'
  panel.style.pointerEvents=open?'auto':'none'
  const frames=phone
   ?(open?[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'translateY(0)'}]
         :[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-8px)'}])
   :[{clipPath:open?closed:opened},{clipPath:open?opened:closed}]
  if(!phone)panel.style.clipPath=open?closed:opened
  const anim=panel.animate(frames,{
   duration:still?0:phone?(open?360:280):600,
   easing:phone?'cubic-bezier(.4,0,.2,1)':'cubic-bezier(.65,0,.35,1)',
   fill:'forwards'})
  let live=true
  anim.finished.then(()=>{
   if(!live)return
   if(!phone)panel.style.clipPath=open?opened:closed
   panel.style.opacity=phone&&!open?'0':'1'
   anim.cancel()
   if(!open){panel.style.visibility='hidden';setGroup(null)}
   animating.current=false
  }).catch(()=>{animating.current=false})
  return ()=>{live=false;anim.cancel()}
 },[open])

 const toggle=()=>{
  if(animating.current)return
  setOpen(!open)}
 const go=label=>()=>{
  window.__sparkLenis?.start()
  setActive(label);setOpen(false)}
 const openGroup=key=>{
  setGroup(key)
  requestAnimationFrame(()=>backBtns.current[key]?.focus({preventScroll:true}))}
 const closeGroup=()=>{
  const from=group;setGroup(null)
  if(from)requestAnimationFrame(()=>groupBtns.current[from]?.focus({preventScroll:true}))}
 const openCase=p=>()=>{
  window.__sparkLenis?.start()
  setActive('Work');setOpen(false)
  const el=document.querySelector('#work')
  if(window.__sparkLenis&&el)window.__sparkLenis.scrollTo(el,{duration:1.1})
  else el?.scrollIntoView({behavior:reduced()?'auto':'smooth'})
  setTimeout(()=>dispatchEvent(new CustomEvent('spark:open-case',{detail:p.slug})),
   reduced()?60:1150)}

 const mainTab=open&&!group?0:-1
 const linkRow=(label,href,i,arrow)=>(
  <a key={label} href={href} onClick={go(label)} tabIndex={mainTab}
   className={'menu-link liquid'+(active===label?' active':'')} {...liquidProps}
   aria-current={active===label?'page':undefined}
   style={{'--i':i}}>
   <Roll text={label}/>
   <svg viewBox="0 0 16 16" aria-hidden="true" className={arrow?'always':''}>
    <path d={arrow?'M2.3 8h11.4m0 0-5 5M13.7 8l-5-5':'M3.2 12.8 12.8 3.2m0 0H5.4m7.4 0v7.4'}/>
   </svg>
  </a>)
 const groupRow=(key,label,i)=>(
  <button key={key} type="button" tabIndex={mainTab}
   ref={n=>{groupBtns.current[key]=n}}
   className="menu-link group-link liquid" {...liquidProps} style={{'--i':i}}
   aria-expanded={group===key} aria-controls={'menu-'+key}
   onClick={()=>openGroup(key)}>
   <Roll text={label}/>
   <svg viewBox="0 0 16 16" aria-hidden="true" className="always">
    <path d="M2.3 8h11.4m0 0-5 5M13.7 8l-5-5"/></svg>
  </button>)

 return <div ref={wrapRef}>
 <header className={'nav'+(scrolled&&!open?' scrolled':'')+(open?' open':'')}>
  <a className="nav-logo" href="#top" aria-label="SparkPair home" tabIndex={open?-1:undefined}
   onClick={open?go('Home'):undefined}><Logo size={40}/></a>
  <div className="nav-right">
   <a className="nav-pill nav-start liquid" {...liquidProps} href="#contact" tabIndex={open?-1:undefined}>
    <span className="pill-arrow" aria-hidden="true">
     <svg viewBox="0 0 16 16"><path d="M2 8h11M9 3l5 5-5 5"/></svg></span>
    <span className="pill-label">Start a project</span>
    <span className="pill-dot" aria-hidden="true"/>
   </a>
   <button type="button" className="nav-pill menu-btn liquid" {...liquidProps}
    aria-expanded={open} aria-controls="site-menu"
    aria-label={open?'Close menu':'Open menu'}
    data-autofocus={open||undefined} onClick={toggle}>
    <span className="menu-btn-label">{open?'Close':'Menu'}</span>
    <span className="menu-dots" aria-hidden="true"><span/><span/></span>
   </button>
  </div>
 </header>
 <button type="button" className="menu-backdrop" data-open={open}
  aria-label="Close menu" tabIndex={open?0:-1} onClick={close}/>
 <div ref={panelRef} id="site-menu" className="menu" data-open={open}
  role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open}>
  <div className="menu-views" data-group={group||undefined}>
   <div className="menu-main" inert={group!==null?'':undefined}>
    <p className="menu-label">Navigation</p>
    <nav className="menu-links" aria-label="Menu">
     {linkRow('Home','#top',0)}
     {groupRow('services','Services',1)}
     {groupRow('work','Work',2)}
     {linkRow('Process','#process',3)}
     {linkRow('Team','#team',4)}
     {linkRow('Contact','#contact',5)}
    </nav>
    <aside className="menu-meta">
     <p className="menu-meta-line">Digital solutions<br/><em>that spark growth</em></p>
     <div className="menu-meta-block">
      <span>Get in touch</span>
      <a href="mailto:hello@sparkpair.dev" tabIndex={mainTab}>hello@sparkpair.dev</a>
      <a href="tel:+923165825495" tabIndex={mainTab}>+92 316 5825495</a>
     </div>
     <div className="menu-meta-block">
      <span>Studio</span>
      <p>Karachi, Pakistan</p>
      <KarachiClock/>
     </div>
    </aside>
   </div>
   <div id="menu-services" className="menu-sub" data-active={group==='services'}
    inert={group!=='services'?'':undefined}>
    <button type="button" className="menu-back liquid" {...liquidProps}
     ref={n=>{backBtns.current.services=n}}
     tabIndex={open&&group==='services'?0:-1} onClick={closeGroup}>
     <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.7 8H2.3m0 0 5 5M2.3 8l5-5"/></svg>
     Services</button>
    <nav className="menu-links sub-links" aria-label="Services">
     {services.map((s,i)=>(
      <a key={s.n} href={'#svc-'+s.n} tabIndex={open&&group==='services'?0:-1}
       className="menu-link sub-link liquid" {...liquidProps} style={{'--i':i}} onClick={go('Services')}>
       <Roll text={s.t}/>
       <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3.2 12.8 12.8 3.2m0 0H5.4m7.4 0v7.4"/></svg>
      </a>))}
    </nav>
   </div>
   <div id="menu-work" className="menu-sub" data-active={group==='work'}
    inert={group!=='work'?'':undefined}>
    <button type="button" className="menu-back liquid" {...liquidProps}
     ref={n=>{backBtns.current.work=n}}
     tabIndex={open&&group==='work'?0:-1} onClick={closeGroup}>
     <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.7 8H2.3m0 0 5 5M2.3 8l5-5"/></svg>
     Work</button>
    <nav className="menu-links sub-links" aria-label="Work">
     {projects.map((p,i)=>(
      <button key={p.slug} type="button" tabIndex={open&&group==='work'?0:-1}
       className="menu-link sub-link liquid" {...liquidProps} style={{'--i':i}} onClick={openCase(p)}>
       <Roll text={p.name}/>
       <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3.2 12.8 12.8 3.2m0 0H5.4m7.4 0v7.4"/></svg>
      </button>))}
    </nav>
   </div>
  </div>
  <div className="menu-foot">
   <span className="menu-pills">
    <a className="menu-chip liquid" {...liquidProps} href="https://www.sparkpair.dev/downloads"
     target="_blank" rel="noreferrer" tabIndex={open?0:-1}><Roll text="Downloads"/></a>
    <a className="menu-chip liquid" {...liquidProps} href="mailto:hello@sparkpair.dev"
     tabIndex={open?0:-1}><Roll text="hello@sparkpair.dev"/></a>
   </span>
   <KarachiClock className="menu-clock"/>
   <span className="menu-socials">
    {[['in','LinkedIn'],['gh','GitHub'],['ig','Instagram']].map(([t,l])=>(
     <a key={t} href="#top" onClick={go('Home')} tabIndex={open?0:-1} className="liquid"
      {...liquidProps} aria-label={l+' (placeholder)'}><span>{t}</span></a>))}
   </span>
  </div>
 </div>
 </div>}
