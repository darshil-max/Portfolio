import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, MoveUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { playground, profile, projects, skills } from '../data/portfolio.js';
import ProjectCard from '../components/ProjectCard.jsx';
import Reveal from '../components/Reveal.jsx';

const reveal = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: .55 } } };
function SectionHead({ number, title, note }) { return <div className="section-head"><span className="eyebrow">{number} / {title}</span><p>{note}</p></div>; }

export default function Home() {
  const [contactStatus, setContactStatus] = useState('');
  return <main id="top">
    <section className="hero wrap"><motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
      <div className="availability"><span className="status-dot" /> {profile.focus}</div>
      <p className="hero-kicker">{profile.role}{profile.location && <> <span>·</span> {profile.location}</>}</p>
      <h1>Redefining<br />the <em>ordinary.</em></h1>
      <p className="hero-intro">{profile.intro}</p>
      <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16} /></a>
      <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
      {profile.links.resume && <a className="button button-quiet" href={profile.links.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={16} /></a>}</div>
    </motion.div><div className="hero-aside"><div className="hero-aside-top"><span>DEV / DESIGN</span><Asterisk size={20} /></div>
    <div className="hero-monogram">{profile.shortName}</div>
    <div className="hero-aside-bottom">
      <span>CRAFTING DIGITAL<br />EXPERIENCES</span>
      <span>PORTFOLIO</span></div>
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" /></div>
      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line" /></a>
    </section>

    <Reveal as="section" className="about-section section-wrap" id="about">
      <SectionHead number="01" title="A little about me" note="Curiosity in the details. Care in the outcome." />
      <div className="about-grid">
        <div className="about-heading">
          <span className="eyebrow">DESIGN MINDED. CODE CAPABLE.</span>
          <h2>Good work lives<br />at the <em>intersection.</em></h2>
        </div>
          <div className="about-body">
            <p className="about-lead">{profile.about}</p>
            <div className="interest-list" aria-label="Areas of interest">{profile.interests.map((interest, i) => <div key={interest}>
              <span>0{i + 1}</span>{interest}<span className="interest-marker" aria-hidden="true" /></div>)}
            </div>
          </div>
      </div>
    </Reveal>

    <Reveal as="section" className="projects-section section-wrap" id="projects">
      <SectionHead number="02" title="Selected projects" note="Ideas made tangible, one detail at a time." />
      <div className="projects-grid">{projects.map((project, i) => <Reveal key={project.slug} delay={i * 0.08}>
        <ProjectCard project={project} index={i} /></Reveal>)}</div>
        <div className="section-foot">
          <span>More experiments in progress</span>
          <span className="foot-rule" />
          <span>{String(projects.length).padStart(2, '0')} projects</span>
        </div>
    </Reveal>

    <Reveal as="section" className="playground-section section-wrap" id="playground">
      <SectionHead number="03" title="UI/UX playground" note="Interface directions and visual explorations." />
      <div className="playground-intro">
        <h2>Ideas take<br />visual <em>shape.</em></h2>
        <p>A selection of interface concepts across learning, wellness, dining, and travel.</p></div>
        <div className="playground-grid">{playground.map((item, index) => <Reveal as="article" className="play-card" key={item.slug} delay={index * 0.05}>
          <Link className="play-card-link" to={`/playground/${item.slug}`} aria-label={`View ${item.title} design detail`}>
          <div className="play-card-art">{item.image ? <img className="playground-image" src={item.image} alt={item.alt} loading="lazy" /> : <div className="play-shape"><i /><i /><i /></div>}
          <span className="play-card-arrow">
            <MoveUpRight size={17} />
          </span></div>
          <span className="eyebrow">{item.kind}</span>
          <h3>{item.title}</h3><p>{item.note}</p></Link></Reveal>)}</div>
    </Reveal>

    <Reveal as="section" className="skills-section section-wrap" id="skills">
      <SectionHead number="04" title="Toolkit & skills" note="A practical toolkit that keeps evolving." />
      <div className="skills-layout">
        <div><h2>Tools are only<br />part of the <em>craft.</em></h2>
        <p className="skills-note">I bring development and design together to move an idea from rough sketch to usable interface.</p>
        <Link to="/#contact" className="text-link">Have a project in mind? <ArrowRight size={15} /></Link></div>
        <div className="skill-groups">{skills.map(group => <div className="skill-group" key={group.group}>
          <h3>{group.group}</h3>
          <div>{group.items.map(item => <span className="skill-pill" key={item}>{item}</span>)}</div></div>)}</div>
          </div>
    </Reveal>

    <Reveal as="section" className="contact-section section-wrap" id="contact">
      <SectionHead number="05" title="Start a conversation" note="Have a thoughtful challenge? I’d love to hear about it." />
      <div className="contact-layout">
        <div>
          <h2>Let’s make<br />something <em>matter.</em></h2>
          <p>Whether you have a project, an opportunity, or just want to say hello, my inbox is open.</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={17} /></a>
          <div className="social-links">
            {profile.links.github && <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>}
            {profile.links.linkedin && <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>}
            {profile.links.behance && <a href={profile.links.behance} target="_blank" rel="noreferrer">Behance <ArrowUpRight size={14} /></a>}</div>
          </div>
          <form className="contact-form" onSubmit={e => { e.preventDefault(); 
            const values = new FormData(e.currentTarget); 
            const subject = encodeURIComponent(values.get('subject')); 
            const body = encodeURIComponent(`${values.get('message')}
            \n\nFrom: ${values.get('name')} (${values.get('email')})`); 
            if (profile.email) window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`; 
            else setContactStatus('Add your email in src/data/portfolio.js to enable message delivery.'); }}>
            <label>Your name<input name="name" autoComplete="name" required placeholder="Name" /></label>
            <label>Your email<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
            <label>What’s on your mind?<input name="subject" required placeholder="A project, a role, or a hello" /></label>
            <label>Message<textarea name="message" required placeholder="Tell me a little about it…" rows="3" /></label>
            <button className="button button-primary" type="submit">Send a message <ArrowUpRight size={16} /></button>{contactStatus && <p className="form-status" role="status">{contactStatus}</p>}
          </form>
        </div>
      </Reveal>
  </main>;
}
