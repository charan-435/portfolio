import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'
import { profile } from '../data/portfolio'

const links = [['about', 'About'], ['projects', 'Work'], ['skills', 'Skills'], ['experience', 'Journey'], ['contact', 'Contact']] as const

type Theme = 'light' | 'dark'
type NavbarProps = { active: string; theme: Theme; setTheme: (theme: Theme) => void }

export function Navbar({ active, theme, setTheme }: NavbarProps) {
  const [atTop, setAtTop] = useState(window.scrollY < 20)
  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 20)
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim())
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Theme still works when storage is unavailable. */ }
  }, [theme])

  useEffect(() => {
    if (!open) return
    headerRef.current?.querySelector<HTMLAnchorElement>('nav a')?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus() }
    }
    const onClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false)
    }
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return <header className={`site-header ${atTop ? 'at-home' : ''}`} ref={headerRef} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <div className="container nav-inner">
      <a href="#home" className="wordmark" aria-label={`${profile.name}, back to home`} onClick={() => setOpen(false)}><img src="/favicon.svg" width="42" height="42" alt="" />{profile.name}<span>.</span></a>
      <nav id="primary-navigation" aria-label="Main navigation" className={`nav-links ${open ? 'is-open' : ''}`}>
        {links.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => {
          setOpen(false)
          if (open) toggleRef.current?.focus({ preventScroll: true })
        }}>{label}</a>)}
      </nav>
      <div className="flex items-center gap-2 sm:gap-4">
        <button className="icon-button theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}><Icon name={theme === 'light' ? 'moon' : 'sun'} /></button>
        <a href="#contact" className="nav-cta">Let's talk <Icon name="diagonal" /></a>
        <button ref={toggleRef} className="icon-button mobile-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
    </div>
  </header>
}
