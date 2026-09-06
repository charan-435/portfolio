import { Analytics } from '@vercel/analytics/react'
import { Navbar } from './components/Navbar'
import { HeroArt } from './components/HeroArt'
import { Icon } from './components/Icon'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { usePageEffects } from './hooks/usePageEffects'
import { profile, projects, skills, timeline } from './data/portfolio'

export default function App() {
  const active = usePageEffects()
  return <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <Navbar active={active} />
    <main id="main-content" tabIndex={-1}>
      <section id="home" className="hero container" aria-labelledby="hero-title">
        <div className="hero-main"><div className="hero-copy"><span className="hero-intro"><span className="status-dot" /> DEVELOPER BY CRAFT. CURIOUS BY DEFAULT.</span><h1 id="hero-title">Hi, I'm {profile.name}<span className="accent">.</span><br />I build what<br /><span className="serif-emphasis">comes next.</span></h1><p className="hero-role">Full-Stack Developer &amp; AI Engineer</p><p className="hero-description">Turning complex problems into simple, thoughtful experiences. A little engineering. A little imagination. A lot of care.</p><div className="hero-actions"><a href="#projects" className="button button-primary">View My Work <Icon name="diagonal" /></a><a href="#contact" className="hero-secondary">Let's connect <Icon name="arrow" /></a></div><div className="hero-footnote"><span className="small-asterisk">✳</span> At the intersection of good design &amp; useful technology.</div></div><HeroArt /></div>
        <div className="hero-highlights">
          <a href="#projects"><span className="highlight-value">{String(projects.length).padStart(2, '0')}<span> / WORKS</span></span><span>Ideas, out in the world <Icon name="diagonal" /></span></a>
          <a href="#skills"><span className="highlight-value">Code <span>&amp;</span> intelligence</span><span>Two disciplines. One curious mind. <Icon name="diagonal" /></span></a>
          <a href="#about"><span className="highlight-value">IIT Guwahati</span><span>Where curiosity finds its foundation <Icon name="diagonal" /></span></a>
        </div>
        <div className="hero-bottom"><span>THOUGHTFUL INTERFACES. INTELLIGENT SYSTEMS.</span><a href="#about">SCROLL TO EXPLORE <Icon name="down" /></a><span className="hero-edition">PORTFOLIO / 2026</span></div>
      </section>
      <div className="stack-strip" aria-label="Core technologies"><div className="container"><span className="stack-caption">THE TOOLS BEHIND THE IDEAS</span><div className="stack-names"><span><span className="react-mark">⚛</span> React</span><span><b className="ts-mark">TS</b> TypeScript</span><span><Icon name="code" /> Python</span><span><Icon name="spark" /> PyTorch</span><span><span className="db-mark">▤</span> PostgreSQL</span></div></div></div>
      <section id="about" className="section about-section" aria-labelledby="about-title"><div className="container about-layout" data-reveal><div className="about-aside"><span className="eyebrow"><span className="section-index">01 /</span> A LITTLE ABOUT ME</span><div className="about-monogram" aria-hidden="true">{profile.name[0].toLowerCase()}<span>.</span><div className="monogram-orbit" /><span className="monogram-note">ALWAYS A WORK IN PROGRESS</span></div></div><div className="about-copy"><h2 id="about-title">An engineer's mind.<br />A <span className="serif-emphasis">maker's</span> instinct.</h2><p className="about-lead">I like understanding how things work.<br />I love figuring out how they could work better.</p><p>I'm a developer exploring the space between full-stack engineering and artificial intelligence. My work spans data-rich web applications, machine learning pipelines, and AI tools that keep people at the center.</p><p>At IIT Guwahati, that curiosity has taken me from research in medical image classification to building practical products. I care as much about the experience on the screen as the system behind it.</p><div className="about-facts"><div><Icon name="code" /><span>Build with purpose</span></div><div><Icon name="spark" /><span>Stay relentlessly curious</span></div></div></div></div></section>
      <section id="skills" className="section skills-section" aria-labelledby="skills-title"><div className="container"><div className="section-top" data-reveal><div><span className="eyebrow"><span className="section-index">02 /</span> MY TOOLKIT</span><h2 id="skills-title">Different tools.<br />One <span className="serif-emphasis">connected vision.</span></h2></div><p>The right technology is the one that<br />makes the idea work beautifully.</p></div><div className="skills-grid">{skills.map(skill => <article className="skill-card" key={skill.number} data-reveal><div className="skill-card-top"><span>{skill.number}</span><Icon name={skill.number === '03' ? 'spark' : 'code'} /></div><span className="eyebrow">{skill.label}</span><h3>{skill.title}</h3><p>{skill.description}</p><ul className="badges">{skill.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div></div></section>
      <Projects />
      <section id="experience" className="section experience-section" aria-labelledby="experience-title"><div className="container experience-layout"><div data-reveal><span className="eyebrow"><span className="section-index">04 /</span> THE JOURNEY SO FAR</span><h2 id="experience-title">Not a straight line.<br />Always <span className="serif-emphasis">forward.</span></h2><p className="experience-intro">A timeline of learning, experimenting,<br />and putting ideas into the world.</p><span className="journey-doodle" aria-hidden="true">↗</span></div><ol className="timeline">{timeline.map((item, index) => <li key={item.title} data-reveal><span className={`timeline-dot ${index === 0 ? 'current' : ''}`} /><span className="eyebrow">{item.period}</span><h3>{item.title}</h3><span className="timeline-role">{item.role}</span><p>{item.description}</p></li>)}</ol></div></section>
      <Contact />
    </main>
    <footer className="site-footer"><div className="container footer-inner"><a href="#home" className="wordmark" aria-label={`${profile.name}, back to home`}>{profile.name.toLowerCase()}<span>.</span></a><p>&copy; {new Date().getFullYear()} {profile.name}. Crafted with care &amp; a little caffeine.</p><a href="#home" className="text-link">Back to top <Icon name="arrow" className="rotate-up" /></a></div></footer>
    <Analytics />
  </>
}
