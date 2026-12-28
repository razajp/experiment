import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {motion,AnimatePresence,useMotionValue,useSpring,useInView,animate} from 'framer-motion'
import {services,projects,team} from './data.js'
import {FillButton,Arrow,reduced,liquidProps} from './components/widgets.jsx'

gsap.registerPlugin(ScrollTrigger)
const EASE=[.22,1,.36,1]
const pad=n=>String(n).padStart(2,'0')
const startsAtTop=()=>!location.hash||location.hash==='#top'||location.hash.startsWith('#work/')
const pageLocked=()=>document.documentElement.classList.contains('spark-loading')
/* Force, never animate, back to the top. Lenis needs force:true
   while stopped, otherwise scrollTo returns early and its old
   restored target survives until unlock. That was the refresh
   creep: smooth native scroll interrupted by the loader lock,
   then a stopped-Lenis reset that silently did nothing. */
function forceTop(){
 window.__sparkLenis?.scrollTo(0,{immediate:true,force:true})
 window.scrollTo({top:0,left:0,behavior:'instant'})
 document.documentElement.scrollTop=0
 if(document.body)document.body.scrollTop=0
}
function lockPageScroll(){
 document.documentElement.classList.add('spark-loading')
 if(document.body)document.body.style.overflow='hidden'
 window.__sparkLenis?.stop()
 forceTop()
}
function unlockPageScroll(){
 if(startsAtTop())forceTop()
 document.documentElement.classList.remove('spark-loading')
 if(document.body&&!document.querySelector('.menu'))document.body.style.overflow=''
 if(startsAtTop())forceTop()
 window.__sparkLenis?.start()
 if(startsAtTop())forceTop()
}

function Clock(){
 const [t,setT]=useState('')
 useEffect(()=>{
  const f=()=>setT(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date()))
  f();const i=setInterval(f,1000);return ()=>clearInterval(i)
 },[])
 return <span className="clock">KHI {t} PKT</span>
}

/* Loader on every page: home, each case study, back to work,
   next project. It really preloads that page's images and
   fonts and decodes them, so nothing pops in or stutters
   after the reveal. Counter follows real loaded assets,
   with a short minimum so the beat reads, and a timeout
   so it can never get stuck. Columns move up/down in
   random order, blur in the second half, then fade out
   smoothly instead of vanishing. */
function preloadImage(src){
 return new Promise(resolve=>{
  const img=new Image()
  img.decoding='async'
  img.onload=()=>{const d=img.decode?img.decode():Promise.resolve();d.catch(()=>{}).finally(resolve)}
  img.onerror=resolve
  img.src=src
  if(img.complete&&img.naturalWidth>0){
   const d=img.decode?img.decode():Promise.resolve();d.catch(()=>{}).finally(resolve)
  }
 })
}
function Loader({assets,minTime,onDone}){
 const skip=reduced()
 const [count,setCount]=useState(0)
 const [lift,setLift]=useState(false)
 const [gone,setGone]=useState(false)
 const cols=useMemo(()=>{
  const dirs=[-1,-1,-1,1,1,1]
  for(let i=dirs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[dirs[i],dirs[j]]=[dirs[j],dirs[i]]}
  const order=[0,1,2,3,4,5]
  for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  return dirs.map((d,i)=>({d,delay:order[i]*.055}))
 },[])
 useEffect(()=>{
  let cancelled=false,finished=false
  const timers=[]
  const t0=performance.now()
  const unique=[...new Set(assets)]
  const total=unique.length+1
  let done=0,target=0,shown=0
  const clamp=n=>Math.max(0,Math.min(100,Math.floor(n)||0))
  const publish=n=>{
   shown=Math.max(shown,clamp(n))
   setCount(prev=>Math.max(clamp(prev),shown))
  }
  const bump=()=>{
   done=Math.min(total,done+1)
   target=Math.max(target,Math.min(99,Math.round(done/total*100)))
  }
  unique.forEach(src=>preloadImage(src).then(()=>{if(!cancelled)bump()}))
  const fonts=(document.fonts
   ?Promise.all([
     document.fonts.load('700 16px "Plus Jakarta Sans"'),
     document.fonts.load('800 16px "Plus Jakarta Sans"'),
     document.fonts.load('600 16px "Plus Jakarta Sans"'),
     document.fonts.load('italic 300 16px "Plus Jakarta Sans"'),
     document.fonts.load('400 16px "Plus Jakarta Sans"'),
     document.fonts.load('400 12px "IBM Plex Mono"'),
     document.fonts.ready,
    ]).catch(()=>{})
   :Promise.resolve())
  fonts.then(()=>{if(!cancelled)bump()})
  let tick=null
  const finish=()=>{
   if(cancelled||finished)return
   finished=true
   if(tick)clearInterval(tick)
   target=100;publish(100);setLift(true)
   /* Page animations start while a little reveal is left:
      columns take .95s plus up to .275s stagger, and the
      ready gate opens at 780ms, about 70 to 75 percent of
      their travel. The loader itself unmounts at 1280ms. */
   timers.push(setTimeout(()=>{if(!cancelled)onDone()},skip?220:780))
   timers.push(setTimeout(()=>{if(!cancelled)setGone(true)},skip?320:1280))
  }
  /* Monotonic only: target never drops, shown never drops,
     and the reveal waits until the counter has visibly
     rolled to a true 100. Assets plus minimum time unlock
     100; the timeout unlocks it too, but still rolls there
     before lifting, so it never jumps or goes backwards. */
  let unlocked=false
  tick=setInterval(()=>{
   if(!unlocked&&done>=total&&performance.now()-t0>=minTime){
    unlocked=true;target=100
   }
   if(shown<target){
    publish(Math.min(target,shown+Math.max(1,Math.ceil((target-shown)*.22))))
   }
   if(unlocked&&shown>=100)finish()
  },40)
  const timeout=setTimeout(()=>{
   if(cancelled||finished)return
   unlocked=true;target=100
  },4200)
  return ()=>{cancelled=true;clearInterval(tick);clearTimeout(timeout);timers.forEach(clearTimeout)}
 },[])
 if(gone)return null
 /* One displayed value feeds the line and every digit. It is
    clamped at render too, so no state path can show <0 or >100. */
 const shownCount=Math.max(0,Math.min(100,Math.floor(count)||0))
 return <div className={'loader'+(lift?' lifting':'')} aria-hidden="true">
  <div className={'loader-cols'+(lift?' lifting':'')}>{cols.map((c,i)=>
   <motion.span key={i} className="loader-col" style={{'--gd':c.delay+'s'}}
    initial={{y:'0%'}}
    animate={{y:lift?(skip?'0%':(c.d*101)+'%'):'0%',opacity:lift&&skip?0:1}}
    transition={lift?{duration:skip?.3:.95,delay:skip?0:c.delay,ease:[.76,0,.24,1]}:{duration:0}}>
    <i className="col-solid"/>
   </motion.span>)}</div>
  <i className="loader-veil" aria-hidden="true"/>
  <motion.div className="loader-in"
   animate={{opacity:lift?0:1,y:lift?-14:0}}
   transition={lift?{duration:.4,ease:[.76,0,.24,1]}:{duration:0}}>
   <header className="loader-top">
    <img className="loader-logo" src={`${import.meta.env.BASE_URL}images/spark-pair6.png`} alt="SparkPair logo"/>
   </header>
   <div className="loader-centre">
    <div className="loader-line-meta"><span>LOADING</span><span>DIGITAL AGENCY</span></div>
    <div className="loader-line"><i style={{width:shownCount+'%'}}/></div>
   </div>
   <footer className="loader-bottom">
    <span className="loader-count" aria-label={shownCount+' percent'}>
     {[100,10,1].map(place=>{
      /* Cumulative position, not digit value: 009 to 010 and
         099 to 100 keep rolling upward instead of the 9 column
         travelling backwards to 0. */
      const pos=Math.floor(shownCount/place)
      const steps=place===100?2:place===10?11:101
      return <span className="odo" key={place} aria-hidden="true">
       <span className="odo-track" style={{'--d':pos}}>
        {Array.from({length:steps},(_,n)=><span key={n}>{n%10}</span>)}
       </span>
      </span>
     })}
     <i>%</i>
    </span>
   </footer>
  </motion.div>
 </div>
}

/* BytesPlatform menu mechanics: pill pair, dots morph to X,
   ellipse reveal from the Menu button itself, per-letter
   roll, sub-lists. */
function Roll({text}){
 return <span className="roll" aria-label={text}>{text.split('').map((c,i)=>
  <span className="roll-c" key={i} style={{'--d':(i*16)+'ms'}}>
   <span>{c===' '?'\u00a0':c}</span><span>{c===' '?'\u00a0':c}</span>
  </span>)}</span>
}
/* Text reveal system, one action everywhere: headings rise
   letter by letter from a mask (and roll on hover, same as
   button text), body/meta/kicker text rises word by word.
   Transform only, gated on ready + in view, plain text when
   reduced motion is on. */
function useShow(ready){
 const [ref,inView]=useRevealInView(ready)
 return [ref,reduced()||(ready&&inView)]
}
function LetterReveal({parts,ready,delay=0,hover=false}){
 const [ref,show]=useShow(ready)
 const plain=parts.map(([t])=>t).join(' ')
 if(reduced())return <span>{parts.map(([t,em],i)=>
  <span key={i}>{em?<em>{t}</em>:t}{i<parts.length-1?' ':''}</span>)}</span>
 const words=parts.flatMap(([t,em])=>t.split(' ').filter(Boolean).map(w=>[w,em]))
 let idx=0
 return <span ref={ref} className={'ltr-reveal'+(hover?' roll-hover':'')}
  aria-label={plain}>
  {words.map(([word,em],wi)=><span key={wi} aria-hidden="true"
    className={'ltr-word'+(em?' ltr-em':'')}>
   {word.split('').map((c,ci)=>{
    const n=idx++
    return <span className="ltr-mask" key={ci}>
     <motion.span className="ltr-in"
      initial={{yPercent:122,opacity:0}}
      animate={show?{yPercent:0,opacity:1}:{yPercent:122,opacity:0}}
      transition={{duration:.85,delay:delay+Math.min(n,24)*.035,ease:EASE}}>
      {hover
       ?<span className="roll-c" style={{'--d':(n*14)+'ms'}}>
         <span>{c}</span><span>{c}</span></span>
       :c}
     </motion.span></span>})}
   {wi<words.length-1?'\u00a0':''}
  </span>)}
 </span>
}
function WordsReveal({text,ready,delay=0,as='span',className,...rest}){
 const [ref,show]=useShow(ready)
 const M=motion[as]||motion.span
 if(reduced())return <M className={className} {...rest}>{text}</M>
 const words=text.split(' ')
 const step=words.length>24?.012:.03
 return <M ref={ref} className={className} aria-label={text} {...rest}>
  {words.map((w,i)=><span key={i} aria-hidden="true" className="w-mask">
   <motion.span className="w-in"
    initial={{yPercent:115,opacity:0}}
    animate={show?{yPercent:0,opacity:1}:{yPercent:115,opacity:0}}
    transition={{duration:.6,delay:delay+i*step,ease:EASE}}>{w}</motion.span>
   {i<words.length-1?'\u00a0':''}
  </span>)}
 </M>
}
/* The ellipse grows from the exact centre of the Menu/Close
   pill, not a fixed corner guess. Coordinates are converted
   from viewport space into the black panel's own box (the
   shell padding is 14px, 12px under 900px), so the origin
   stays glued to the button at every width. */
function menuOriginFrom(el){
 if(!el)return null
 const r=el.getBoundingClientRect()
 const pad=matchMedia('(max-width:900px)').matches?12:14
 return {x:(r.left+r.width/2-pad)+'px',
  y:(r.top+r.height/2-pad)+'px'}
}
function Menu({open,setOpen,origin,onOrigin}){
 const [view,setView]=useState('main')
 const closeRef=useRef(null)
 const closeMenu=el=>{
  const o=menuOriginFrom(el||closeRef.current)
  if(o)onOrigin(o)
  setOpen(false)
 }
 useEffect(()=>{
  if(open)setView('main')
  const esc=e=>{if(e.key==='Escape')closeMenu()}
  addEventListener('keydown',esc)
  return ()=>removeEventListener('keydown',esc)
 },[open])
 /* Keep the origin on the Close pill if the viewport changes
    while the menu is open, so closing still shrinks back
    into the button wherever it now sits. */
 useEffect(()=>{
  if(!open)return
  const f=()=>{const o=menuOriginFrom(closeRef.current);if(o)onOrigin(o)}
  addEventListener('resize',f)
  return ()=>removeEventListener('resize',f)
 },[open])
 const go=href=>{
  closeMenu()
  if(href.startsWith('#work/')){location.hash=href;return}
  if(location.hash.startsWith('#work/')){location.hash=href;return}
  requestAnimationFrame(()=>{
   const el=document.querySelector(href)
   if(!el)return
   if(window.__sparkLenis)window.__sparkLenis.scrollTo(el,{offset:-64,duration:1.3})
   else el.scrollIntoView({behavior:'smooth'})
  })
 }
 const main=[['Home','#top'],['Approach','#approach'],['Services','#services'],['Work','#work'],['Studio','#studio'],['Contact','#contact']]
 const linkV=reduced()?{hidden:{opacity:0},show:{opacity:1}}
  :{hidden:{opacity:0,y:44},show:{opacity:1,y:0,
    transition:{duration:.62,ease:EASE}}}
 const listV={hidden:{},show:{transition:{
  delayChildren:reduced()?0:.3,staggerChildren:reduced()?0:.07}}}
 /* Overlay is its own layer behind the panel so its fade never
    touches the panel: it fades in over the first 25% of the
    .72s open, and on close it holds until 75% of the ellipse
    shrink, then fades out over the last 25% instead of
    vanishing in one jump when the panel finishes.
    Open and close share one duration and one symmetric
    ease-in-out: the old ease-out made opening cover most of
    the screen almost instantly, then closing linger in a
    long slow tail near the button. */
 const menuDur=reduced()?.2:.72
 const menuEase=[.65,0,.35,1]
 return <AnimatePresence>{open&&<motion.div className="menu-shell"
   exit={{transition:{duration:menuDur}}}
   onClick={()=>closeMenu()}>
  <motion.div className="menu-overlay" aria-hidden="true"
   initial={{opacity:0}} animate={{opacity:1}}
   exit={{opacity:0,transition:{delay:menuDur*.75,
    duration:menuDur*.25,ease:menuEase}}}
   transition={{duration:menuDur*.25,ease:menuEase}}/>
  <motion.div className="menu" role="dialog" aria-modal="true" aria-label="Menu"
   style={{'--menu-origin-x':origin.x,'--menu-origin-y':origin.y}}
   initial={reduced()?{opacity:0}
    :{clipPath:'ellipse(0% 0% at var(--menu-origin-x) var(--menu-origin-y))'}}
   animate={reduced()?{opacity:1}
    :{clipPath:'ellipse(155% 155% at var(--menu-origin-x) var(--menu-origin-y))'}}
   exit={reduced()?{opacity:0}
    :{clipPath:'ellipse(0% 0% at var(--menu-origin-x) var(--menu-origin-y))'}}
   transition={{duration:menuDur,ease:menuEase}}
   onClick={e=>e.stopPropagation()}>
  <div className="menu-top">
   <button className="brand menu-brand" aria-label="SparkPair home" onClick={()=>go('#top')}>
    <img src={`${import.meta.env.BASE_URL}images/spark-pair6.png`} alt="SparkPair logo"/>
   </button>
   <div className="menu-top-actions">
    <button className="pill btn-light liquid" {...liquidProps} onClick={()=>go('#contact')}>
     <span className="btn-label"><Roll text="Start a project"/><i className="dot"/></span>
    </button>
    <button ref={closeRef} className="pill pill-menu open liquid" {...liquidProps}
     aria-label="Close menu" onClick={e=>closeMenu(e.currentTarget)}>
     <Roll text="Close"/><i className="dots"><b/><b/></i>
    </button>
   </div>
  </div>
  <div className="menu-in">
   <motion.p className="menu-label" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:reduced()?0:.38,duration:.4,ease:EASE}}>{view==='main'?'Navigation':view==='services'?'Services 01 to 08':'Work P.01 to P.10'}</motion.p>
   <AnimatePresence mode="wait">
    {view==='main'&&<motion.nav key="m" className="menu-links"
      variants={listV} initial="hidden" animate="show"
      exit={{opacity:0,x:-60,transition:{duration:.3,ease:EASE}}}>
     {main.map(([label,href])=><motion.button key={label} variants={linkV}
       onClick={()=>go(href)}><Roll text={label}/><Arrow/></motion.button>)}
     <motion.div className="menu-subnav" variants={linkV}>
      <button onClick={()=>setView('services')}>All services <span>08 →</span></button>
      <button onClick={()=>setView('work')}>All work <span>10 →</span></button>
     </motion.div>
    </motion.nav>}
    {view!=='main'&&<motion.nav key={view} className="menu-links small"
      variants={listV} initial="hidden" animate="show"
      exit={{opacity:0,x:-40,transition:{duration:.3,ease:EASE}}}>
     <motion.button className="menu-back" variants={linkV}
       onClick={()=>setView('main')}>← Back</motion.button>
     {(view==='services'
       ?services.map(s=>[s.n+'  '+s.t,'#services'])
       :projects.map((p,i)=>['P.'+pad(i+1)+'  '+p.name,'#work/'+p.slug]))
      .map(([label,href])=><motion.button key={label} variants={linkV}
        onClick={()=>go(href)}><Roll text={label}/><Arrow/></motion.button>)}
    </motion.nav>}
   </AnimatePresence>
   <motion.aside className="menu-meta" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:reduced()?0:.62,duration:.55,ease:EASE}}>
    <p className="menu-tag">Hard work behind the screen, <em>easy for users.</em></p>
    <a href="mailto:hello@sparkpair.dev">hello@sparkpair.dev</a>
    <a href="tel:+923165825495">+92 316 5825495</a>
    <span>Working worldwide</span>
    <Clock/>
   </motion.aside>
  </div>
  </motion.div>
 </motion.div>}</AnimatePresence>
}
function TopBar({ready}){
 const [scrolled,setScrolled]=useState(false)
 const [hidden,setHidden]=useState(false)
 const [open,setOpen]=useState(false)
 const [menuOrigin,setMenuOrigin]=useState(
  {x:'calc(100% - 5.5rem)',y:'2.375rem'})
 const toggleMenu=e=>{
  const o=menuOriginFrom(e.currentTarget)
  if(o)setMenuOrigin(o)
  setOpen(!open)
 }
 const [active,setActive]=useState('')
 useEffect(()=>{
  /* Hide on a small scroll down, show on a small scroll up.
     Direction is accumulated over a few px so trackpad jitter
     never flickers it, and the top of the page always shows it. */
  let last=scrollY,acc=0,raf=0
  const update=()=>{
   raf=0
   const y=Math.max(0,scrollY),d=y-last
   last=y
   setScrolled(y>40)
   if(y<90){acc=0;setHidden(false);return}
   if(Math.sign(d)!==Math.sign(acc))acc=0
   acc+=d
   if(acc>14){setHidden(true);acc=0}
   else if(acc<-10){setHidden(false);acc=0}
  }
  const f=()=>{if(!raf)raf=requestAnimationFrame(update)}
  update();addEventListener('scroll',f,{passive:true})
  return ()=>{removeEventListener('scroll',f);cancelAnimationFrame(raf)}
 },[])
 useEffect(()=>{if(open)setHidden(false)},[open])
 useEffect(()=>{
  const ids=['services','work','studio','contact']
  const io=new IntersectionObserver(es=>{
   es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)})
  },{rootMargin:'-38% 0px -52% 0px'})
  ids.forEach(id=>{const el=document.getElementById(id);if(el)io.observe(el)})
  return ()=>io.disconnect()
 },[])
 useEffect(()=>{
  if(pageLocked())return
  document.body.style.overflow=open?'hidden':''
  if(window.__sparkLenis){open?window.__sparkLenis.stop():window.__sparkLenis.start()}
 },[open])
 return <>
  <motion.header className={'topbar'+(scrolled&&!open?' scrolled':'')+(open?' menu-open':'')+(hidden&&!open?' nav-hidden':'')}
   aria-hidden={hidden&&!open||undefined}
   initial={reduced()?false:{y:-28,opacity:0}}
   animate={ready?{y:hidden&&!open?'-130%':0,opacity:hidden&&!open?0:1}:{}}
   transition={hidden&&!open
    ?{duration:reduced()?0:.42,ease:EASE}
    :{delay:ready&&scrollY<90?.05:0,duration:reduced()?0:.48,ease:EASE}}>
   <a href="#top" className="brand" aria-label="SparkPair home" onClick={()=>setOpen(false)}>
    <img src={`${import.meta.env.BASE_URL}images/spark-pair6.png`} alt="SparkPair logo"/>
   </a>
   <nav className="topbar-nav" aria-label="Sections">
    {[['Services','#services'],['Work','#work'],['Studio','#studio'],['Contact','#contact']].map(([l,h])=>
     <a key={l} href={h} className={active===h.slice(1)?'on':''}
      aria-current={active===h.slice(1)?'true':undefined}
      onClick={()=>setOpen(false)}>{l}</a>)}
   </nav>
   <div className="topbar-right">
    <a className="pill pill-dark liquid" href="#contact" {...liquidProps} onClick={()=>setOpen(false)}>
     <span className="btn-label"><Roll text="Start a project"/><i className="dot"/></span>
    </a>
    <button className={'pill pill-menu liquid'+(open?' open':'')} {...liquidProps} aria-expanded={open}
     aria-label={open?'Close menu':'Open menu'} onClick={toggleMenu}>
     <Roll key={open?'close':'menu'} text={open?'Close':'Menu'}/><i className="dots"><b/><b/></i>
    </button>
   </div>
  </motion.header>
  <Menu open={open} setOpen={setOpen}
   origin={menuOrigin} onOrigin={setMenuOrigin}/>
 </>
}

/* Hero, digital agency, services first. One positioning line,
   one short pitch, two clear actions, and a quiet 01-04 service
   index. No product screenshots, tabs or stats competing here;
   work lives in its own section below. */
const heroServices=[
 ['01','Websites'],
 ['02','Web & Mobile Apps'],
 ['03','Ecommerce'],
 ['04','AI & Automation'],
]
/* Hero playground 28 Dec: playful but contained. A dot field
   warps away from the pointer, headline words lean away and
   spring back, service chips float and dodge the cursor, and
   clicking empty hero space pops a small spark burst. All of
   it lives inside the hero only, no cursor follower or trail
   follows the user down the page. Reduced motion: static. */
function HeroPlay(){
 const ref=useRef(null)
 useEffect(()=>{
  if(reduced())return
  const canvas=ref.current;if(!canvas)return
  const ctx=canvas.getContext('2d');if(!ctx)return
  const hero=canvas.parentElement
  let raf=0,running=false,dead=false,W=0,H=0
  const mouse={x:-9999,y:-9999,tx:-9999,ty:-9999}
  let sparks=[],rings=[]
  const resize=()=>{
   const r=canvas.getBoundingClientRect()
   const dpr=Math.min(devicePixelRatio||1,1.5)
   W=r.width;H=r.height
   canvas.width=Math.max(2,Math.round(W*dpr))
   canvas.height=Math.max(2,Math.round(H*dpr))
   ctx.setTransform(dpr,0,0,dpr,0,0)
  }
  const frame=()=>{
   if(dead||!running)return
   mouse.x+=(mouse.tx-mouse.x)*.14
   mouse.y+=(mouse.ty-mouse.y)*.14
   ctx.clearRect(0,0,W,H)
   const gap=34,R=150
   for(let x=gap/2;x<W;x+=gap)for(let y=gap/2;y<H;y+=gap){
    const dx=x-mouse.x,dy=y-mouse.y
    const d=Math.hypot(dx,dy)
    let px=x,py=y,r=1.4,hot=0
    if(d<R&&d>0.01){
     const f=(1-d/R)
     px=x+dx/d*f*f*26;py=y+dy/d*f*f*26
     r=1.4+f*2.6;hot=f
    }
    ctx.beginPath();ctx.arc(px,py,r,0,6.283)
    ctx.fillStyle=hot>.25
     ?`rgba(232,72,31,${.14+hot*.55})`
     :'rgba(17,17,16,.13)'
    ctx.fill()
   }
   rings=rings.filter(rg=>rg.a>.01)
   for(const rg of rings){
    rg.r+=5.5;rg.a*=.9
    ctx.beginPath();ctx.arc(rg.x,rg.y,rg.r,0,6.283)
    ctx.strokeStyle=`rgba(232,72,31,${rg.a})`;ctx.lineWidth=1.6;ctx.stroke()
   }
   sparks=sparks.filter(sp=>sp.life>0)
   for(const sp of sparks){
    sp.x+=sp.vx;sp.y+=sp.vy;sp.vy+=.14;sp.vx*=.985;sp.life-=.022
    ctx.beginPath();ctx.arc(sp.x,sp.y,sp.r*sp.life,0,6.283)
    ctx.fillStyle=sp.c;ctx.globalAlpha=Math.max(sp.life,0);ctx.fill()
    ctx.globalAlpha=1
   }
   raf=requestAnimationFrame(frame)
  }
  const start=()=>{if(running||dead)return;resize();running=true;raf=requestAnimationFrame(frame)}
  const stop=()=>{running=false;cancelAnimationFrame(raf)}
  const pos=e=>{
   const r=canvas.getBoundingClientRect()
   return{x:e.clientX-r.left,y:e.clientY-r.top}
  }
  const onMove=e=>{const p=pos(e);mouse.tx=p.x;mouse.ty=p.y}
  const onLeave=()=>{mouse.tx=-9999;mouse.ty=-9999}
  const onDown=e=>{
   if(e.target.closest('a,button'))return
   const p=pos(e)
   rings.push({x:p.x,y:p.y,r:6,a:.55})
   for(let i=0;i<22;i++){
    const a=Math.random()*6.283,v=1.6+Math.random()*3.6
    sparks.push({x:p.x,y:p.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.2,
     r:1.6+Math.random()*2.2,life:1,
     c:Math.random()<.7?'#E8481F':'#111110'})
   }
  }
  hero.addEventListener('pointermove',onMove,{passive:true})
  hero.addEventListener('pointerleave',onLeave)
  hero.addEventListener('pointerdown',onDown)
  addEventListener('resize',resize)
  const io=new IntersectionObserver(([e])=>{
   if(e.isIntersecting)start();else stop()
  },{threshold:.02})
  io.observe(canvas)
  return ()=>{dead=true;stop();io.disconnect()
   hero.removeEventListener('pointermove',onMove)
   hero.removeEventListener('pointerleave',onLeave)
   hero.removeEventListener('pointerdown',onDown)
   removeEventListener('resize',resize)}
 },[])
 return <canvas ref={ref} className="hero-play" aria-hidden="true"/>
}

const heroChips=[
 ['Websites','#services','chip-a'],
 ['Web apps','#services','chip-b'],
 ['Mobile apps','#services','chip-c'],
 ['Ecommerce','#services','chip-d'],
 ['AI automation','#services','chip-e'],
]

function Hero({ready}){
 const rootRef=useRef(null)
 /* Words and chips lean away from the pointer, spring back.
    Direct style writes in one rAF, transform only. */
 useEffect(()=>{
  if(reduced()||!matchMedia('(hover:hover)').matches)return
  const root=rootRef.current;if(!root)return
  const items=[...root.querySelectorAll('.hero-word,.hero-float-chip')]
   .map(el=>({el,x:0,y:0,r:0,chip:el.classList.contains('hero-float-chip')}))
  let raf=0,mx=-9999,my=-9999,active=false
  const tick=()=>{
   let moving=false
   for(const it of items){
    const b=it.el.getBoundingClientRect()
    const cx=b.left+b.width/2,cy=b.top+b.height/2
    const dx=cx-mx,dy=cy-my,d=Math.hypot(dx,dy)
    const R=it.chip?190:170
    let tx=0,ty=0,tr=0
    if(d<R&&d>0.01){
     const f=(1-d/R),push=it.chip?30:13
     tx=dx/d*f*f*push;ty=dy/d*f*f*push
     tr=(dx>0?1:-1)*f*(it.chip?7:3.2)
    }
    it.x+=(tx-it.x)*.12;it.y+=(ty-it.y)*.12;it.r+=(tr-it.r)*.12
    if(Math.abs(it.x-tx)>.05||Math.abs(it.y-ty)>.05)moving=true
    it.el.style.transform=
     `translate(${it.x.toFixed(2)}px,${it.y.toFixed(2)}px) rotate(${it.r.toFixed(2)}deg)`
   }
   if(moving||active)raf=requestAnimationFrame(tick)
   else raf=0
  }
  const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)}
  const onMove=e=>{mx=e.clientX;my=e.clientY;active=true;kick()}
  const onLeave=()=>{mx=-9999;my=-9999;active=false;kick()}
  root.addEventListener('pointermove',onMove,{passive:true})
  root.addEventListener('pointerleave',onLeave)
  return ()=>{cancelAnimationFrame(raf)
   root.removeEventListener('pointermove',onMove)
   root.removeEventListener('pointerleave',onLeave)}
 },[ready])
 const fade=delay=>({
  initial:reduced()?false:{opacity:0,y:18},
  animate:ready?{opacity:1,y:0}:{},
  transition:{duration:.85,delay,ease:EASE},
 })
 const line=delay=>({
  initial:reduced()?false:{y:'108%'},
  animate:ready?{y:'0%'}:{},
  transition:{duration:1,delay,ease:EASE},
 })
 const W=({children,accent})=>(
  <span className={'hero-word'+(accent?' hero-accent':'')}>{children}</span>)
 return <section ref={rootRef} className="hero hero-playground" id="top" data-page-bg="#FAF9F6">
  <HeroPlay/>
  <div className="wrap hero-in">
   <div className="hero-top">
    <motion.p className="hero-eyebrow" {...fade(.02)}>
     <i/>Digital agency · Working worldwide
    </motion.p>
    <motion.p className="hero-available" {...fade(.1)}><i/>Available for new projects</motion.p>
   </div>
   <div className="hero-stage">
    {heroChips.map(([t,href,cls],i)=>(
     <motion.a key={t} href={href} aria-hidden="true" tabIndex={-1}
      className={'hero-float-chip '+cls}
      initial={reduced()?false:{opacity:0,scale:.7}}
      animate={ready?{opacity:1,scale:1}:{}}
      transition={{delay:.7+i*.09,type:'spring',stiffness:260,damping:17}}>
      {t}
     </motion.a>))}
    <h1 className="hero-title" aria-label="Complex engineering, made simple to use.">
     <span className="hero-line" aria-hidden="true"><motion.span {...line(.14)}>
      <W>Complex</W> <W>engineering,</W>
     </motion.span></span>
     <span className="hero-line" aria-hidden="true"><motion.span {...line(.26)}>
      <W>made</W> <span className="hero-chip"><img src={`${import.meta.env.BASE_URL}images/garmentsos-pro/garmentsos-pro.webp`} alt=""/></span> <W accent>simple</W> <W>to</W> <W>use.</W>
     </motion.span></span>
    </h1>
    <motion.p className="hero-hint" {...fade(.95)}>
     Move your cursor around. Click anywhere up here.
    </motion.p>
   </div>
   <div className="hero-row">
    <WordsReveal as="p" className="hero-sub" ready={ready} delay={.46}
     text="We build websites, web apps, mobile apps, online stores and smart business systems. The work behind the screen can be hard. Using it should feel easy."/>
    <motion.div className="hero-cta" {...fade(.58)}>
     <div className="hero-cta-row">
      <FillButton href="#contact" variant="accent" magnetic>Start a project <Arrow/></FillButton>
      <FillButton href="#services" variant="ghost" magnetic>Explore services</FillButton>
     </div>
     <p className="hero-cta-note">Founder reply · No sales team</p>
    </motion.div>
   </div>
   <motion.figure className="hero-visual"
    initial={reduced()?false:{opacity:0,y:56}}
    animate={ready?{opacity:1,y:0}:{opacity:0,y:56}}
    transition={reduced()?{duration:0}
     :{delay:.74,type:'spring',stiffness:110,damping:16,mass:1}}>
    <figcaption className="hero-visual-head">
     <span><i/>GarmentsOS PRO</span><span>Live product · Built by SparkPair</span>
    </figcaption>
    <img src={`${import.meta.env.BASE_URL}images/garmentsos-pro/garmentsos-pro.webp`} width="3840" height="2160" alt="GarmentsOS PRO dashboard made by SparkPair"/>
    <figcaption className="hero-visual-foot"><span>One clear screen for orders, stock and accounts</span><span>Orders · Stock · Accounts</span></figcaption>
   </motion.figure>
   <nav className="hero-index" aria-label="Our services">
    {heroServices.map(([n,t],i)=>
     <motion.a key={n} href="#services" className="hero-index-row" {...fade(.86+i*.06)}>
      <span className="hero-index-n">{n}</span>
      <span className="hero-index-t">{t}</span>
      <Arrow/>
     </motion.a>)}
   </nav>
  </div>
 </section>
}

function Manifesto({ready}){
 const text='A simple product still needs strong work behind it. We handle the data, steps, connections and automation, so your users get one clear and modern experience.'
 const hot=new Set(['simple','experience'])
 return <section className="manifesto" data-page-bg="#FFFFFF">
  <div className="wrap">
   <p className="sec-tag"><span>00</span><WordsReveal as="em" text="Our approach" ready={ready} delay={.08}/></p>
   <p className="manifesto-text" data-parallax="20" aria-label={text}>
    {text.split(' ').map((w,i)=><span key={i} aria-hidden="true"
      className={'m-word'+(hot.has(w.replace(/[^a-z]/gi,''))?' hot':'')}>{w} </span>)}
   </p>
   <Stats ready={ready}/>
  </div>
 </section>
}

function Count({to,suffix,ready}){
 const ref=useRef(null),inView=useInView(ref,{once:true,margin:'-60px'})
 const [n,setN]=useState(reduced()?to:0)
 useEffect(()=>{
  if(!ready||!inView||reduced())return
  const c=animate(0,to,{duration:1.4,ease:[.22,1,.36,1],onUpdate:v=>setN(Math.round(v))})
  return ()=>c.stop()
 },[ready,inView,to])
 return <span ref={ref}>{n}{suffix}</span>
}
function Stats({ready}){
 const items=[[150,'+','Projects delivered'],[8,'','Services, one team'],[10,'','Products shown here'],[2,'','Founders you talk to']]
 return <div className="stats">{items.map(([n,suf,label])=>
  <div className="stat" key={label}><strong><Count to={n} suffix={suf} ready={ready}/></strong><span>{label}</span></div>)}
 </div>
}
function Marquee({ready}){
 const words=['Websites','Web apps','Mobile apps','Ecommerce','Business systems','AI automation','UI/UX design','Growth support']
 const row=[...words,...words]
 return <div className={"marquee"+(ready?" ready":"")} aria-hidden="true"><div className="marquee-track">
  {row.map((w,i)=><span key={i}>{w}<i/></span>)}
 </div></div>
}
function SectionHead({no,title,note,light,ready}){
 return <div className={'sec-head'+(light?' light':'')}>
  <p className="sec-tag"><span>{no}</span>
   {note&&<WordsReveal as="em" text={note} ready={ready} delay={.08}/>}</p>
  <h2><LetterReveal parts={title} ready={ready} delay={.05} hover/></h2>
 </div>
}

/* How we work: clean editorial steps. One numbered row per
   stage, simple copy, and the result the client can expect.
   No board, no readout panel, no decoration. */
const stages=[
 {name:'Understand',status:'First, we listen',
  d:'We learn who will use the product, how they work today, what data they need and which tools must connect.',
  outcome:'A clear plan before design starts.'},
 {name:'Design',status:'Clear screens',
  d:'We turn hard needs into clear steps and modern screens. People should understand the product without a manual.',
  outcome:'Screens your team can use with ease.'},
 {name:'Build',status:'One product',
  d:'We build the website, app, server and connections together. The product stays fast, safe and ready to grow.',
  outcome:'One fast product for every device.'},
 {name:'Automate',status:'Less manual work',
  d:'Smart rules, alerts, AI and connected tools handle repeated work in the background, so your team saves time.',
  outcome:'Less manual work every day.'},
 {name:'Launch',status:'Support continues',
  d:'We launch with your team, track results, fix problems fast and keep making the product more useful.',
  outcome:'Support, tracking and steady improvements.'},
]
function ApproachStep({stage,index,ready}){
 const [ref,show]=useShow(ready)
 return <motion.article ref={ref} className="approach-step"
  initial={reduced()?false:{opacity:0,y:28}}
  animate={show?{opacity:1,y:0}:{opacity:0,y:28}}
  transition={{duration:.75,delay:index*.06,ease:EASE}}>
  <span className="approach-n">{pad(index+1)}</span>
  <div className="approach-title">
   <h3><LetterReveal parts={[[stage.name]]} ready={ready} delay={.04} hover/></h3>
   <WordsReveal as="p" className="approach-status" text={stage.status}
    ready={ready} delay={.1}/>
  </div>
  <WordsReveal as="p" className="approach-copy" text={stage.d}
   ready={ready} delay={.12}/>
  <div className="approach-outcome">
   <span>Result</span>
   <WordsReveal as="p" text={stage.outcome} ready={ready} delay={.16}/>
  </div>
 </motion.article>
}
function Approach({ready}){
 return <section className="chapter approach" id="approach" data-page-bg="#EEF1EC">
  <div className="wrap">
   <div className="approach-intro">
    <SectionHead no="01" note="How we work" ready={ready}
     title={[['From first call'],['to launch.',true]]}/>
    <WordsReveal as="p" className="approach-lede" ready={ready} delay={.16}
     text="Five clear steps. You always know what is happening, what comes next and who is doing the work."/>
   </div>
   <div className="approach-steps">
    {stages.map((stage,i)=>
     <ApproachStep key={stage.name} stage={stage} index={i} ready={ready}/>)}
   </div>
  </div>
 </section>
}

function Services({ready}){
 const [open,setOpen]=useState(2)
 return <section className="chapter dark" id="services" data-page-bg="#111110">
  <div className="wrap">
   <SectionHead no="02" note="Eight services, one team" light ready={ready}
    title={[['Our'],['services',true]]}/>
   <WordsReveal as="p" className="chapter-lede light" data-parallax="16" ready={ready} delay={.15}
    text="We plan, design, build, automate and support digital products. Open a service to learn more."/>
   <div className="acc">
    {services.map((s,i)=>{
     const on=open===i
     return <div className={'acc-row'+(on?' on':'')} key={s.n}>
      <button className="acc-head" aria-expanded={on} onClick={()=>setOpen(on?-1:i)}>
       <span className="acc-n">{s.n}</span>
       <span className="acc-t"><Roll text={s.t}/></span>
       <span className="acc-tags">{s.tags.join(' · ')}</span>
       <span className="acc-plus">{on?'−':'+'}</span>
      </button>
      <AnimatePresence initial={false}>
       {on&&<motion.div className="acc-body"
         initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}}
         exit={{height:0,opacity:0}} transition={{duration:.5,ease:EASE}}>
        <h3 className="acc-h">{s.t} services</h3><WordsReveal as="p" text={s.d} ready={ready}/>
        <ul className="chips dark-chips">{s.tags.map(t=><li key={t}>{t}</li>)}</ul>
        <a className="acc-link" href="#contact">Ask about {s.t.toLowerCase()} <Arrow/></a>
       </motion.div>}
      </AnimatePresence>
     </div>
    })}
   </div>
  </div>
 </section>
}

/* Selected work: editorial grid, alternating rhythm, filter
   chips with layout animation, real images only. */

/* Entrance gated on the loader: inView is remembered even
   under the loader, but the animation only starts when
   ready (reveal about 70 to 75 percent done) AND in view.
   Own observer plus a rect check on scroll, resize and a
   few timers after ready, so a card already on screen, a
   direct #work load, or a fast scroll past it can never
   stay stuck in its hidden initial state. */
function useRevealInView(ready){
 const ref=useRef(null)
 const [inView,setInView]=useState(false)
 useEffect(()=>{
  if(inView||reduced())return
  const el=ref.current
  if(!el)return
  const check=()=>{
   const r=el.getBoundingClientRect()
   if(r.bottom<0||(r.top<innerHeight*.94&&r.bottom>0))setInView(true)
  }
  const io='IntersectionObserver' in window
   ?new IntersectionObserver(es=>{
     if(es.some(e=>e.isIntersecting))setInView(true)
    },{threshold:.08,rootMargin:'0px 0px -6% 0px'})
   :null
  io?.observe(el)
  check()
  addEventListener('scroll',check,{passive:true})
  addEventListener('resize',check)
  const timers=ready?[0,160,480].map(ms=>setTimeout(check,ms)):[]
  return ()=>{
   io?.disconnect()
   removeEventListener('scroll',check)
   removeEventListener('resize',check)
   timers.forEach(clearTimeout)
  }
 },[ready,inView])
 return [ref,inView]
}
function Reveal({ready,delay=0,y=34,x=0,clip=false,className,children,as='div',...rest}){
 const [ref,inView]=useRevealInView(ready)
 const M=motion[as]||motion.div
 const show=reduced()||(ready&&inView)
 const hidden={opacity:0,y,x,...(clip?{clipPath:'inset(10% 4% 10% 4% round 1.5rem)'}:{})}
 const shown={opacity:1,y:0,x:0,...(clip?{clipPath:'inset(0% 0% 0% 0% round 1.5rem)'}:{})}
 return <M ref={ref} className={className} {...rest}
  initial={reduced()?false:hidden}
  animate={show?shown:hidden}
  transition={{duration:.85,delay:reduced()?0:delay,ease:EASE}}>
  {children}
 </M>
}
const workGroups={
 'garmentsos-pro':'Operations','textradeos':'Operations','garmentsos':'Operations',
 'embroideryos':'Operations','aquaflow':'Operations','novainvoice':'Management',
 'edusaas':'Management','ad-duha':'Management','equilibrium':'Management',
 'sidcup-family-golf':'Customer facing',
}
/* Work, third layout: an index and a stage. The left side is a
   plain project index, the right side is one big stage that
   changes as you move through the index. No card grid. */
function Work({ready}){
 const [filter,setFilter]=useState('All work')
 const [active,setActive]=useState(projects[0].slug)
 const filters=['All work','Operations','Management','Customer facing']
 const shown=projects.map((p,i)=>({...p,i}))
  .filter(p=>filter==='All work'||workGroups[p.slug]===filter)
 const current=shown.find(p=>p.slug===active)||shown[0]
 const pick=f=>{
  setFilter(f)
  const first=projects.find(p=>f==='All work'||workGroups[p.slug]===f)
  if(first)setActive(first.slug)
 }
 return <section className="chapter work-index" id="work" data-page-bg="#FFFFFF">
  <div className="wrap">
   <div className="work-index-head">
    <SectionHead no="03" note="Selected work P.01 to P.10" ready={ready}
     title={[['Selected'],['work',true]]}/>
    <div className="work-index-side">
     <WordsReveal as="p" className="work-index-lede" ready={ready} delay={.15}
      text="Move through the index. The stage shows each product. Open it to read the full case study and see the screens."/>
     <div className="work-filters" role="group" aria-label="Filter work">
      {filters.map(f=><button key={f} aria-pressed={filter===f}
        className={filter===f?'on':''} onClick={()=>pick(f)}>
        {filter===f&&<motion.span className="work-filter-pill" layoutId="work-filter"
         transition={reduced()?{duration:0}:{type:'spring',stiffness:420,damping:34,mass:.7}}/>}
        <span>{f}</span>
        <small>{f==='All work'?projects.length:projects.filter(p=>workGroups[p.slug]===f).length}</small>
       </button>)}
     </div>
    </div>
   </div>
   <div className="work-stage-layout">
    <nav className="work-index-list" aria-label="Projects">
     {shown.map((p,pos)=>{
      const on=current&&p.slug===current.slug
      return <motion.button key={p.slug} type="button"
       className={'work-index-row'+(on?' on':'')}
       aria-pressed={on}
       onMouseEnter={()=>setActive(p.slug)}
       onFocus={()=>setActive(p.slug)}
       onClick={()=>setActive(p.slug)}
       initial={reduced()?false:{opacity:0,x:-26}}
       whileInView={ready?{opacity:1,x:0}:{}}
       viewport={{once:true,margin:'-40px'}}
       transition={{duration:.65,delay:reduced()?0:pos*.045,ease:EASE}}>
       <span className="work-index-n">P.{pad(p.i+1)}</span>
       <span className="work-index-name"><Roll text={p.name}/></span>
       <span className="work-index-cat">{p.cat}</span>
       <Arrow/>
      </motion.button>})}
    </nav>
    {current&&<div className="work-stage">
     <AnimatePresence mode="wait" initial={false}>
      <motion.figure key={current.slug} className="work-stage-figure"
       initial={reduced()?false:{opacity:0,y:34}}
       animate={{opacity:1,y:0}}
       exit={reduced()?{opacity:0}:{opacity:0,y:-22}}
       transition={{duration:reduced()?0:.45,ease:EASE}}>
       <span className="work-stage-tag">P.{pad(current.i+1)} · {workGroups[current.slug]}</span>
       <img src={current.cover} alt={current.name+', '+current.cat} decoding="async"/>
      </motion.figure>
     </AnimatePresence>
     <AnimatePresence mode="wait" initial={false}>
      <motion.div key={current.slug+'-meta'} className="work-stage-meta"
       initial={reduced()?false:{opacity:0,y:16}}
       animate={{opacity:1,y:0}}
       exit={reduced()?{opacity:0}:{opacity:0,y:-10}}
       transition={{duration:reduced()?0:.38,ease:EASE}}>
       <div>
        <strong>{current.name}</strong>
        <p>{current.desc}</p>
       </div>
       <FillButton href={'#work/'+current.slug} variant="dark">View case study <Arrow/></FillButton>
      </motion.div>
     </AnimatePresence>
    </div>}
   </div>
   {/* Small screens: the same projects as plain stacked plates,
       each one a direct link, no hover needed. */}
   <div className="work-plates">
    {shown.map(p=><a key={p.slug} className="work-plate"
      href={'#work/'+p.slug} aria-label={'Open '+p.name+' case study'}>
     <span className="work-plate-tag">P.{pad(p.i+1)} · {workGroups[p.slug]}</span>
     <img src={p.cover} alt={p.name+', '+p.cat} loading="lazy" decoding="async"/>
     <span className="work-plate-body">
      <strong>{p.name}</strong>
      <span>{p.cat}</span>
      <small>{p.desc}</small>
     </span>
    </a>)}
   </div>
  </div>
 </section>
}

/* Case study page, one project per hash route, for example
   #work/garmentsos-pro. Browser back returns to the grid.
   Screens are shown whole, never cropped, in a large viewer
   with thumbnails and a lightbox. */
/* Feature tick that draws itself when it scrolls in. */
function CaseTick({ready,delay,children}){
 const [ref,inView]=useRevealInView(ready)
 const show=reduced()||(ready&&inView)
 return <motion.li ref={ref}
  initial={reduced()?false:{opacity:0,y:18}}
  animate={show?{opacity:1,y:0}:{opacity:0,y:18}}
  transition={{duration:.7,delay:reduced()?0:delay,ease:EASE}}>
  <svg className="tick-mark" width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
   <motion.path d="M2.5 8.5 6 12 13.5 3.5" fill="none" stroke="currentColor"
    strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
    initial={reduced()?false:{pathLength:0}}
    animate={show?{pathLength:1}:{pathLength:0}}
    transition={{duration:.5,delay:reduced()?0:delay+.18,ease:EASE}}/>
  </svg><span>{children}</span>
 </motion.li>
}
function CaseStudy({p,index,ready}){
 const next=projects[(index+1)%projects.length]
 const [shot,setShot]=useState(0)
 const [dir,setDir]=useState(1)
 const [zoom,setZoom]=useState(false)
 const total=p.shots.length
 const step=d=>{setDir(d);setShot(v=>(v+d+total)%total)}
 const goShot=i=>{setDir(i>=shot?1:-1);setShot(i)}
 useEffect(()=>{
  if(!zoom)return
  const prev=document.body.style.overflow
  document.body.style.overflow='hidden'
  window.__sparkLenis?.stop()
  const key=e=>{
   if(e.key==='Escape')setZoom(false)
   if(e.key==='ArrowRight')step(1)
   if(e.key==='ArrowLeft')step(-1)
  }
  addEventListener('keydown',key)
  return ()=>{removeEventListener('keydown',key);if(!pageLocked()){document.body.style.overflow=prev;window.__sparkLenis?.start()}}
 },[zoom,total])
 const rise=(delay,y=24,x=0)=>({
  initial:reduced()?false:{opacity:0,y,x},
  animate:ready?{opacity:1,y:0,x:0}:{opacity:0,y,x},
  transition:{delay:reduced()?0:delay,duration:reduced()?0:.55,ease:EASE},
 })
 return <main className="case" data-page-bg="#FAF9F6">
  <div className="wrap">
   <motion.a className="case-back" href="#work" {...rise(0,0,-18)}>
    <span className="case-back-arrow" aria-hidden="true">←</span> All work</motion.a>
   <motion.p className="case-code" {...rise(.04,10)}>
    <span className="case-px" data-parallax="5">P.{pad(index+1)} · Case study</span></motion.p>
   <h1 className="case-title">
    <LetterReveal parts={[[p.name]]} ready={ready} delay={.3} hover/>
   </h1>
   <p className="case-lede">
    <WordsReveal as="span" className="case-px" data-parallax="7"
     text={p.desc} ready={ready} delay={.3}/></p>
   <dl className="case-meta">
    {[['Category',p.cat],['What we built',p.deliver.join(', ')],['Tools',p.stack.join(', ')]]
     .map(([k,v],i)=><motion.div key={k} className="case-meta-item" {...rise(.25+i*.05,12)}>
      <WordsReveal as="dt" text={k} ready={ready} delay={.35+i*.06}/>
      <WordsReveal as="dd" className="case-px" data-parallax={3+i}
       text={v} ready={ready} delay={.42+i*.06}/></motion.div>)}
    <motion.div className="case-meta-action" {...rise(.41,12)}>
     <FillButton href="#contact" variant="accent">Start a project <Arrow/></FillButton>
    </motion.div>
   </dl>
   {/* Cover rises from below and settles with a slight
       spring overshoot, one soft bounce, nothing over.
       Bounce is on the figure only: no inner scale, clip
       or parallax, so the image is never cut. */}
   <motion.figure className="case-cover"
    initial={reduced()?false:{opacity:0,y:80}}
    animate={ready?{opacity:1,y:0}:{opacity:0,y:80}}
    transition={reduced()?{duration:0}
     :{delay:.62,type:'spring',stiffness:110,damping:16,mass:1}}>
    <img src={p.cover} alt={p.name+', '+p.cat} decoding="async"/>
   </motion.figure>
   <div className="case-cols">
    <section>
     <WordsReveal as="p" className="case-kicker" data-parallax="6"
      text="01 · The problem" ready={ready}/>
     <h2 data-parallax="8"><LetterReveal parts={[['What was hard']]} ready={ready} delay={.06} hover/></h2>
     <WordsReveal as="p" data-parallax="5" text={p.problem} ready={ready} delay={.18}/>
    </section>
    <section>
     <WordsReveal as="p" className="case-kicker" data-parallax="6"
      text="02 · What we built" ready={ready} delay={.1}/>
     <h2 data-parallax="8"><LetterReveal parts={[['What we made']]} ready={ready} delay={.16} hover/></h2>
     <WordsReveal as="p" data-parallax="5" text={p.about} ready={ready} delay={.28}/>
    </section>
   </div>
   <section className="case-features">
    <div>
     <WordsReveal as="p" className="case-kicker" data-parallax="6"
      text="03 · Key features" ready={ready}/>
     <h2 data-parallax="8"><LetterReveal parts={[['Inside the product']]} ready={ready} delay={.06} hover/></h2>
    </div>
    <ul className="ticks case-ticks">{p.deliver.map((d,i)=>
     <CaseTick key={d} ready={ready} delay={i*.07}>{d}</CaseTick>)}</ul>
    <ul className="chips case-chips">{p.stack.map((t,i)=>
     <Reveal key={t} ready={ready} as="li" y={14} delay={.1+i*.06}
      whileHover={reduced()?undefined:{y:-3}}
      whileTap={reduced()?undefined:{scale:.96}}>{t}</Reveal>)}</ul>
   </section>
   {total>0&&<section className="case-gallery">
    <Reveal ready={ready} className="case-gallery-head" y={30}>
     <div>
      <WordsReveal as="p" className="case-kicker" data-parallax="6"
       text="04 · Screens" ready={ready}/>
      <h2 data-parallax="8"><LetterReveal parts={[['See it working']]} ready={ready} delay={.06} hover/></h2>
     </div>
     <p className="case-screen-count">
      <AnimatePresence mode="wait" initial={false}>
       <motion.span key={shot} className="case-count-num"
        initial={reduced()?false:{opacity:0,y:8*dir}}
        animate={{opacity:1,y:0}} exit={reduced()?{opacity:0}:{opacity:0,y:-8*dir}}
        transition={{duration:.3,ease:EASE}}>Screen {pad(shot+1)} / {pad(total)}</motion.span>
      </AnimatePresence>
      <span data-parallax="4">Click a screen to zoom</span></p>
    </Reveal>
    <Reveal ready={ready} className="case-viewer" y={44}>
     <AnimatePresence mode="wait">
      <motion.button key={shot} type="button" className="case-screen"
       onClick={()=>setZoom(true)}
       aria-label={'Zoom '+p.name+' screen '+(shot+1)}
       initial={reduced()||!ready?false:{opacity:0,x:28*dir}}
       animate={{opacity:1,x:0}}
       exit={reduced()?{opacity:0}:{opacity:0,x:-28*dir}}
       transition={{duration:.42,ease:EASE}}>
       <img src={p.shots[shot]} alt={p.name+' screen '+(shot+1)} decoding="async"/>
       <span className="case-zoom">Zoom +</span>
      </motion.button>
     </AnimatePresence>
     <div className="case-viewer-bar">
      <button type="button" onClick={()=>step(-1)} aria-label="Previous screen">← Prev</button>
      <span className="case-viewer-caption" data-parallax="4">{p.name} screen {shot+1} of {total}</span>
      <button type="button" onClick={()=>step(1)} aria-label="Next screen">Next →</button>
     </div>
    </Reveal>
    <div className="case-thumbs" role="group" aria-label="Choose a screen">
     {p.shots.map((g,i)=><Reveal key={g} ready={ready} as="button" type="button"
       y={22} delay={.12+i*.08}
       whileHover={reduced()?undefined:{y:-3}}
       whileTap={reduced()?undefined:{scale:.97}}
       className={i===shot?'on':''} aria-pressed={i===shot}
       aria-label={'Show screen '+(i+1)} onClick={()=>goShot(i)}>
      <img src={g} alt="" loading="lazy" decoding="async"/>
      <span className="case-thumb-num">{pad(i+1)}</span>
     </Reveal>)}
    </div>
   </section>}
   <Reveal ready={ready} y={36} clip className="case-next-wrap">
   <a className="case-next" href={'#work/'+next.slug}>
    <span>Next project · P.{pad((index+1)%projects.length+1)}</span>
    <strong><Roll text={next.name}/> <span className="case-next-arrow"><Arrow/></span></strong>
    <small>{next.cat} · {next.desc}</small>
    <img src={next.cover} alt="" loading="lazy" decoding="async"/>
   </a>
   </Reveal>
   <Reveal ready={ready} className="case-cta" y={36}>
    <h2><LetterReveal parts={[['Want something like this?']]} ready={ready} hover/></h2>
    <WordsReveal as="p" ready={ready} delay={.15}
     text="Tell us about your product. We will reply with clear next steps."/>
    <FillButton href="#contact" variant="accent">Start a project <Arrow/></FillButton>
   </Reveal>
  </div>
  <AnimatePresence>{zoom&&<motion.div className="lightbox" role="dialog"
    aria-modal="true" aria-label={p.name+' screen '+(shot+1)}
    initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
    transition={{duration:.3}} onClick={()=>setZoom(false)}>
   <motion.figure initial={reduced()?false:{scale:.96,y:16}}
     animate={{scale:1,y:0}} exit={reduced()?{opacity:0}:{scale:.97,y:10}}
     transition={{duration:.4,ease:EASE}} onClick={e=>e.stopPropagation()}>
    <span className="lightbox-media">
     <AnimatePresence mode="wait" initial={false}>
      <motion.img key={shot} src={p.shots[shot]} alt={p.name+' screen '+(shot+1)}
       initial={reduced()?false:{opacity:0,x:36*dir}}
       animate={{opacity:1,x:0}}
       exit={reduced()?{opacity:0}:{opacity:0,x:-36*dir}}
       transition={{duration:.38,ease:EASE}}/>
     </AnimatePresence>
    </span>
    <figcaption>
     <span>{p.name} · Screen {shot+1} of {total}</span>
     <span className="lightbox-actions">
      <button type="button" onClick={()=>step(-1)} aria-label="Previous screen">←</button>
      <button type="button" onClick={()=>step(1)} aria-label="Next screen">→</button>
      <button type="button" onClick={()=>setZoom(false)} aria-label="Close zoom">Close ×</button>
     </span>
    </figcaption>
   </motion.figure>
  </motion.div>}</AnimatePresence>
 </main>
}

/* Meet the founders: two clean editorial rows. Photo keeps
   its natural portrait ratio, copy stays simple, and the
   same people who sell the work are the people who build it. */
function Founder({m,i,ready}){
 const [ref,show]=useShow(ready)
 return <motion.article ref={ref} className={'founder'+(i%2?' founder-alt':'')}
  initial={reduced()?false:{opacity:0,y:36}}
  animate={show?{opacity:1,y:0}:{opacity:0,y:36}}
  transition={{duration:.85,delay:i*.08,ease:EASE}}>
  <figure className="founder-photo">
   <img src={m.photo} alt={m.name+', '+m.role+' at SparkPair'}
    loading="lazy" decoding="async"/>
   <figcaption>{pad(i+1)} / {pad(team.length)}</figcaption>
  </figure>
  <div className="founder-copy">
   <div className="founder-meta">
    <span>Founder {pad(i+1)}</span>
    <WordsReveal as="p" text={m.role} ready={ready} delay={.1}/>
   </div>
   <h3><LetterReveal parts={[[m.name]]} ready={ready} delay={.05} hover/></h3>
   <WordsReveal as="p" className="founder-bio" text={m.bio}
    ready={ready} delay={.14}/>
   <div className="founder-details">
    <div>
     <span>Best at</span>
     <ul className="chips">{m.expertise.map(e=><li key={e}>{e}</li>)}</ul>
    </div>
    <div>
     <span>Proof</span>
     <ul className="ticks">{m.achievements.map(a=><li key={a}>{a}</li>)}</ul>
    </div>
   </div>
  </div>
 </motion.article>
}
function Studio({ready}){
 return <section className="chapter founders" id="studio" data-page-bg="#FAF9F6">
  <div className="wrap">
   <div className="founders-intro">
    <SectionHead no="04" note="Meet the founders" ready={ready}
     title={[['Meet the'],['founders.',true]]}/>
    <WordsReveal as="p" className="founders-lede" ready={ready} delay={.16}
     text="No sales team. No handoffs. You talk to the two founders, and the same two people plan, design and build your product."/>
   </div>
   <div className="founders-list">
    {team.map((m,i)=><Founder key={m.name} m={m} i={i} ready={ready}/>)}
   </div>
   <Reveal ready={ready} y={24} className="founders-close">
    <WordsReveal as="p" ready={ready}
     text="Want to meet us before you decide? Send a short message and a founder will reply."/>
    <FillButton href="#contact" variant="accent">Start a project <Arrow/></FillButton>
   </Reveal>
  </div>
 </section>
}

const faqs=[
 ['What does SparkPair build?','We build websites, web apps, mobile apps, online stores, business systems and AI automation. We also design clear screens that are easy to use.'],
 ['Can you make a complex system easy to use?','Yes. That is our main work. We handle the hard parts behind the screen, such as data, user roles, reports and tool connections. Your team gets clear steps and simple screens.'],
 ['Do you work with clients in other countries?','Yes. We work with clients around the world. We use clear online meetings, weekly updates and simple words, so you always know what is happening.'],
 ['Can you improve our current product?','Yes. We can review your current website or software, fix slow or confusing parts, add new features and connect it with other tools.'],
 ['Do you help after launch?','Yes. We provide support, speed and SEO help, analytics and new features after launch, so your product keeps getting better.'],
]
function Faq({ready}){
 const [open,setOpen]=useState(0)
 return <section className="chapter faq" id="faq" data-page-bg="#E8ECEE">
  <div className="wrap faq-layout">
   <div className="faq-intro">
    <SectionHead no="05" note="Common questions" ready={ready}
     title={[['Questions,'],['answered.',true]]}/>
    <WordsReveal as="p" className="faq-lede" ready={ready} delay={.16}
     text="Short answers, in simple words. If your question is not here, send us a message and a founder will reply."/>
   </div>
   <div className="faq-list">
    {faqs.map(([q,a],i)=>{
     const on=open===i
     return <div key={q} className={'faq-item'+(on?' on':'')}
       onClick={()=>setOpen(on?-1:i)}>
      <button className="faq-head" aria-expanded={on}>
       <span className="faq-n">{pad(i+1)}</span>
       <h3>{q}</h3>
       <span className="faq-plus" aria-hidden="true">+</span>
      </button>
      <AnimatePresence initial={false}>
       {on&&<motion.div className="faq-body"
         initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}}
         exit={{height:0,opacity:0}}
         transition={{duration:reduced()?0:.45,ease:EASE}}>
        <WordsReveal as="p" text={a} ready={ready}/>
       </motion.div>}
      </AnimatePresence>
     </div>
    })}
   </div>
  </div>
 </section>
}

function Contact({ready}){
 const [need,setNeed]=useState('Websites')
 const [name,setName]=useState('')
 const [msg,setMsg]=useState('')
 const href='mailto:hello@sparkpair.dev?subject='+encodeURIComponent('New project: '+need)+
  '&body='+encodeURIComponent('Hello SparkPair,\n\nI need: '+need+'\n'+
   (name?'Name / business: '+name+'\n':'')+(msg?'\n'+msg+'\n':'')+'\nSent from sparkpair.dev')
 return <section className="chapter contact" id="contact" data-page-bg="#FAF9F6">
  <div className="wrap">
   <div className="contact-panel">
    <div className="contact-copy">
     <p className="sec-tag"><span>06</span>
      <WordsReveal as="em" text="Start your project" ready={ready} delay={.08}/></p>
     <h2 className="contact-title">
      <LetterReveal parts={[['Tell us what'],['to build.',true]]}
       ready={ready} delay={.05} hover/>
     </h2>
     <WordsReveal as="p" className="contact-lede" ready={ready} delay={.16}
      text="Pick what you need, write two lines about it, and send. We reply with clear next steps, not a long sales pitch."/>
     <div className="contact-meta">
      <a href="mailto:hello@sparkpair.dev"><span>Email</span>hello@sparkpair.dev</a>
      <a href="tel:+923165825495"><span>Phone</span>+92 316 5825495</a>
      <p><span>Where</span>Working worldwide</p>
      <p><span>Time</span><Clock/></p>
     </div>
    </div>
    <div className="starter">
     <p className="starter-label">I need</p>
     <div className="need-chips">
      {services.map(s=><button key={s.n} aria-pressed={need===s.t}
        className={need===s.t?'on':''} onClick={()=>setNeed(s.t)}>
        {need===s.t&&<motion.span className="chip-pill" layoutId="need-pill"
         transition={reduced()?{duration:0}:{type:'spring',stiffness:420,damping:34,mass:.7}}/>}
        <span className="chip-label">{s.t}</span>
       </button>)}
     </div>
     <label className="starter-field">
      <span>Your name / business</span>
      <input value={name} onChange={e=>setName(e.target.value)}
       placeholder="Your name / business" aria-label="Your name or business"/>
     </label>
     <label className="starter-field">
      <span>About your project</span>
      <textarea value={msg} onChange={e=>setMsg(e.target.value)} rows="4"
       placeholder="What do you want to build?"
       aria-label="About your project"/>
     </label>
     <FillButton href={href} variant="accent">Send to hello@sparkpair.dev <Arrow/></FillButton>
     <p className="starter-note">This opens your email app. Nothing is sent until you press send there.</p>
    </div>
   </div>
  </div>
 </section>
}

/* One light Three.js moment only: tiny sparks rising behind the
   footer wordmark. Lazy loaded when the footer is near, paused
   offscreen, skipped for reduced motion, capped DPR/particles. */
function FooterSparks(){
 const hostRef=useRef(null)
 useEffect(()=>{
  if(reduced())return
  const host=hostRef.current
  if(!host)return
  let disposed=false,started=false,cleanup=()=>{}
  const start=async()=>{
   if(started||disposed)return
   started=true
   const {Scene,PerspectiveCamera,WebGLRenderer,Color,BufferGeometry,BufferAttribute,PointsMaterial,Points}=await import('three')
   if(disposed)return
   const mobile=window.innerWidth<720
   const count=mobile?110:260
   const scene=new Scene()
   const camera=new PerspectiveCamera(45,1,.1,100)
   camera.position.z=18
   const renderer=new WebGLRenderer({alpha:true,antialias:false,powerPreference:'low-power'})
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,mobile?1.25:1.6))
   renderer.domElement.className='footer-sparks-canvas'
   renderer.domElement.setAttribute('aria-hidden','true')
   host.appendChild(renderer.domElement)
   const positions=new Float32Array(count*3)
   const colors=new Float32Array(count*3)
   const speeds=new Float32Array(count)
   const orange=new Color('#e8481f')
   const paper=new Color('#faf9f6')
   for(let i=0;i<count;i++){
    positions[i*3]=(Math.random()-.5)*30
    positions[i*3+1]=(Math.random()-.5)*10
    positions[i*3+2]=(Math.random()-.5)*5
    const c=Math.random()<.72?orange:paper
    colors[i*3]=c.r;colors[i*3+1]=c.g;colors[i*3+2]=c.b
    speeds[i]=.12+Math.random()*.35
   }
   const geometry=new BufferGeometry()
   geometry.setAttribute('position',new BufferAttribute(positions,3))
   geometry.setAttribute('color',new BufferAttribute(colors,3))
   const material=new PointsMaterial({size:mobile?.075:.09,vertexColors:true,transparent:true,opacity:.58,depthWrite:false})
   const points=new Points(geometry,material)
   scene.add(points)
   let raf=0,visible=true,last=performance.now(),mx=0,my=0,tx=0,ty=0
   const resize=()=>{
    const w=host.clientWidth||1,h=host.clientHeight||1
    renderer.setSize(w,h,false)
    camera.aspect=w/h;camera.updateProjectionMatrix()
   }
   const frame=now=>{
    if(disposed)return
    const dt=Math.min(.05,(now-last)/1000);last=now
    if(visible){
     const pos=geometry.attributes.position.array
     for(let i=0;i<count;i++){
      pos[i*3+1]+=speeds[i]*dt
      pos[i*3]+=Math.sin(now*.00035+i)*.0016
      if(pos[i*3+1]>5.4){pos[i*3+1]=-5.4;pos[i*3]=(Math.random()-.5)*30}
     }
     geometry.attributes.position.needsUpdate=true
     mx+=(tx-mx)*.035;my+=(ty-my)*.035
     points.rotation.y=mx*.08;points.rotation.x=my*.05
     renderer.render(scene,camera)
    }
    raf=requestAnimationFrame(frame)
   }
   const onPointer=e=>{
    tx=(e.clientX/window.innerWidth-.5)*2
    ty=(e.clientY/window.innerHeight-.5)*2
   }
   const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting},{threshold:.02})
   io.observe(host)
   const ro=new ResizeObserver(resize);ro.observe(host);resize()
   window.addEventListener('pointermove',onPointer,{passive:true})
   raf=requestAnimationFrame(frame)
   cleanup=()=>{
    cancelAnimationFrame(raf);io.disconnect();ro.disconnect()
    window.removeEventListener('pointermove',onPointer)
    geometry.dispose();material.dispose();renderer.dispose()
    renderer.domElement.remove()
   }
  }
  const io=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){io.disconnect();start()}
  },{rootMargin:'500px 0px'})
  io.observe(host)
  return ()=>{disposed=true;io.disconnect();cleanup()}
 },[])
 return <div className="footer-sparks" ref={hostRef} aria-hidden="true"/>
}

function Footer(){
 return <footer className="footer footer-reel" data-page-bg="#111110">
  <FooterSparks/>
  <div className="wrap">
   <div className="footer-top">
    <div className="footer-col footer-contact">
     <span>Email</span>
     <a className="footer-email" href="mailto:hello@sparkpair.dev">hello@sparkpair.dev</a>
     <a href="tel:+923165825495">+92 316 5825495</a>
    </div>
    <nav className="footer-col" aria-label="Footer">
     <span>Navigation</span>
     <a href="#approach">How we work</a>
     <a href="#services">Services</a>
     <a href="#work">Work</a>
     <a href="#studio">Founders</a>
     <a href="#faq">Questions</a>
    </nav>
    <div className="footer-col">
     <span>Address</span>
     <p>Karachi, Pakistan</p>
     <p>Working worldwide</p>
     <Clock/>
    </div>
    <div className="footer-col">
     <span>Socials</span>
     <span className="footer-social">LinkedIn</span>
     <span className="footer-social">Instagram</span>
     <span className="footer-social">X</span>
    </div>
   </div>
   <div className="footer-meta">
    <span>© {new Date().getFullYear()} SparkPair</span>
    <span>Websites, apps and business systems.</span>
    <a href="#top">Back to top <Arrow/></a>
   </div>
  </div>
  <div className="footer-wordmark" aria-hidden="true">SPARK<span>PAIR</span></div>
 </footer>
}

const routeFromHash=()=>{
 const m=location.hash.match(/^#work\/([a-z0-9-]+)$/)
 const index=m?projects.findIndex(p=>p.slug===m[1]):-1
 return index>=0?{slug:m[1],index}:null
}
export default function App(){
 const [loaded,setLoaded]=useState(false)
 const [route,setRoute]=useState(routeFromHash)
 const [pageTurn,setPageTurn]=useState(0)
 const routeRef=useRef(route)
 useEffect(()=>{
  const onHash=()=>{
   const next=routeFromHash()
   const prev=routeRef.current
   const changed=(prev?.slug||null)!==(next?.slug||null)
   routeRef.current=next
   setRoute(next)
   if(changed){
    lockPageScroll()
    setLoaded(false)
    setPageTurn(n=>n+1)
   }
  }
  addEventListener('hashchange',onHash)
  return ()=>removeEventListener('hashchange',onHash)
 },[])
 useEffect(()=>{
  document.title=route
   ?projects[route.index].name+' Case Study | SparkPair'
   :'SparkPair | Digital Agency for Websites, Apps and Software'
  if(!loaded)return
  if(startsAtTop()){
   forceTop()
   requestAnimationFrame(forceTop)
  }else if(location.hash){
   const el=document.querySelector(location.hash)
   if(el)requestAnimationFrame(()=>{
    if(window.__sparkLenis)window.__sparkLenis.scrollTo(el,{offset:-64,duration:.8})
    else el.scrollIntoView()
   })
  }
 },[route,loaded])
 const root=useRef(null)
 useEffect(()=>{
  if(reduced())return
  forceTop()
  const lenis=new Lenis({lerp:.09,smoothWheel:true})
  window.__sparkLenis=lenis
  lenis.stop()
  lenis.scrollTo(0,{immediate:true,force:true})
  forceTop()
  lenis.on('scroll',ScrollTrigger.update)
  const raf=t=>lenis.raf(t*1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  const anchor=e=>{
   const a=e.target.closest('a[href^="#"]')
   if(!a)return
   const href=a.getAttribute('href')
   if(href.startsWith('#work/'))return
   const el=document.querySelector(href)
   if(!el)return
   e.preventDefault()
   if(location.hash.startsWith('#work/'))location.hash=href
   lenis.scrollTo(el,{offset:-64,duration:1.35})
  }
  document.addEventListener('click',anchor)
  return ()=>{
   document.removeEventListener('click',anchor)
   gsap.ticker.remove(raf)
   delete window.__sparkLenis
   lenis.destroy()
  }
 },[])
 useLayoutEffect(()=>{
  if(!loaded)lockPageScroll()
  else unlockPageScroll()
 },[loaded,route])
 /* Section colour becomes the whole page colour. As a section
    crosses the middle of the screen, the page background mixes
    from the last section colour to this one, and mixes back on
    the way out. One ScrollTrigger, plain rgb mixing, sections
    themselves stay transparent. Reduced motion switches at the
    middle with no mixing. The navbar follows the same colour
    and flips to light text on dark sections. */
 useEffect(()=>{
  const els=[...document.querySelectorAll('[data-page-bg]')]
  if(!els.length)return
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))
  const stops=els.map(el=>({el,rgb:hex(el.dataset.pageBg),top:0}))
  const rootEl=document.documentElement
  let raf=0,lastKey=''
  const measure=()=>{stops.forEach(st=>{
   st.top=st.el.getBoundingClientRect().top+scrollY})}
  const apply=()=>{
   raf=0
   /* Short mixing zone, cached section tops and one rAF per
      scroll burst: the colour answers the scroll at once
      instead of trailing behind it in a long slow blend. */
   const mid=scrollY+innerHeight*.55
   const zone=reduced()?0:innerHeight*.085
   let rgb=stops[0].rgb
   for(let i=1;i<stops.length;i++){
    const top=stops[i].top
    if(mid<top-zone)break
    if(mid>=top+zone){rgb=stops[i].rgb;continue}
    const t=zone?(mid-(top-zone))/(zone*2):1
    const a=stops[i-1].rgb,b=stops[i].rgb
    rgb=a.map((v,j)=>Math.round(v+(b[j]-v)*t))
    break
   }
   const key=rgb.join(',')
   if(key===lastKey)return
   lastKey=key
   rootEl.style.setProperty('--page-bg',`rgb(${key})`)
   const lum=(rgb[0]*.299+rgb[1]*.587+rgb[2]*.114)/255
   rootEl.classList.toggle('bg-dark',lum<.42)
  }
  const queue=()=>{if(!raf)raf=requestAnimationFrame(apply)}
  const remeasure=()=>{measure();queue()}
  measure();apply()
  addEventListener('scroll',queue,{passive:true})
  addEventListener('resize',remeasure)
  const ro='ResizeObserver' in window
   ?new ResizeObserver(remeasure):null
  if(ro)els.forEach(el=>ro.observe(el))
  const refresh=setTimeout(remeasure,700)
  return ()=>{
   removeEventListener('scroll',queue)
   removeEventListener('resize',remeasure)
   ro?.disconnect();cancelAnimationFrame(raf);clearTimeout(refresh)
   rootEl.style.removeProperty('--page-bg')
   rootEl.classList.remove('bg-dark')
  }
 },[route])
 useEffect(()=>{
  if(!loaded||reduced()||!root.current)return
  let mm,ctx
  const setupTimer=setTimeout(()=>{
  const preSetupScroll=scrollY
  mm=gsap.matchMedia()
  ctx=gsap.context(()=>{
   /* tags rise, heads mask up, each section then enters its
      own way below, so scrolling keeps changing the motion */
   gsap.utils.toArray('[data-reveal]').forEach(el=>{
    gsap.from(el,{y:30,opacity:0,duration:.9,ease:'power3.out',immediateRender:false,
     scrollTrigger:{trigger:el,start:'top 88%',once:true}})
   })
   gsap.utils.toArray('[data-mask] > span').forEach(el=>{
    gsap.from(el,{yPercent:112,rotate:1.2,duration:.9,ease:'power3.out',
     immediateRender:false,
     scrollTrigger:{trigger:el,start:'top 92%',once:true}})
   })
   /* subtle text parallax on scroll, headings and ledes drift
      a few px against the page, halved on small screens */
   const pAmt=innerWidth<768?.5:1
   gsap.utils.toArray('[data-parallax]').forEach(el=>{
    const amt=Math.min(12,Number(el.dataset.parallax||16))*pAmt
    gsap.fromTo(el,{y:amt},{y:-amt,ease:'none',
     scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})
   })
   gsap.utils.toArray('.sec-head').forEach(el=>{
    gsap.fromTo(el,{y:12*pAmt},{y:-12*pAmt,ease:'none',
     scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})
   })
   /* manifesto: words light up as you read down the page */
   gsap.to('.m-word',{opacity:1,stagger:.06,ease:'none',
    scrollTrigger:{trigger:'.manifesto-text',start:'top 82%',end:'bottom 45%',scrub:true}})
   /* approach rows reveal in React, gated on ready + in view */
   /* services rows stagger in from the left, work rows slide
      in from the right, opposite directions on purpose */
   gsap.utils.toArray('.acc-row').forEach((el,i)=>{
    gsap.from(el,{x:-38*pAmt,opacity:0,duration:.8,ease:'power3.out',
     delay:(i%4)*.05,immediateRender:false,clearProps:'transform,opacity',
     scrollTrigger:{trigger:el,start:'top 92%',once:true}})
   })
   /* founders reveal in React, gated on ready + in view */
   /* FAQ stays quiet: plain fade, one question at a time */
   gsap.utils.toArray('.faq-item').forEach((el,i)=>{
    gsap.from(el,{opacity:0,duration:.7,ease:'power2.out',delay:(i%3)*.07,
     immediateRender:false,clearProps:'opacity',
     scrollTrigger:{trigger:el,start:'top 94%',once:true}})
   })
   /* contact rises as one block, form first, details after */
   gsap.from('.contact .starter,.contact .contact-copy',
    {y:48,opacity:0,duration:.95,ease:'power3.out',stagger:.14,
     immediateRender:false,clearProps:'transform,opacity',
     scrollTrigger:{trigger:'.contact-panel',start:'top 88%',once:true}})
  },root)
  ScrollTrigger.refresh()
  if(startsAtTop()&&preSetupScroll<=2&&scrollY!==0)forceTop()
  },560)
  return ()=>{clearTimeout(setupTimer);ctx?.revert();mm?.revert()}
 },[loaded,route])
 const logo=`${import.meta.env.BASE_URL}images/spark-pair6.png`
 const pageAssets=route
  ?[logo,projects[route.index].cover,...projects[route.index].shots,
    projects[(route.index+1)%projects.length].cover]
  :[logo,...projects.map(p=>p.cover),...team.map(m=>m.photo)]
 return <div ref={root} className="app">
  <Loader key={pageTurn} assets={pageAssets}
   minTime={pageTurn===0?1150:650}
   onDone={()=>setLoaded(true)}/>
  <TopBar ready={loaded}/>
  {route
   ?<CaseStudy key={route.slug} p={projects[route.index]} index={route.index} ready={loaded}/>
   :<main>
    <Hero ready={loaded}/>
    <Manifesto ready={loaded}/>
    <Marquee ready={loaded}/>
    <Approach ready={loaded}/>
    <Services ready={loaded}/>
    <Work ready={loaded}/>
    <Studio ready={loaded}/>
    <Faq ready={loaded}/>
    <Contact ready={loaded}/>
   </main>}
  <Footer/>
 </div>
}
