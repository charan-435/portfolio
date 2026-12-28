import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroArt } from './components/HeroArt'
import { Icon } from './components/Icon'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { usePageEffects } from './hooks/usePageEffects'
import { profile, skills, timeline } from './data/portfolio'

export default function App() {
  const active = usePageEffects()
  const [theme, setTheme] = useState<'light' | 'dark'>(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  return <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <Navbar active={active} theme={theme} setTheme={setTheme} />
    <main id="main-content" tabIndex={-1}>
      <section id="home" className="hero" aria-labelledby="hero-title">
        <HeroArt />
        <div className="container hero-inner">
          <div className="hero-copy">
            <a className="availability" href="#contact"><span className="status-dot" />Open to AI/ML internships</a>
            <h1 id="hero-title">Hi, I'm <strong>{profile.name}<span>.</span></strong></h1>
            <p className="hero-role">Applied AI <span>&amp;</span> Machine Learning</p>
            <p className="hero-description">I’m a BTech student at <b>IIT Guwahati</b>. I build tools that turn meeting audio into action items and air quality data into forecasts.</p>
            <div className="hero-actions">
              <a href="#projects" className="button button-primary">View projects <Icon name="down" /></a>
              <div className="socials">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
                <a href={`mailto:${profile.email}`} aria-label="Email Charan"><Icon name="mail" /></a>
              </div>
            </div>
          </div>
          <a href="#projects" className="explore"><span />Scroll to explore</a>
        </div>
      </section>
      <Projects />
      <section id="about" className="section about-section" aria-labelledby="about-title"><div className="container about-layout" data-reveal><div className="about-aside"><span className="eyebrow"><span className="section-index">02 /</span> A LITTLE ABOUT ME</span><h2 id="about-title">About <span className="serif-emphasis">me.</span></h2><p className="about-byline">{profile.fullName}<br />BTech · IIT Guwahati</p></div>
        <div className="about-copy">
          <p className="about-lead">I’m interested in how people check the answers a model gives them.</p>
          <p>For our meeting assistant, that meant keeping the original transcript beside the refined one. A teammate can check what was actually said before taking on a task.</p>
          <p>For air quality forecasting, I study how weather inputs affect predictions and how often the actual readings fall inside the predicted range. I also work on medical imaging and practise competitive programming.</p>
          <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">Follow my work on GitHub <Icon name="diagonal" /></a>
        </div>
      </div></section>
      <section id="skills" className="section skills-section" aria-labelledby="skills-title"><div className="container"><div className="section-top" data-reveal><div><span className="eyebrow"><span className="section-index">03 /</span> MY TOOLKIT</span><h2 id="skills-title">Technical <span className="serif-emphasis">skills.</span></h2></div><p>From training a model to building the interface<br />where someone can test it.</p></div><div className="skills-grid">{skills.map((skill, index) => <article className="skill-card" key={skill.number} data-reveal><div className="skill-card-top"><span>{String(index + 1).padStart(2, '0')}</span><Icon name={skill.number === '03' ? 'spark' : 'code'} /></div><span className="eyebrow">{skill.label}</span><h3>{skill.title}</h3><p>{skill.description}</p><ul className="badges">{skill.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div></div></section>
      <section id="experience" className="section experience-section" aria-labelledby="experience-title">
        <div className="container">
          <div className="journey-banner" data-reveal>
            <img src={theme === 'dark' ? '/summit-night.webp' : '/summit.webp'} alt="" width="1774" height="887" loading="lazy" />
            <div className="journey-heading">
              <span className="eyebrow"><span className="section-index">04 /</span> THE JOURNEY SO FAR</span>
              <h2 id="experience-title">My <span className="serif-emphasis">journey.</span></h2>
              <p>Research, coursework and collaboration at IIT Guwahati.</p>
            </div>
          </div>
          <ol className="timeline">
            {timeline.map((item, index) => <li key={item.title} data-reveal>
              <span className={`timeline-dot ${index === 0 ? 'current' : ''}`} />
              <span className="eyebrow">{item.period}</span>
              <h3>{item.title}</h3>
              <span className="timeline-role">{item.role}</span>
              <p>{item.description}</p>
            </li>)}
          </ol>
        </div>
      </section>
      <Contact />
    </main>
    <footer className="site-footer"><div className="container footer-inner"><a href="#home" className="wordmark" aria-label={`${profile.name}, back to home`}>{profile.name.toLowerCase()}<span>.</span></a><p>&copy; {new Date().getFullYear()} {profile.fullName}. </p><a href="#home" className="text-link">Back to top <Icon name="arrow" className="rotate-up" /></a></div></footer>
  </>
}
