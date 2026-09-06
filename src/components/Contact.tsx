import { useState } from 'react'
import { profile } from '../data/portfolio'
import { Icon } from './Icon'

export function Contact() {
  const [copyStatus, setCopyStatus] = useState('')
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopyStatus('Email address copied.') }
    catch { setCopyStatus('Copy unavailable. You can select the email address below or use the email link.') }
  }
  return <section id="contact" className="contact-section section" aria-labelledby="contact-title"><div className="container" data-reveal>
    <div className="contact-top"><span className="eyebrow"><span className="section-index">05 /</span> HAVE SOMETHING IN MIND?</span><span className="contact-note"><span className="status-dot" /> Good conversations welcome</span></div>
    <div className="contact-main"><h2 id="contact-title">Let's make<br />something <span className="serif-emphasis">matter.</span></h2><a href={`mailto:${profile.email}`} className="contact-arrow" aria-label={`Start a conversation by email at ${profile.email}`}><Icon name="diagonal" /></a></div>
    <div className="contact-bottom"><div><p>A project, an opportunity, or a really good idea.<br />I'd love to hear what you're thinking.</p><div className="email-row"><a href={`mailto:${profile.email}`}>{profile.email}</a><button className="icon-button" aria-label="Copy email address" onClick={copyEmail}><Icon name={copyStatus === 'Email address copied.' ? 'check' : 'copy'} /></button></div><p className="copy-status" role="status">{copyStatus}</p></div><div className="contact-socials"><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <Icon name="diagonal" /><span className="sr-only"> (opens in a new tab)</span></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="diagonal" /><span className="sr-only"> (opens in a new tab)</span></a></div></div>
  </div></section>
}
