export function HeroArt() {
  return <div className="hero-art" aria-hidden="true" onPointerMove={event => {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--art-x', `${((event.clientX - bounds.left) / bounds.width - .5) * 14}deg`)
    event.currentTarget.style.setProperty('--art-y', `${((event.clientY - bounds.top) / bounds.height - .5) * -14}deg`)
  }} onPointerLeave={event => {
    event.currentTarget.style.setProperty('--art-x', '0deg')
    event.currentTarget.style.setProperty('--art-y', '0deg')
  }}>
    <div className="art-scene">
      <div className="landscape" />
    </div>
  </div>
}
