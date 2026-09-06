export function HeroArt() {
  return <div className="hero-art" aria-hidden="true">
    <div className="art-grid" />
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
}
