import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

export function HeroArt() {
  const speech = useRef<HTMLAnchorElement>(null)
  const forecast = useRef<HTMLAnchorElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const drag = useRef<{start:number; last:number; moved:boolean} | null>(null)
  const station = useRef<ReturnType<typeof import('./renderStation').renderStation> | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let disposed = false
    const element = canvas.current!
    const context = element.getContext('webgl2', { alpha: true, antialias: true })
    if (!context) return

    const fallback = () => {
      station.current?.dispose()
      station.current = null
      setReady(false)
    }
    element.addEventListener('webglcontextlost', fallback)
    import('./renderStation').then(({ renderStation }) => {
      if (disposed || context.isContextLost()) return
      station.current = renderStation(element, context, speech.current!, forecast.current!)
      setReady(true)
    }).catch(() => { if (!disposed) fallback() })
    return () => {
      disposed = true
      element.removeEventListener('webglcontextlost', fallback)
      station.current?.dispose()
      station.current = null
    }
  }, [])

  function rotate(radians: number) {
    station.current?.rotate(radians)
  }

  return <div className={`hero-art ${ready ? 'is-live' : ''}`} onPointerMove={event => {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--art-x', `${((event.clientX - bounds.left) / bounds.width - .5) * 14}deg`)
  }} onPointerLeave={event => event.currentTarget.style.setProperty('--art-x','0deg')}>
    <div className="art-scene" aria-hidden="true"><div className="landscape" /></div>
    <div className="model-frame">
    <canvas ref={canvas} className="station" role="img" tabIndex={ready ? 0 : -1}
      aria-label={ready ? 'Floating AI field station. Drag or use arrow keys to rotate.' : 'A floating cabin with speech and forecasting displays.'}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          rotate(event.key === 'ArrowRight' ? .32 : -.32)
        }
      }}
      onPointerDown={event => {
        if (!event.isPrimary) return
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = {start:event.clientX, last:event.clientX, moved:false}
      }}
      onPointerUp={event => {
        if (!event.isPrimary || !drag.current || drag.current.moved) return
        const rect = event.currentTarget.getBoundingClientRect()
        station.current?.monitorAt((event.clientX-rect.left)/rect.width,(event.clientY-rect.top)/rect.height)?.click()
      }}
      onLostPointerCapture={() => drag.current = null}
      onPointerMove={event => {
        if (drag.current === null || !event.currentTarget.hasPointerCapture(event.pointerId)) return
        if (!drag.current.moved && Math.abs(event.clientX-drag.current.start)<5) return
        drag.current.moved = true
        rotate((event.clientX - drag.current.last) * Math.PI * 2 / event.currentTarget.clientWidth)
        drag.current.last = event.clientX
      }} />
      <a ref={speech} className="station-link speech" href="#project-meeting" aria-label="Explore AI Meeting Assistant">
        <span>AI Meeting Assistant <Icon name="diagonal" /></span>
      </a>
      <a ref={forecast} className="station-link forecast" href="#project-airquality" aria-label="Explore Air Quality Forecasting">
        <span>Air Quality Forecasting <Icon name="diagonal" /></span>
      </a>
    </div>
    {ready && <div className="rotation">
      <button aria-label="Rotate island left" onClick={() => rotate(-.72)}><Icon name="arrow" /></button>
      <span>Drag to rotate · Tap a pin</span>
      <button aria-label="Rotate island right" onClick={() => rotate(.72)}><Icon name="arrow" /></button>
    </div>}
  </div>
}
