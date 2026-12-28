import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ProjectArt({ project, compact = false, showCover = true }) {
  if (showCover && project.cover) 
    return <div className={`project-art project-cover art-${project.accent}${compact ? ' art-compact' : ''}`}>
      <img src={project.cover} alt={`${project.name} project cover`} loading="lazy" />
      <span className="art-index">PROJECT / {project.name.toUpperCase()}</span></div>;
  return <div className={`project-art art-${project.accent}${compact ? ' art-compact' : ''}`} aria-hidden="true">
    <div className="art-window">
      <div className="window-bar"><i /><i /><i />
       <span>{project.name.toLowerCase()}.app</span>
      </div>
      <div className="art-content">
        <div className="art-side">
          <b>{project.mark}</b><i /><i /><i /></div>
          <div className="art-main"><div className="art-eyebrow">{project.category}</div>
          <div className="art-title">{project.name}<span>.</span></div>
          <div className="art-line wide" /><div className="art-line" />
          <div className="art-cards"><i /><i /><i />
          </div></div></div>
    </div><span className="art-index">{project.slug === 'colaunch' ? '01' : '02'} / PROJECT</span>
  </div>;
}

export default function ProjectCard({ project, index }) {
  return <article className="project-card">
    <Link to={`/projects/${project.slug}`} className="project-card-link" aria-label={`View ${project.name} case study`}>
    <ProjectArt project={project} showCover={false} /><div className="project-card-info"><div><span className="eyebrow">0{index + 1} — {project.category}</span>
    <h3>{project.name}</h3><p>{project.summary}</p></div>
    <span className="round-arrow"><ArrowUpRight size={19} /></span></div>
    <div className="tag-row">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
    </Link></article>;
}
