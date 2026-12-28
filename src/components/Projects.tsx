import { useEffect, useState } from 'react'
import { featuredProjects, projects, profile, type Category, type Project } from '../data/portfolio'
import { Icon } from './Icon'
import { ProjectVisual } from './ProjectVisual'
import { ProjectDemo } from './ProjectDemo'

type Filter = Category | 'Featured'
const featured = new Set(featuredProjects.map(project => project.id))
const orderedProjects = [...featuredProjects, ...projects.filter(project => !featured.has(project.id))]
const categories: Filter[] = ['All work', 'Featured', 'AI & Machine Learning', 'Full-Stack', 'Experiments']

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All work')
  const [demo, setDemo] = useState<Project | null>(null)
  const [query, setQuery] = useState('')
  useEffect(() => {
    let frame = 0
    function revealLinkedProject() {
      const id = location.hash.slice(1)
      if (!orderedProjects.some(project => id === `project-${project.id}`)) return
      setFilter('All work')
      setQuery('')
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const card = document.getElementById(id)
        card?.scrollIntoView({ block: 'start' })
        card?.focus({ preventScroll: true })
      })
    }
    function repeatLink(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a.station-link') : null
      if (link && link.getAttribute('href') === location.hash) revealLinkedProject()
    }
    revealLinkedProject()
    document.addEventListener('click', repeatLink)
    window.addEventListener('hashchange', revealLinkedProject)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('click', repeatLink)
      window.removeEventListener('hashchange', revealLinkedProject)
    }
  }, [])
  const search = query.trim().toLowerCase()
  const visible = orderedProjects.filter(project => (filter === 'All work' || project.category === filter
    || (filter === 'Featured' && featured.has(project.id)))
    && [project.title, project.description, ...project.technologies].join(' ').toLowerCase().includes(search))

  return <section id="projects" className="section projects-section" aria-labelledby="projects-title">
    <div className="container">
      <div className="section-top" data-reveal><div><span className="eyebrow"><span className="section-index">01 /</span> PROJECT PORTFOLIO</span><h2 id="projects-title">Selected <span className="serif-emphasis">work.</span></h2></div><p>Speech, forecasting and computer vision.<br />Explore the demos, methods, and source code.</p></div>
      <div className="project-toolbar">
        <div className="project-filters" role="group" aria-label="Filter projects">{categories.map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}{category === 'All work' && <span>{String(projects.length).padStart(2, '0')}</span>}</button>)}</div>
        <label className="project-search"><Icon name="search" /><span className="sr-only">Search projects</span><input type="search" placeholder="Find a project or technology" value={query} onChange={event => setQuery(event.target.value)} /></label>
      </div>
      <div className="project-results"><span className="project-count" role="status">{String(visible.length).padStart(2, '0')} OF {String(projects.length).padStart(2, '0')} PROJECTS</span></div>
      <div className="project-grid">{visible.map((project,index) => <article id={`project-${project.id}`} tabIndex={-1} className={`project-card ${featured.has(project.id) ? 'spotlight' : 'archive'}`} key={project.id}>
        <ProjectVisual id={project.id} />
        <div className="project-info"><span className="project-kicker">{featured.has(project.id) && <b className="featured">★ Featured</b>}{project.label}</span><div className="flex items-center justify-between gap-3"><h3>{project.title}</h3><span className="project-number">{String(index + 1).padStart(2, '0')}</span></div><p>{project.description}</p><ul className="badges" aria-label={`${project.title} technologies`}>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul><div className="project-links"><a className="text-link" href={project.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub<span className="sr-only"> for {project.title} (opens in a new tab)</span></a>{project.demo ? <a className="text-link" href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo <Icon name="diagonal" /><span className="sr-only"> for {project.title} (opens in a new tab)</span></a> : <button className="text-link" onClick={() => setDemo(project)} aria-label={project.preview ? `Live Demo for ${project.title}, interactive preview` : `Project details for ${project.title}`}>{project.preview ? 'Try preview' : 'Project details'}<Icon name="diagonal" /></button>}</div>{project.note && <span className="project-note">{project.note}</span>}</div>
      </article>)}</div>
      {visible.length === 0 && <div className="project-empty"><Icon name="search" /><h3>No projects found.</h3><p>Try another technology or explore the whole collection.</p><button className="button button-primary" onClick={() => { setQuery(''); setFilter('All work') }}>Reset filters <Icon name="arrow" /></button></div>}
      <div className="projects-bottom"><span>Always experimenting. Always learning.</span><a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">More on GitHub <Icon name="diagonal" /><span className="sr-only"> (opens in a new tab)</span></a></div>
    </div>
    {demo && <ProjectDemo key={demo.id} project={demo} onClose={() => setDemo(null)} />}
  </section>
}
