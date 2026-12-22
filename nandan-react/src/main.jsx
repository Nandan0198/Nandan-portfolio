import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowUp, ArrowDownToLine, Menu, X, CodeXml, Check, Copy, MapPin } from 'lucide-react'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { projects, background, roles, profiles, email, resume } from './data'
import { ProjectArt, Star, Scribble, Waves } from './art'
import './style.css'

function External({ href, children, ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

function Logo() {
  return <a className="logo" href="#home" aria-label="Nandan Kumar, home">NK<span>.</span></a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const menu = useRef()
  return <header onKeyDown={e => {
    if (e.key === 'Escape') { setOpen(false); menu.current.focus() }
  }} onBlur={e => {if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}>
    <Logo/>
    <button className="menu" ref={menu} aria-controls="nav" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav id="nav" className={open ? 'open' : ''}>
      {['About','Projects','Experience','Contact'].map(label =>
        <a key={label} onClick={() => setOpen(false)} href={'#' + label.toLowerCase()}>{label}</a>)}
    </nav>
    <a className="talk" href={'mailto:' + email}>Let’s talk <ArrowUpRight size={18} strokeWidth={2.4}/></a>
  </header>
}

function Socials() {
  return <div className="socials">
    {Object.entries(profiles).map(([name,url],i) => {
      const icon = [faGithub,faLinkedin][i]?.icon
      return <External key={url} href={url} aria-label={name} title={name}>
        {icon ? <svg width="23" height="23" viewBox={`0 0 ${icon[0]} ${icon[1]}`} aria-hidden="true"><path fill="currentColor" d={icon[4]}/></svg> : <CodeXml size={26} strokeWidth={2.5}/>}
      </External>
    })}
  </div>
}

// Only the bottom of the type bends, leaving the name easy to read.
const flowMap = 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="400">
  <linearGradient id="warp" x1="0" y1="0" x2="0" y2="1">
    ${Array.from({length:61},(_,i)=>{
      const r = Math.round(128 + (Math.cos(i*Math.PI/20)-Math.cos(i*Math.PI/40))*58)
      return `<stop offset="${.56 + .005*i}" stop-color="rgb(${r},128,0)"/>`
    }).join('')}
  </linearGradient><rect width="100%" height="100%" fill="url(#warp)"/></svg>`)
const editions = ['Still', 'Focus', 'Flow']
function Hero() {
  const [slide, setSlide] = useState(0)
  const step = delta => setSlide(i => (i + delta + editions.length) % editions.length)
  const start = useRef()
  return <div className={'cover theme' + slide} id="home">
    <Header/>
    <section className="hero" aria-label="Introduction" onTouchStart={e => start.current=e.touches[0]} onTouchEnd={e => {
      if (!start.current) return
      const dx=e.changedTouches[0].clientX-start.current.clientX
      const dy=e.changedTouches[0].clientY-start.current.clientY
      if (Math.abs(dx)>60 && Math.abs(dx)>2*Math.abs(dy)) step(dx<0 ? 1 : -1)
    }}>
      <h1 aria-label="Nandan Kumar">
        <svg viewBox="0 0 1400 300" aria-hidden="true" preserveAspectRatio="none">
          {slide===2 && <defs>
            <filter id="liquid" filterUnits="userSpaceOnUse" x="-100" y="-50" width="1600" height="400" colorInterpolationFilters="sRGB">
              <feImage href={flowMap} result="map" x="-100" y="-50" width="1600" height="400" preserveAspectRatio="none" />
              <feDisplacementMap in="SourceGraphic" in2="map" scale="64" xChannelSelector="R" yChannelSelector="G"/>
            </filter>
          </defs>}
          <text filter={slide===2?'url(#liquid)':undefined} x="-9" y="273" textLength="1410" lengthAdjust="spacingAndGlyphs">NANDAN KUMAR</text>
        </svg>
      </h1>
      <div className="print" key={slide}>
        {slide===2 && <Waves/>}
        <div className="portrait">
          <img src={slide===0?'/nandan.webp':'/studio.webp'} alt={slide===0?'Monochrome portrait of Nandan Kumar':'Nandan working at his laptop'} fetchPriority="high"/>
          {slide===0 && <Scribble/>}
        </div>
        {slide===0 && <div className="autograph" aria-hidden="true">
          <span>Hello, World!</span>
          <svg viewBox="0 0 182 73" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.7">
            <path d="M171 4C163 61 74 80 75 49C76 25 119 42 82 56Q49 70 6 34M7 55L5 32L29 34"/>
          </svg>
        </div>}
      </div>
      <div className="intro">
        <Star/>
        <h2>Backend <br/>Developer<span>.</span></h2>
        <p>I build APIs and backend services with Java, Spring Boot and SQL.</p>
        <div className="links">
          <a className="button" href={resume} download>Résumé <ArrowDownToLine size={17}/></a>
          <Socials/>
        </div>
      </div>
      <div className="switcher" role="group" aria-label="Change poster design">
        <span className="counter" aria-live="polite"><span className="sr">{editions[slide]} poster </span>0{slide+1} <i>/</i> 03</span>
        <button aria-label="Previous poster" onClick={()=>step(-1)}><ArrowLeft/></button>
        <button aria-label="Next poster" onClick={()=>step(1)}><ArrowRight/></button>
      </div>
    </section>
  </div>
}

function SkillsBand() {
  const stack = ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Kafka', 'Docker', 'PostgreSQL', 'Git']
  return <div className="band" aria-hidden="true">
    {[0,1,2].map(n=><div key={n}>{stack.map(skill=><span key={skill}><Star/>{skill}</span>)}</div>)}
  </div>
}

function Label({number,children}) {
  return <div className="label"><span><Star/>{children}</span><span>[ {number} / 04 ]</span></div>
}

function About(){
  const [tab, setTab] = useState('Skills')
  return <section id="about" className="section">
    <Label number="01">About me</Label>
    <div className="about-grid">
      <div className="poster" aria-hidden="true">
        <div>Portrait studies <span>02 / 03</span></div>
        <svg viewBox="0 0 500 238" className="focus"><text x="-3" y="221" textLength="506" lengthAdjust="spacingAndGlyphs">FOCUS</text></svg>
        <span className="target">✦</span>
        <img src="/studio.webp" alt="" loading="lazy"/>
      </div>
      <div>
        <h2 className="big">About me<span>.</span></h2>
        <div className="location"><MapPin size={16}/> Gurugram, India</div>
        <p>I’m Nandan Kumar, an IT student at Chandigarh University and a Java developer intern at Axlero Solutions. I like figuring out what happens after someone clicks “submit,” from checking permissions to processing orders in the background.</p>
        <p>I’ve also solved <strong>220+ LeetCode problems</strong> to practice data structures and algorithms. <External href={profiles.Codolio} className="inline">View Codolio <ArrowUpRight size={17}/></External></p>
        <div className="tabs">{Object.keys(background).map(t=><button key={t} aria-pressed={t===tab} onClick={()=>setTab(t)}>{t}</button>)}</div>
        <dl aria-live="polite">{background[tab].map(([term,definition])=><div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}</dl>
      </div>
    </div>
  </section>
}

function Project({item, index}) {
  const modal = useRef()
  const url = profiles.GitHub + '/' + item.repo
  return <article>
    <button className="project" onClick={()=>modal.current.showModal()} aria-label={'View ' + item.title + ' details'}>
      <ProjectArt index={index}/>
      <span className="project-title">{item.title}<ArrowUpRight/></span>
    </button>
    <p>{item.summary}</p>
    <div className="project-links">
      <button className="inline" onClick={()=>modal.current.showModal()}>Project details <ArrowRight size={17}/></button>
      <External className="inline" href={url}>GitHub <ArrowUpRight size={17}/></External>
    </div>
    <dialog ref={modal} aria-labelledby={'project'+index} onClick={e=>{if(e.target===modal.current) modal.current.close()}}>
      <div className="detail">
        <div className="dialog-top"><span>{item.dates}</span><button aria-label="Close" onClick={()=>modal.current.close()}><X/></button></div>
        <h3 id={'project'+index}>{item.title}</h3>
        <div className="tools">{item.tools.join(' / ')}</div>
        {item.details.map(([head,body])=><div key={head}><h4>{head}</h4><p>{body}</p></div>)}
        <External className="button" href={url}>View repository <ArrowUpRight size={18}/></External>
      </div>
    </dialog>
  </article>
}

function Work() {
  return <section id="projects" className="section dark">
    <Label number="02">Projects</Label>
    <h2 className="big">Selected work<span>.</span></h2>
    <div className="projects">{projects.map((item,i)=><Project key={item.repo} item={item} index={i}/>)}</div>
  </section>
}

function Experience(){
  return <section id="experience" className="section">
    <Label number="03">Experience</Label>
    <h2 className="big">Experience<span>.</span></h2>
    {roles.map(([date,org,title,body])=><div className="role" key={org}>
      <time>{date}</time><div><h3>{org}</h3><strong>{title}</strong></div><p>{body}</p>
    </div>)}
    <a className="button" href={resume} target="_blank" rel="noopener noreferrer">View résumé <ArrowUpRight size={18}/></a>
  </section>
}

function Contact(){
  const [status,setStatus]=useState('')
  useEffect(()=>{
    if(!status) return
    const id=setTimeout(()=>setStatus(''),2400)
    return ()=>clearTimeout(id)
  },[status])
  async function copy() {
    try { await navigator.clipboard.writeText(email); setStatus('Copied!') }
    catch { setStatus('Select the address to copy') }
  }
  return <footer id="contact" className="section">
    <Label number="04">Contact</Label>
    <h2 className="big">Let’s talk<span>.</span></h2>
    <div className="address">
      <a href={'mailto:'+email}>{email}</a>
      <button aria-label="Copy email" onClick={copy}>{status==='Copied!'?<Check/>:<Copy/>}</button>
      <small role="status">{status}</small>
    </div>
    <div className="foot">
      <a href="#home">Back to top <ArrowUp size={16}/></a>
      {Object.entries(profiles).map(([name,url])=><External key={name} href={url}>{name} <ArrowUpRight size={16}/></External>)}
    </div>
  </footer>
}

function App(){
  return <><main><Hero/><SkillsBand/><About/><Work/><Experience/></main><Contact/></>
}
createRoot(document.getElementById('root')).render(<App/>)
