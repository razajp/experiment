import React,{useEffect,useRef,useState} from 'react'
import gsap from 'gsap'
export const reduced=()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches
// Cursor-origin liquid fill: grows from entry point, shrinks toward exit point.
// The button itself never moves, only the fill inside it does.
const origin=e=>{const el=e.currentTarget,r=el.getBoundingClientRect()
 el.style.setProperty('--fx',((e.clientX-r.left)/r.width*100)+'%')
 el.style.setProperty('--fy',((e.clientY-r.top)/r.height*100)+'%')
 el.style.setProperty('--fd',(Math.hypot(r.width,r.height)*1.7)+'px')}
const centre=e=>{const el=e.currentTarget,r=el.getBoundingClientRect()
 el.style.setProperty('--fx','50%');el.style.setProperty('--fy','50%')
 el.style.setProperty('--fd',(Math.hypot(r.width,r.height)*1.7)+'px')}
// Shared by every button on the site, navbar pills included,
// so the hover fill behaves the same everywhere.
export const liquidProps={onMouseEnter:origin,onMouseLeave:origin,onPointerDown:origin,onFocus:centre}
// Per-letter text roll, same action as the menu links: each letter
// rolls up to its copy with a small stagger on hover.
export function RollText({text}){
 return <span className="roll" aria-hidden="true">{text.split('').map((c,i)=>
  <span className="roll-c" key={i} style={{'--d':(i*14)+'ms'}}>
   <span>{c===' '?' ':c}</span><span>{c===' '?' ':c}</span>
  </span>)}</span>}
export function FillButton({children,href,variant='dark',magnetic=false}){
 const ref=useRef(null),labelRef=useRef(null)
 const parts=React.Children.toArray(children)
 const label=parts.filter(p=>typeof p==='string').join('').trim()
 const fine=()=>!reduced()&&matchMedia('(hover:hover) and (pointer:fine)').matches
 const onMove=e=>{
  if(!magnetic||!fine()||!ref.current)return
  const r=ref.current.getBoundingClientRect()
  const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2)
  // Button leans toward the cursor and the label inside leans
  // the same way, clearly visible, at about half the button's
  // travel. Travel is capped so a hero button can never reach
  // its neighbour: max 12px across against a 24px gap leaves
  // clear space at the extreme. Depth, transforms only.
  const cap=(v,m)=>Math.max(-m,Math.min(m,v))
  gsap.to(ref.current,{x:cap(dx*.28,12),y:cap(dy*.34,10),duration:.55,ease:'power3.out',overwrite:'auto'})
  gsap.to(labelRef.current,{x:cap(dx*.14,6),y:cap(dy*.17,5),duration:.55,ease:'power3.out',overwrite:'auto'})
 }
 const onLeave=e=>{
  origin(e)
  if(!magnetic||!ref.current)return
  gsap.to([ref.current,labelRef.current],
   {x:0,y:0,duration:.8,ease:'elastic.out(1,.45)',overwrite:'auto'})
 }
 return <a ref={ref} href={href} aria-label={label||undefined}
  onMouseEnter={origin} onMouseLeave={onLeave} onMouseMove={onMove}
  onPointerDown={origin} onFocus={centre}
  className={'btn liquid btn-'+variant+(magnetic?' magnetic':'')}>
  <span className="btn-label" ref={labelRef}>
   {parts.map((p,i)=>typeof p==='string'
    ?<RollText key={i} text={p.trim()}/>
    :<React.Fragment key={i}>{p}</React.Fragment>)}
  </span></a>}
export function CountUp({to,suffix=''}){
 const ref=useRef(null),[v,setV]=useState(reduced()?to:0)
 useEffect(()=>{if(reduced())return;const obj={n:0};let tween
  const run=()=>{tween=gsap.to(obj,{n:to,duration:1.6,ease:'power3.out',onUpdate:()=>setV(Math.round(obj.n)),onComplete:()=>setV(to)})}
  if(!('IntersectionObserver' in window)){run();return ()=>tween?.kill()}
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();run()}},{threshold:.4})
  if(ref.current)io.observe(ref.current)
  return ()=>{io.disconnect();tween?.kill()}},[to])
 return <span ref={ref}>{v}{suffix}</span>}
export const Arrow=()=>(<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14 14 2M5 2h9v9" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>)
