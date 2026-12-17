import React,{useEffect,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {team,projects} from '../data.js'
import {Head} from './Sections.jsx'
import {useModal,Logo,Arrow,Magnetic,CountUp,SocialIcon,RollLink,Tilt} from './widgets.jsx'
function BioModal({m,onClose}){
 const ref=useModal(!!m,onClose)
 return <AnimatePresence>{m&&<motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
  onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
  <motion.div ref={ref} className="case bio" role="dialog" aria-modal="true" aria-label={m.name+' biography'}
   initial={{y:70,opacity:0}} animate={{y:0,opacity:1}} exit={{y:50,opacity:0}} transition={{duration:.5,ease:[.22,1,.36,1]}}>
   <button className="case-close" onClick={onClose} aria-label="Close biography">×</button>
   <img className="bio-portrait" src={m.photo} alt={m.name+' portrait'}/>
   <h3>{m.name}</h3><p className="bio-role">{m.role} — Karachi</p><p className="case-about">{m.bio}</p>
   <div className="case-cols">
    <div><h4>Expertise</h4><ul className="chips">{m.expertise.map(s=><li key={s}>{s}</li>)}</ul></div>
    <div><h4>Highlights</h4><ul className="ticks">{m.achievements.map(d=><li key={d}>{d}</li>)}</ul></div>
   </div>
  </motion.div></motion.div>}</AnimatePresence>}
export function Team(){
 const [sel,setSel]=useState(null)
 return <><section className="team" id="team">
  <Head index="06" note="Est. Karachi" label="The pair" ghost="TEAM" title={<>Two founders, <em className="serif-orange">one spark</em></>}/>
  <p className="team-intro" data-reveal>Karachi-based, 3+ years building software for garment, textile, education and commerce businesses across Pakistan.</p>
  <div className="team-grid">{team.map((m,i)=>(
   <article className="member" key={m.name} data-reveal>
    <button className="member-visual" onClick={()=>setSel(m)} aria-label={'Read '+m.name+' biography'}>
     <img className="member-photo" src={m.photo} alt={m.name+' — '+m.role} loading="lazy"/>
     <span className="member-sign" aria-hidden="true">{m.initials}</span>
     <span className="member-pill">Bio ↗</span></button>
    <h3>{m.name}</h3><p>{m.role}</p>
    <button className="text-link" onClick={()=>setSel(m)}>Read bio <Arrow/></button>
   </article>))}</div>
 </section><BioModal m={sel} onClose={()=>setSel(null)}/></>}

export function Story(){
 return <section className="story" id="story">
  <Head index="05" note="Since day one" label="Our story" ghost="STORY"
   title={<>Built on factory <em className="serif-orange">floors</em></>}/>
  <div className="story-grid">
   <p className="story-lead" data-reveal>SparkPair started where software usually
    fails: on the floor, between cutting tables, dispatch registers and
    WhatsApp follow-ups. We build the system around the work — never the
    other way round.</p>
   <p className="story-pull" data-reveal>“Software should fit the floor,
    not force the floor to fit the software.”<span>— the rule we started with</span></p>
   <div className="story-photos">
    {team.map(m=>(
     <figure key={m.name} data-reveal>
      <img src={m.photo} alt={m.name+' — '+m.role} loading="lazy" data-parallax/>
      <figcaption>{m.name}<span>{m.role} — Karachi, PK</span></figcaption>
     </figure>))}
   </div>
  </div>
 </section>}

export function Stats(){
 const rows=[[150,'+','Projects delivered'],[10,'','Products in the wild'],
  [98,'%','Client satisfaction'],[48,'h','Response time']]
 return <section className="stats" aria-label="SparkPair in numbers">
  {rows.map(([n,s,l])=>(
   <div key={l} data-reveal><strong><CountUp to={n} suffix={s}/></strong>
    <span>{l}</span></div>))}
 </section>}

const quotes=[
 ['Order booking se dispatch tak, sab ek screen par hai. Register wala jhanjhat khatam ho gaya.','Garment factory owner, Karachi'],
 ['Stock ab size aur colour ke hisaab se dikhta hai. Pehle har order par phone ghumana parta tha.','Textile wholesaler, Lahore'],
 ['FBR invoices khud submit ho jati hain. Finance team ka aadha din bach gaya.','Finance head, retail chain'],
]
export function Testimonials(){
 return <section className="voices" aria-label="Client voices">
  <Head index="07" note="Unscripted" label="Client voices" ghost="VOICES"
   title={<>Heard on the <em className="serif-orange">floor</em></>}/>
  <div className="voice-grid">{quotes.map(([q,r])=>(
   <figure key={r} data-reveal>
    <blockquote>“{q}”</blockquote>
    <figcaption>{r}</figcaption>
   </figure>))}
  </div>
 </section>}

export function Clients(){
 const names=projects.map(p=>p.name)
 return <section className="clients" aria-label="Products and clients">
  <p className="label"><i/>In production today</p>
  <div className="ticker" aria-hidden="true">
   <div className="ticker-track">
    {[0,1].map(copy=>(
     <span key={copy} className="ticker-row">
      {names.map(n=><span key={n} className="ticker-item">{n}<i aria-hidden="true"/></span>)}
     </span>))}
   </div>
  </div>
  <p className="sr-only">{names.join(', ')}</p>
 </section>}

export function Contact(){
 const [email,setEmail]=useState(''),[sent,setSent]=useState(false),[err,setErr]=useState('')
 const submit=e=>{e.preventDefault()
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setErr('Sahi email likho, phir bhejo.');return}
  setErr('');setSent(true)}
 return <section className="contact" id="contact">
  <div className="contact-card" data-reveal>
   <span className="contact-ghost" aria-hidden="true">S</span>
   <p className="label light"><i/>Contact</p>
   <h2>Ready to start<br/>something <em className="serif-orange">great?</em></h2>
   <div className="contact-grid">
    <div>
     <p className="contact-lead">Tell us where it hurts — orders, stock, production, follow-ups. We reply within 48 hours with honest next steps, not a sales deck.</p>
     <ul className="contact-points"><li>48h response time</li><li>150+ projects delivered</li><li>Karachi, Pakistan</li></ul>
     <p className="contact-direct"><a href="tel:+923165825495">+92 316 5825495</a>
      <a href="mailto:hello@sparkpair.dev">hello@sparkpair.dev</a></p>
    </div>
    {sent?<motion.div className="sent" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} role="status">
      <span className="sent-check"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span><h3>Mil gaya.</h3>
      <p>Shukriya — hum 48 ghanton ke andar {email} par jawab denge.</p></motion.div>
    :<form onSubmit={submit} noValidate>
      <label htmlFor="cemail">Your work email</label>
      <input id="cemail" type="email" value={email} onChange={e=>setEmail(e.target.value)}
       placeholder="you@company.com" autoComplete="email" aria-describedby={err?'cemail-err':undefined}/>
      {err&&<p className="form-err" id="cemail-err" role="alert">{err}</p>}
      <Magnetic><button className="btn btn-orange" type="submit">
       <span className="btn-fill"/><span className="btn-label">Start a project <Arrow/></span></button></Magnetic>
      <small>Local demo form — kuch bheja ya store nahi hota. Asal rabta email/phone par.</small>
     </form>}
   </div>
  </div>
 </section>}
export function Footer(){
 const [time,setTime]=useState('')
 useEffect(()=>{const f=()=>setTime(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Karachi'}).format(new Date()))
  f();const id=setInterval(f,1000);return ()=>clearInterval(id)},[])
 return <footer className="footer">
  <div className="footer-top">
   <Logo light/>
   <p className="footer-tag">Refining digital chaos<br/>into <em className="serif-orange">functional art.</em></p>
   <nav aria-label="Footer">{[['Services','#services'],['Work','#work'],['Process','#process'],['Team','#team'],['Contact','#contact']].map(([t,h])=>(
    <RollLink key={t} href={h}>{t}</RollLink>))}</nav>
   <div className="footer-meta"><span>Karachi, Pakistan</span><span className="clock">{time} PKT</span>
    <span className="socials">
     {[['linkedin','LinkedIn'],['github','GitHub'],['instagram','Instagram']].map(([n,l])=>(
      <a key={n} href="#top" aria-label={l+' (placeholder)'}><SocialIcon name={n}/></a>))}</span></div>
  </div>
  <h2 className="footer-word" aria-label="SparkPair">{'SPARKPAIR'.split('').map((c,i)=>(
   <span key={i} aria-hidden="true">{c}</span>))}</h2>
  <div className="footer-bottom"><span>© {new Date().getFullYear()} SparkPair. All rights reserved.</span>
   <a href="#top">Back to top ↑</a></div>
 </footer>}
