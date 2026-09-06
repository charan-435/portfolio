import { useEffect, useState } from 'react'

export function usePageEffects() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)')
    let frame = 0
    const illuminate = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== 'mouse' || !(event.target instanceof Element)) return
      const panel = event.target.closest<HTMLElement>('.site-header, .hero-highlights, .skill-card, .project-card, .contact-section > .container')
      cancelAnimationFrame(frame)
      if (!panel) return
      frame = requestAnimationFrame(() => {
        if (!motion.matches || !panel.isConnected) return
        const bounds = panel.getBoundingClientRect()
        panel.style.setProperty('--light-x', `${event.clientX - bounds.left}px`)
        panel.style.setProperty('--light-y', `${event.clientY - bounds.top}px`)
      })
    }
    document.addEventListener('pointermove', illuminate, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', illuminate)
    }
  }, [])

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')]
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const current = sections.filter(section => section.getBoundingClientRect().top <= 180).at(-1)
        setActive(current?.id ?? 'home')
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08 })
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [])

  return active
}
