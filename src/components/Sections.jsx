import React from 'react'
import {services,processSteps} from '../data.js'
import {Arrow,FillButton} from './widgets.jsx'

export const Head=({label,title,note})=>(
 <div className="sec-head">
  <p className="label" data-reveal><i/>{label}</p>
  <h2 data-reveal>{title}</h2>
  {note&&<p className="sec-note" data-reveal>{note}</p>}
 </div>)

export function InfoProof(){
 return <section className="info-proof" aria-label="About SparkPair">
  <div className="info-left" data-reveal>
   <p className="mono-label">Info:</p>
   <p className="info-text">SparkPair builds software around how your business
   actually runs — registers, spreadsheets and disconnected apps become
   <em className="serif-orange"> one calm system</em> your whole team uses.</p>
   <p className="avail"><span className="avail-dot" aria-hidden="true"/>
    Karachi, Pakistan — available for new projects</p>
  </div>
  <ul className="proof-list" data-reveal>
   <li><strong>150+</strong><span>Projects delivered</span></li>
   <li><strong>8 yrs</strong><span>Combined experience</span></li>
   <li><strong>98%</strong><span>Client satisfaction</span></li>
   <li><strong>10</strong><span>Products &amp; systems shipped</span></li>
  </ul>
 </section>}

export function Services(){
 return <section className="services" id="services">
  <Head label="01 — Services" note="*buyer ke problem ki zuban mein*"
   title={<>What we <em className="serif-orange">build</em></>}/>
  <div className="svc-rows">{services.map(s=>(
   <a className="svc-row" id={'svc-'+s.n} key={s.n} href="#contact" data-reveal>
    <span className="svc-n">{s.n}</span>
    <span className="svc-main"><strong>{s.t}</strong><span>{s.d}</span></span>
    <span className="svc-tags">{s.tags.join(' · ')}</span>
    <span className="svc-arrow" aria-hidden="true"><Arrow/></span>
   </a>))}
  </div>
 </section>}

export function Process(){
 return <section className="process" id="process">
  <Head label="03 — Process" title={<>From chaos to <em className="serif-orange">system</em></>}/>
  <div className="process-grid">{processSteps.map(s=>(
   <article className="step" key={s.n} data-reveal>
    <span className="step-n">{s.n}</span><h3>{s.t}</h3><p>{s.d}</p>
   </article>))}
   <article className="step step-end" data-reveal>
    <h3>Your move.</h3>
    <FillButton href="#contact" variant="dark">Start a project <Arrow/></FillButton>
   </article>
  </div>
 </section>}
