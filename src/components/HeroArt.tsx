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
    <div className="art-grid" />
    <div className="art-glass-disc" />
    <span className="art-coordinate coordinate-top">EXPLORING THE POSSIBLE</span>
    <span className="art-coordinate coordinate-bottom">IDEA / CODE / IMPACT</span>
    <div className="orbital orbital-one" /><div className="orbital orbital-two" />
    <div className="sculpture">
      <div className="sculpture-shadow" />
      <div className="sculpture-ring ring-back" />
      <div className="sculpture-ring ring-front" />
      <div className="sculpture-center" />
    </div>
    <div className="floating-tag tag-code"><span className="tag-symbol">&lt;/&gt;</span><div>Built with intention<span>From the first line.</span></div></div>
    <div className="floating-tag tag-ai"><span className="ai-symbol">✳</span><div>Human-first.<span>AI-powered.</span></div><span className="tiny-dot" /></div>
    <span className="art-plus plus-one">+</span><span className="art-plus plus-two">+</span>
    </div>
    <span className="art-interaction-hint">A LITTLE PERSPECTIVE CHANGES EVERYTHING <span>MOVE YOUR CURSOR ↗</span></span>
  </div>
}
