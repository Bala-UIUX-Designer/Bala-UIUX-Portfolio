import DesignerCard from "./DesignerCard"
import React,{useEffect,useRef,useState} from "react";
import {createRoot} from "react-dom/client";
import {profile,projects,categories,education} from "./content";
import "./styles.css";
import {siWhatsapp, siLinkedin, siBehance, siDribbble, siMiro, siOpenai, siAdobephotoshop, siAdobeillustrator, siHtml5, siCss3, siJavascript, siReact} from "simple-icons";

function ContactIcons({openForm}) {
  const number = profile.whatsapp.replace(/\D/g, "")
  const channels = [
    ["Mail", profile.email && "mailto:" + profile.email, null],
    ["WhatsApp", number && "https://wa.me/" + number, siWhatsapp],
    ["LinkedIn", profile.linkedin, siLinkedin],
    ["Behance", profile.behance, siBehance],
    ["Dribbble", profile.dribbble, siDribbble]
  ]
  return <div className="contact-icons" role="group" aria-label="Contact and social profiles">
    {channels.map(([name, href, icon]) => {
      const logo = <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
        {icon ? <path fill="currentColor" d={icon.path}/> :
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="3"/>
            <path d="m3 6 9 7 9-7"/>
          </g>}
      </svg>
      if (href) return <a key={name} href={href} aria-label={name} title={name}
        target={icon ? "_blank" : undefined} rel="noopener noreferrer">{logo}</a>
      if (!icon) return <button key={name} type="button" aria-label="Mail - prepare a message" title="Prepare a message" onClick={openForm}>{logo}</button>
      return <span key={name} role="img" aria-label={name + " (unavailable)"} title={name + " (unavailable)"}>{logo}</span>
    })}
  </div>
}

const figmaLogo = "/assets/tools/figma.com.png"
const toolGroups = [
  ["Tools", [
    ["Figma", figmaLogo], ["Photoshop", siAdobephotoshop], ["Illustrator", siAdobeillustrator],
    ["Miro", siMiro], ["Balsamiq", "/assets/tools/balsamiq.com.png"], ["Maze", "/assets/tools/maze.co.png"]
  ]],
  ["AI Tools", [
    ["Figma Make", figmaLogo], ["Figma Agent", figmaLogo],
    ["ChatGPT", {...siOpenai, hex:"FFFFFF"}], ["Claude", "/assets/tools/claude.ai.png"]
  ]],
  ["Beyond the Designs", [
    ["HTML", siHtml5], ["CSS", siCss3], ["JS", siJavascript], ["React (Learning)", siReact]
  ]]
]

const aboutDetails = [
  ["Technical", toolGroups[2][1], "M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"],
  ["AI Tools", toolGroups[1][1], "M12 3v4M5 7h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2V9q0-2 2-2M8 12v1m8-1v1M10 16h4M1 12h2m18 0h2"],
  ["Video Editing", [
    ["CapCut", "/assets/tools/capcut.png"],
    ["DaVinci Resolve", "/assets/tools/davinci.png"]
  ], "M4 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM16 10l6-4v12l-6-4"],
  ["Languages", "English & Tamil", "M2 5h12M8 2v3M4 8c2 4 5 6 9 8M12 5C11 11 7 15 3 17M13 21l4.5-11L22 21M15 17h5"],
  ["Based In", profile.location, "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"]
]

function MoreAbout() {
  return <div className="more-about shell">
    <div className="more-intro">
      <div>
        <div className="more-label">More about me</div>
        <h3>Beyond the <em><span>designs</span>.</em></h3>
      </div>
      <p>I use AI to explore ideas and front-end code to see how my designs work in a browser.</p>
    </div>
    <div className="detail-grid">
      {aboutDetails.map(([label, value, path]) => (
        <div className="detail-card" key={label}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>
          <h4>{label}</h4>
          {Array.isArray(value) ? <ul>{value.map(([name,icon]) => (
            <li key={name}>
              {typeof icon === "string" ? <img src={icon} width="17" height="17" alt=""/> :
                <svg width="17" height="17" viewBox="0 0 24 24" fill={name === "ChatGPT" ? "currentColor" : "#"+icon.hex} aria-hidden="true"><path d={icon.path}/></svg>}
              {name}
            </li>
          ))}</ul> : <p>{value}</p>}
        </div>
      ))}
    </div>
  </div>
}

function ToolRow({title, items}) {
  const [paused, setPaused] = useState(false)
  return (
    <div className="tools">
      <div className="tool-heading">
        <h3>{title}</h3>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={(paused ? "Play " : "Pause ") + title}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2L14 8L4 14Z" : "M3 2h3v12H3zM10 2h3v12h-3z"}/>
          </svg>
        </button>
      </div>
      <div className="tool-window">
        <div className="tool-track" style={{animationPlayState: paused ? "paused" : undefined}}>
          {[0,1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {items.map(([name,icon]) => (
                <li key={name}>
                  {typeof icon === "string" ? <img src={icon} width="38" height="38" alt=""/> :
                  <svg width="26" height="26" viewBox="0 0 24 24" fill={"#" + icon.hex} aria-hidden="true">
                    <path d={icon.path}/>
                  </svg>}
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
const Icon=({name,...props})=>{const paths={sun:"M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10 1.4 1.4m0-12.8L17 7M7 17l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",moon:"M20.7 15.7A9 9 0 0 1 8.3 3.3 9 9 0 1 0 20.7 15.7Z",menu:"M4 7h16M4 12h16M4 17h16",close:"M6 6l12 12M18 6 6 18",download:"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",check:"m5 12 4 4L19 6",copy:"M8 8h12v12H8zM4 16V4h12",globe:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2c6 6 6 14 0 20-6-6-6-14 0-20Z"};return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[name]}/></svg>};
function Preview({project}) {
 const {theme,name}=project;
 if(theme==="poppy") return <div className="art poppy"><div className="poppy-pack"><span>poppy<span className="poppy-dot">.</span></span><small>shoppee</small></div><div className="poppy-card">A little<br/>more joy.<span>poppy shoppee</span></div></div>;
 if(theme==="motion")return <div className="art motion"><div className="motion-orbit"><i/><i/><i/><b>✳</b></div><div className="motion-note"><span>Interaction study</span><strong>Focus in.</strong><div className="progress"><span/></div></div></div>;
 if(theme==="aegis"||theme==="web")return <div className={"art "+theme}><div className="dash"><div className="dash-side"><b>{theme==="aegis"?"aegis.":"expense."}</b>{["Overview","Live data","Reports","Settings"].map((v,i)=><span key={v} className={i===0?"selected":""}>{v}</span>)}</div><div className="dash-main"><small>Workspace / Overview</small><h4>{theme==="aegis"?"Crisis overview":"Monthly overview"}</h4><div className="dash-stats"><div><small>{theme==="aegis"?"Active alerts":"Income"}</small><b>{theme==="aegis"?"04":"₹24k"}</b></div><div><small>{theme==="aegis"?"Monitoring":"Expenses"}</small><b>{theme==="aegis"?"Live":"₹12k"}</b></div></div><div className={"dash-visual "+(theme==="aegis"?"map-art":"bars")}>{theme==="aegis"?<><i/><i/><i/><span>▲</span><b>●</b></>:Array.from({length:8},(_,i)=><i key={i} style={{height: (32+(i*19)%61)+"%"}}/>)}</div></div></div></div>;
 return <div className={"art "+theme}><div className="phone p-back"><div className="phone-top"/><small>Explore</small><div className="phone-map"><i/><i/><i/></div><span className="phone-line"/><span className="phone-line short"/><div className="phone-action">See details</div></div><div className="phone p-front"><div className="phone-top"/><div className="phone-brand">{name.toLowerCase()}<span>.</span></div><small>{theme==="gobus"?"Good morning!":theme==="staymeal"?"Find your stay":"Your space"}</small><b>{theme==="gobus"?"Where to?":theme==="staymeal"?"Feel at home.":"Make time for you."}</b><div className="mini-search">{theme==="gobus"?"Search bus routes":theme==="staymeal"?"Search rooms":"Today's focus"}</div>{[theme==="gobus"?"Nearby buses":theme==="staymeal"?"Room options":"Morning plan",theme==="gobus"?"Save your route":theme==="staymeal"?"Weekly menu":"Focus session"].map((v,i)=><div className="mini-item" key={v}><div>{i===0?"●":"✦"}</div><span>{v}<small>{i===0?"View details":"Explore"}</small></span></div>)}<div className="phone-action">{theme==="gobus"?"Find a bus":theme==="staymeal"?"Explore rooms":"Start focus"}</div></div></div>
}
function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 400)
    update()
    window.addEventListener("scroll", update, {passive: true})
    return () => window.removeEventListener("scroll", update)
  }, [])
  if (!visible) return null
  return <a className="back-to-top" href="#home" aria-label="Back to top" title="Back to top">
    <span>Back to top</span>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20V4m-7 7 7-7 7 7"/>
    </svg>
  </a>
}

function App(){
 const [theme,setTheme]=useState(()=>localStorage.getItem("portfolio-theme")||"dark"),[filter,setFilter]=useState("All"),[active,setActive]=useState(null),[mobileMenu,setMobileMenu]=useState(false),[contact,setContact]=useState(false),[copied,setCopied]=useState(false);
 const [message,setMessage]=useState({name:"",email:"",body:""});
 const modal=useRef(null);
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem("portfolio-theme",theme)},[theme]);
 useEffect(()=>{if(active||contact){modal.current?.showModal();document.body.style.overflow="hidden"}else{modal.current?.close();document.body.style.overflow=""}return()=>{document.body.style.overflow=""}},[active,contact]);
 function close(){setActive(null);setContact(false);setCopied(false)}
 const filtered=filter==="All"?projects:projects.filter(p=>p.category===filter)
 const messageText=()=>`Hi Bala,\n\n${message.body}\n\n${message.name}\n${message.email}`
 async function send(e){e.preventDefault();if(profile.email){location.href="mailto:"+profile.email+"?subject="+encodeURIComponent("Portfolio enquiry")+"&body="+encodeURIComponent(messageText())}else{try{await navigator.clipboard.writeText(messageText());setCopied(true)}catch{setCopied(false)}}}
 return <>
 <header className="nav-wrap"><nav className="nav shell"><a href="#home" className="brand" aria-label="Bala Subramani G home"><span>Bala<span className="brand-surname"> Subramani G</span><small className="brand-role">Designer &amp; Maker</small></span></a><div className={"nav-links "+(mobileMenu?"open":"")}>{[["About","#about"],["Education","#education"],["Experience","#experience"],["Work","#work"],["Contact","#contact"]].map(([t,h])=><a key={h} href={h} onClick={()=>setMobileMenu(false)}>{t}</a>)}</div><div className="nav-actions"><button className="icon-btn" aria-label={theme==="dark"?"Switch to light mode":"Switch to dark mode"} onClick={()=>setTheme(theme==="dark"?"light":"dark")}><Icon name={theme==="dark"?"sun":"moon"}/></button><a className="nav-cta" href="#contact">Let's talk</a><button className="icon-btn menu-btn" aria-label="Toggle navigation" aria-expanded={mobileMenu} onClick={()=>setMobileMenu(!mobileMenu)}><Icon name={mobileMenu?"close":"menu"}/></button></div></nav></header>
 <main id="home">
 <section className="hero shell"><div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> PRODUCT & UI/UX DESIGNER</div><h1>Designing experiences that make a <em>difference.</em></h1><p>I'm Bala Subramani G, a product designer turning complex problems into thoughtful, intuitive digital experiences.</p><div className="hero-actions"><a className="button primary" href="#work">Explore my work</a><a className="button secondary" href={profile.resume} download><Icon name="download"/> Download Resume</a></div><div className="hero-location"><Icon name="globe"/> Based in Tamil Nadu, India</div></div><DesignerCard/></section>
 <div className="discipline-bar"><div className="shell discipline-inner">{["Product Design","UX Research","Visual Design","Motion","Web Development"].map((s,i)=><React.Fragment key={s}>{i>0&&<span className="star">✳</span>}<span>{s}</span></React.Fragment>)}</div></div>
 <section id="about" className="about section"><div className="shell about-grid"><div className="about-left"><img className="about-portrait" src="/assets/bala-portrait.png" alt="Bala Subramani G" width="1448" height="1086" loading="lazy" decoding="async"/><div className="about-label">BALA SUBRAMANI G<span>Designer & maker</span></div><figure className="about-quote">
   <h3>Inspired Quote</h3>
   <blockquote>&ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;</blockquote>
   <figcaption>&ndash; Steve Jobs</figcaption>
 </figure></div><div className="about-copy"><div className="eyebrow">ABOUT ME</div><h2>An <span>engineer</span> by education.<br/>A designer by <span>passion.</span></h2><p>I’m a Computer Science engineering graduate and product designer with a passion for solving real-world problems through design. I enjoy the entire process, from exploring the problem to crafting and prototyping an experience.</p><p>My work spans UI/UX, visual identity, motion and frontend development.</p><ToolRow title="Tools" items={toolGroups[0][1]}/><a className="button secondary" href={profile.resume} download><Icon name="download"/> Download profile</a></div></div>
   <MoreAbout/>
 </section>
 <section id="education" className="education section shell" aria-labelledby="education-title">
   <div className="eyebrow">EDUCATION</div>
   <h2 id="education-title">Where the <span>journey</span> starts<span>.</span></h2>
   <ol className="education-list">
     {education.map(({level,institution,location,years,score,unit,highlight,certificate},index) => (
       <li key={institution}>
         <div className="education-level">
           <span aria-hidden="true">{String(index + 1).padStart(2,"0")}</span>
           {level}{years && <small>{years}</small>}
         </div>
         {(score || highlight) ? <>
           <div className="education-highlight">{score || highlight}{unit && <small>{unit}</small>}</div>
           <h3>{institution}</h3>
         </> : <h3 className="education-highlight">{institution}</h3>}
         <p>{location}</p>
         {certificate && <CertificateDownload url={certificate}/>}
         {certificate === null && <button className="button certificate" disabled>
           <Icon name="download"/> Download Certificate
         </button>}
       </li>
     ))}
   </ol>
 </section>
 <section id="experience" className="experience section shell" aria-labelledby="experience-title">
   <h2 id="experience-title">Work experience<span>.</span></h2>
   <article className="experience-entry">
     <div>
       <h3>Besta Tech Pvt. Ltd.</h3>
       <p>Dindigul, Tamilnadu</p>
     </div>
     <div className="experience-meta"><strong>Full-time · In office</strong><p>January 2026 – Present</p></div>
   </article>
   <article className="experience-entry">
     <div>
       <h3>Zaalima Development Pvt. Ltd.</h3>
       <p>Bengaluru, Karnataka</p>
     </div>
     <div className="experience-meta"><strong>Intern · Remote</strong><p>4 months</p></div>
   </article>
 </section>
 <section id="work" className="work section shell"><div className="section-top"><div><div className="eyebrow">PORTFOLIO</div><h2>Selected work<span>.</span></h2></div><p>Product experiences, visual design and experiments across digital spaces.</p></div><div className="filters" role="group" aria-label="Filter projects">{categories.map(c=><button key={c} type="button" className={filter===c?"active":""} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c}</button>)}</div><div className="project-grid">{filtered.map(p=><article className="project-card" key={p.id}><button className="project-open" onClick={()=>setActive(p)} aria-label={"View "+p.name+" case study"}><Preview project={p}/><div className="project-content"><div className="project-meta">{p.type}<span>Concept preview</span></div><div className="project-title"><h3>{p.name}</h3><span className="project-link">View project</span></div><p>{p.desc}</p></div></button></article>)}</div></section>
 <section id="contact" className="contact-section shell section"><div className="contact-card"><div><div className="eyebrow">HAVE SOMETHING IN MIND?</div><h2>Let's make something<br/>meaningful<span>.</span></h2><p>I'm interested in product design opportunities, creative collaborations and freelance projects.</p><ContactIcons openForm={()=>setContact(true)}/><button className="button primary" onClick={()=>setContact(true)}>Get in touch</button></div><div className="contact-graphic" aria-hidden="true"><div/><div/><div/><span>&#10035;</span></div></div></section></main>
 <footer className="shell footer"><div className="brand"><span>{profile.name}<small className="brand-role">Designer &amp; Maker</small></span></div><small className="footer-credit">&copy; {profile.name} | Build with passion</small></footer>
 <BackToTop/>
 <dialog className="modal" ref={modal} onCancel={close} onClick={e=>{if(e.target===modal.current)close()}}><div className="modal-inner"><button className="icon-btn modal-close" aria-label="Close dialog" onClick={close}><Icon name="close"/></button>{active&&<><div className="eyebrow">{active.type}</div><h2>{active.name}<span>.</span></h2><p className="modal-lead">{active.desc}</p><Preview project={active}/><p className="preview-caption">Illustrative concept preview — replace with original project screens.</p><div className="modal-details"><section><h3>The challenge</h3><p>{active.challenge}</p></section><section><h3>Design approach</h3><p>{active.approach}</p></section><section><h3>Concept highlights</h3><ul>{active.highlights.map(t=><li key={t}>{t}</li>)}</ul></section><section><h3>Tools & focus</h3><p>{active.tools}</p></section></div><button className="button secondary" onClick={close}>Back to projects</button></>}{contact&&<><div className="eyebrow">CONTACT</div><h2>Say hello<span>.</span></h2><p className="modal-lead">{profile.email?"Send me a message using your email app.":"Prepare a message to share with Bala. Direct email is not configured in this draft."}</p><form onSubmit={send}><label>Your name<input required value={message.name} onChange={e=>setMessage({...message,name:e.target.value})}/></label><label>Email<input type="email" required value={message.email} onChange={e=>setMessage({...message,email:e.target.value})}/></label><label>Message<textarea required rows={5} value={message.body} onChange={e=>setMessage({...message,body:e.target.value})}/></label><button type="submit" className="button primary">{profile.email?"Open email app":copied?<><Icon name="check"/> Message copied</>:<><Icon name="copy"/> Copy message</>}</button><p role="status" className="form-note">{copied?"Your message is ready to paste into your preferred contact channel.":""}</p></form></>}</div></dialog>
 </>
}
createRoot(document.getElementById("root")).render(<App/>);


function CertificateDownload({url}) {
  const [busy,setBusy]=useState(false);
  const [failed,setFailed]=useState(false);
  async function download(){
    setBusy(true);
    setFailed(false);
    try {
      const response=await fetch(url);
      if (!response.ok) throw new Error("Certificate unavailable");
      const file=await response.blob();
      if (await file.slice(0,5).text() !== "%PDF-") throw new Error("Expected PDF");
      const link=document.createElement("a");
      link.href=URL.createObjectURL(file.slice(0,file.size,"application/pdf"));
      link.download="Bala.UIUX.Certificate.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),60000);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  return <>
    <button type="button" className="button certificate" disabled={busy} onClick={download}>
      <Icon name="download"/> {busy?"Downloading?":"Download Certificate"}
    </button>
    {failed && <span role="alert">Certificate unavailable. Please try again.</span>}
  </>;
}

