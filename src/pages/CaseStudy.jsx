import { ArrowLeft, ArrowUpRight, Check, Code2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/portfolio.js';
import { ProjectArt } from '../components/ProjectCard.jsx';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <main className="not-found wrap">
    <span className="eyebrow">PROJECT NOT FOUND</span>
    <h1>This page is off the map.</h1>
    <Link to="/" className="text-link">
    <ArrowLeft size={16} /> Back home</Link>
  </main>;
  return <main className="case-study wrap" id="top"><Link to="/#projects" className="back-link"><ArrowLeft size={15} /> All projects</Link>
    <div className="case-title"><div><span className="eyebrow">CASE STUDY / {project.category}</span><h1>{project.name}<em>.</em></h1>
    <p>{project.description}</p></div>
    <div className="case-meta">
      <span>ROLE</span>
      <b>{project.role}</b>
      <span>TYPE</span>
      <b>{project.year}</b>
    </div></div>
    <ProjectArt project={project} />
    {project.screenshots?.length > 0 && <section className="case-screenshots" aria-label={`${project.name} screenshots`}>
      {project.screenshots.map((shot, index) => { const image = typeof shot === 'string' ? { src: shot, alt: `${project.name} interface view ${index + 1}` } : shot; 
    return <figure key={image.src}><img src={image.src} alt={image.alt || `${project.name} interface view ${index + 1}`} loading="lazy" />
    {image.caption && <figcaption>{image.caption}</figcaption>}</figure>; })}</section>}
    <div className="case-content">
      <aside className="case-sidebar">
        <span className="eyebrow">AT A GLANCE</span>
        <div className="case-tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
        {(project.github || project.live) && <div className="case-links">
          {project.github && <a href={project.github} target="_blank" rel="noreferrer">
            <Code2 size={16} /> Source code <ArrowUpRight size={14} /></a>}
            {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={14} /></a>}</div>}</aside>
      <div className="case-story">
        <section><span className="eyebrow">01 / THE CHALLENGE</span>
        <h2>Starting with a real need.</h2><p>{project.challenge}</p></section>
        <section><span className="eyebrow">02 / THE APPROACH</span>
        <h2>Connecting the pieces.</h2>
        <p>{project.approach}</p>
        <ul>{project.highlights.map(point => <li key={point}><Check size={16} />{point}</li>)}</ul></section><section>
          <span className="eyebrow">03 / THE RESULT</span>
          <h2>A connected experience.</h2>
          <p>{project.outcome}</p></section></div></div>
    <div className="case-next">
      <span className="eyebrow">KEEP EXPLORING</span>
      {projects.filter(item => item.slug !== slug).map(item => <Link key={item.slug} to={`/projects/${item.slug}`}>{item.name} <ArrowUpRight size={20} /></Link>)}</div>
  </main>;
}
