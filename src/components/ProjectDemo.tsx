import { useEffect, useRef, useState } from 'react'
import type { Project } from '../data/portfolio'
import { Icon } from './Icon'

export function ProjectDemo({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [reviewed, setReviewed] = useState(false)
  const [sample, setSample] = useState('standard')
  const [analyzed, setAnalyzed] = useState(false)
  const [genre, setGenre] = useState('All genres')
  useEffect(() => {
    const previous = document.activeElement
    const overflow = document.body.style.overflow
    const dialog = ref.current
    document.body.style.overflow = 'hidden'
    dialog?.showModal()
    return () => {
      dialog?.close()
      document.body.style.overflow = overflow
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [])

  return <dialog ref={ref} className="demo-dialog" aria-labelledby="demo-title" aria-describedby="demo-description" onCancel={onClose} onKeyDown={event => {
    if (event.key !== 'Tab') return
    const controls = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), select, input, textarea')
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
  }} onClick={event => {
    const bounds = event.currentTarget.getBoundingClientRect()
    if (event.target === event.currentTarget && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) onClose()
  }}>
    <div className="flex items-start justify-between gap-4"><div><span className="eyebrow">{project.preview ? 'INTERACTIVE PREVIEW' : 'PROJECT DETAILS'}</span><h2 id="demo-title">{project.title}</h2></div><button autoFocus className="icon-button" onClick={onClose} aria-label={project.preview ? 'Close preview' : 'Close project details'}><Icon name="close" /></button></div>
    <p id="demo-description" className="demo-disclaimer">{project.preview ? 'A small, local illustration of the project workflow using sample data. This is not the deployed application and does not run a live AI model.' : project.description}</p>
    {project.preview ? <>
    {project.id === 'gradeops' && <div className="demo-body"><div className="demo-sample"><span className="eyebrow">SAMPLE SUBMISSION / BIOLOGY</span><h3>What is photosynthesis?</h3><p>Plants convert light energy into chemical energy, using water and carbon dioxide to produce glucose and oxygen.</p></div><div className="demo-score"><span>Suggested rubric score</span><strong>4 / 5</strong></div><p className="muted">The answer covers the inputs and outputs. Mentioning chlorophyll would make the explanation more complete.</p><button className="button button-primary" disabled={reviewed} onClick={() => setReviewed(true)}>{reviewed ? 'Review approved' : 'Approve review'}<Icon name="check" /></button><p className="demo-status" role="status">{reviewed ? 'Sample review approved. The educator retains the final decision.' : 'Awaiting an educator review.'}</p></div>}
    {project.id === 'phishguard' && <div className="demo-body"><label htmlFor="sample-url">Choose a sample URL</label><select id="sample-url" value={sample} onChange={event => { setSample(event.target.value); setAnalyzed(false) }}><option value="standard">https://example.com</option><option value="suspicious">http://account-verify.example/login?redirect=...</option></select><button className="button button-primary" onClick={() => setAnalyzed(true)}>Analyze sample <Icon name="arrow" /></button><div className="demo-sample" role="status">{analyzed ? <><h3>{sample === 'standard' ? 'No illustrative warning signals' : 'Illustrative warning signals detected'}</h3><p>{sample === 'standard' ? 'This sample uses HTTPS and a simple domain structure.' : 'This sample uses unencrypted HTTP, account-verification language, and a redirect parameter.'}</p><p className="muted">Simulated result only. Never use this preview to determine whether a real URL is safe.</p></> : <p>Choose a sample and run the illustrative analysis. No URL is visited or submitted.</p>}</div></div>}
    {project.id === 'cinematic' && <div className="demo-body"><label htmlFor="genre">Explore sample movie data</label><select id="genre" value={genre} onChange={event => setGenre(event.target.value)}><option>All genres</option><option>Sci-fi</option><option>Drama</option></select><div className="movie-list" aria-live="polite">{[{ title: 'Interstellar', genre: 'Sci-fi', year: 2014 }, { title: 'Arrival', genre: 'Sci-fi', year: 2016 }, { title: 'Whiplash', genre: 'Drama', year: 2014 }].filter(movie => genre === 'All genres' || movie.genre === genre).map(movie => <div key={movie.title}><strong>{movie.title}</strong><span>{movie.genre} / {movie.year}</span></div>)}</div><p className="muted">Filter a small curated dataset. The full project supports database-backed analytics, watchlists, and discussions.</p></div>}
    </> : <div className="demo-body">
      <ul className="badges" aria-label={`${project.title} technologies`}>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
      {project.details && <ul className="project-details-list">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}
      {project.note && <p className="muted">{project.note}</p>}
    </div>}
    <a className="text-link demo-source" href={project.github} target="_blank" rel="noopener noreferrer">Explore the full source on GitHub <Icon name="diagonal" /><span className="sr-only"> (opens in a new tab)</span></a>
  </dialog>
}
