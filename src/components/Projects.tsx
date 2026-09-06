import { useState } from 'react'
import { projects, profile, type Category, type Project } from '../data/portfolio'
import { Icon } from './Icon'
import { ProjectVisual } from './ProjectVisual'
import { ProjectDemo } from './ProjectDemo'

const categories: Category[] = ['All work', 'AI & Machine Learning', 'Full-Stack']

export function Projects() {
  const [filter, setFilter] = useState<Category>('All work')
  const [demo, setDemo] = useState<Project | null>(null)
  const visible = projects.filter(project => filter === 'All work' || project.category === filter)

  return <section id="projects" className="section projects-section" aria-labelledby="projects-title">
    <div className="container">
      <div className="section-top" data-reveal><div><span className="eyebrow"><span className="section-index">03 /</span> SELECTED WORK</span><h2 id="projects-title">Less talk.<br />More <span className="serif-emphasis">building.</span></h2></div><p>A few things I've put my curiosity into.<br />Real problems. Thoughtful solutions.</p></div>
      <div className="project-toolbar"><div className="project-filters" role="group" aria-label="Filter projects">{categories.map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}{category === 'All work' && <span>04</span>}</button>)}</div><span className="project-count" aria-live="polite">{String(visible.length).padStart(2, '0')} PROJECTS</span></div>
      <div className="project-grid">{visible.map(project => <article className="project-card" key={project.id}>
        <ProjectVisual id={project.id} />
        <div className="project-info"><span className="project-kicker">{project.label}</span><div className="flex items-center justify-between gap-3"><h3>{project.title}</h3><span className="project-number">0{projects.indexOf(project) + 1}</span></div><p>{project.description}</p><ul className="badges" aria-label={`${project.title} technologies`}>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul><div className="project-links"><a className="text-link" href={project.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub<span className="sr-only"> for {project.title} (opens in a new tab)</span></a>{project.demo ? <a className="text-link" href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo <Icon name="diagonal" /><span className="sr-only"> for {project.title} (opens in a new tab)</span></a> : <button className="text-link" onClick={() => setDemo(project)} aria-label={`Live Demo for ${project.title}, interactive preview`}>Live Demo <span className="preview-label">Preview</span><Icon name="diagonal" /></button>}</div>{project.note && <span className="project-note">{project.note}</span>}</div>
      </article>)}</div>
      <div className="projects-bottom"><span>Always experimenting. Always learning.</span><a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">More on GitHub <Icon name="diagonal" /><span className="sr-only"> (opens in a new tab)</span></a></div>
    </div>
    {demo && <ProjectDemo key={demo.id} project={demo} onClose={() => setDemo(null)} />}
  </section>
}
