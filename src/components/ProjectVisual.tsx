import type { ProjectId } from '../data/portfolio'
import { Icon } from './Icon'

export function ProjectVisual({ id }: { id: ProjectId }) {
  return <div className={`project-visual visual-${id}`} aria-hidden="true">
    {id === 'echo' && <svg className="project-cover-art" viewBox="0 0 520 290" width="100%" height="100%">
      <rect width="520" height="290" fill="#f6d1b3" />
      <g stroke="#b33b1d" fill="none">
        {Array.from({length: 32}, (_, i) => <ellipse key={i} cx={365 + i*3} cy="145" rx={14+i*4} ry={20+i*6} transform={`rotate(${i*1.6} 365 145)`} />)}
      </g>
      <text x="34" y="45" fill="#90371d" fontSize="11" letterSpacing="2">ROOM ACOUSTICS</text>
      <text x="30" y="162" fontSize="55" fontWeight="650" letterSpacing="-3">EchoLab</text>
      <text x="34" y="250" fontSize="12">180 impulse responses</text>
    </svg>}
    {(id === 'phones' || id === 'fraud') && <svg className="project-cover-art" viewBox="0 0 520 290" width="100%" height="100%">
      <rect width="520" height="290" fill={id === 'phones' ? '#222324' : '#39243e'} />
      <text x="30" y="41" fill="#f0dcc2" fontSize="11" letterSpacing="2">{id === 'phones' ? 'APPLICATION REVIEW' : 'DBSCAN / CATBOOST'}</text>
      <text x="28" y="146" fill="white" fontSize="32" fontFamily="Georgia, serif">{id === 'phones' ? 'Linked records' : 'Fraud detection'}</text>
      <text x="30" y="174" fill="#dedacf" fontSize="13">{id === 'phones' ? 'Synthetic loan applications' : 'Comparing model performance'}</text>
      {[ [338,86], [425,176], [300,215] ].map(([x,y], group) => <g key={x} transform={`translate(${x} ${y})`} fill={['#ffa073','#b8ccbe','#e3d8f9'][group]}>
        {id === 'phones' && <path d={`M0 0L${356-x} ${153-y}`} stroke="white" opacity=".5" />}
        {Array.from({length: id === 'phones' ? 8 : 80}, (_, i) => {
          const radius = id === 'phones' ? 43 : Math.sqrt(i)*6
          const angle = i * (id === 'phones' ? Math.PI/4 : 2.4)
          return <g key={i} transform={`rotate(${angle*180/Math.PI})`}>
            {id === 'phones' && <path d="M0 0H43" stroke="currentColor" style={{color:'#999'}} />}
            <circle cx={radius} r={id === 'phones' ? 4 : 2} />
          </g>
        })}
        <circle r="9" />
      </g>)}
    </svg>}
    {(id === 'meeting' || id === 'airquality') && <svg className="project-cover-art" viewBox="0 0 520 290" width="100%" height="100%" focusable="false">
      <rect width="520" height="290" fill={id === 'meeting' ? '#242d3c' : '#193d3b'} />
      <text x="30" y="36" fill="#c5dacb" fontSize="10" fontFamily="monospace" letterSpacing="2">{id === 'meeting' ? 'TEAM PARADISE / SPEECH + LLM' : 'WAVECATBOOST / TIME SERIES'}</text>
      <text x="30" y="88" fill="#f1f3e9" fontSize="31" fontFamily="Georgia, serif">{id === 'meeting' ? 'Conversations, clarified.' : 'Finding the signal.'}</text>
      <text x="30" y="115" fill="#c5dacb" fontSize="11" fontFamily="monospace">{id === 'meeting' ? 'Audio → Transcript → Decisions → Actions' : 'Decompose. Forecast. Recombine.'}</text>
      {id === 'meeting' ? <g stroke="#c9b8e9" strokeWidth="5" strokeLinecap="round">{Array.from({ length: 42 }, (_, i) => { const h = 8 + Math.abs(Math.sin(i * .73) * Math.cos(i * .19)) * 60; return <path key={i} d={`M${34 + i * 11} ${192 - h / 2}v${h}`} /> })}</g> : <g fill="none"><path d="M30 150H490M30 190H490M30 230H490" stroke="#426561" /><path d="M30 210L55 193L80 202L105 170L130 179L155 155L180 185L205 175L230 200L255 185L280 160L305 172L330 149L355 160" stroke="#c9dfac" strokeWidth="3" /><path d="M355 160L380 150L405 169L430 154L455 162L490 144" stroke="#e3bc80" strokeWidth="3" strokeDasharray="6 5" /></g>}
      <text x="30" y="260" fill="#c5dacb" fontSize="9" fontFamily="monospace">{id === 'meeting' ? 'DEEPGRAM / GROQ / STREAMLIT' : 'R / CATBOOST / WAVELETS'}</text>
    </svg>}
    {id === 'automl' && <div className="mini-window ml-window">
      <div className="window-bar"><span className="mini-logo">a<span>m</span></span><span>AutoML / Workspace</span><i /><i /><i /></div>
      <div className="ml-layout"><div className="mini-sidebar"><span className="selected">Overview</span><span>Datasets</span><span>Experiments</span><span>Predictions</span><span className="sidebar-bottom">your next breakthrough.</span></div>
        <div className="mini-main"><div className="flex justify-between items-center"><strong>Good data. Better decisions.</strong><span className="mini-pill">Model ready</span></div><p className="mini-muted">Your experiment, at a glance.</p><div className="mini-stats"><div><span>Best accuracy</span><b>96.8<span>%</span></b></div><div><span>Models evaluated</span><b>08</b></div><div><span>Training time</span><b>24<span>s</span></b></div></div><div className="chart-title">Model performance <span>Accuracy</span></div><div className="bar-chart">{[52, 68, 59, 79, 72, 89, 82, 96].map((height, index) => <div key={index} style={{ height: `${height}%` }}><span>{['LR', 'DT', 'NB', 'RF', 'KNN', 'XGB', 'SVM', 'GB'][index]}</span></div>)}</div></div>
      </div>
    </div>}
    {id === 'gradeops' && <div className="grade-preview"><div className="grade-heading"><span className="grade-mark">g.</span><span>gradeops<span className="mini-muted">A little intelligence. A lot of potential.</span></span></div><div className="workflow"><div><Icon name="code" /><span>Submission</span><small>Parsed & ready</small></div><span className="workflow-line" /><div className="workflow-ai"><Icon name="spark" /><span>AI evaluation</span><small>Rubric matched</small></div><span className="workflow-line" /><div><Icon name="check" /><span>Human review</span><small>You have the final say</small></div></div><div className="grade-result"><span className="result-check"><Icon name="check" /></span><div>Thoughtful feedback. In a fraction of the time.<span>Built for educators, not to replace them.</span></div><span className="mini-pill">Reviewed</span></div></div>}
    {id === 'phishguard' && <div className="shield-preview"><div className="shield-top"><span className="flex items-center gap-2"><Icon name="code" /> phishguard</span><span className="mini-pill">SYSTEM ACTIVE</span></div><div className="shield-body"><div className="shield-shape"><Icon name="check" /></div><h4>A little more peace of mind.</h4><p>One URL. Multiple layers of protection.</p><div className="scan-input"><span>https://example.com</span><span>Analyze <Icon name="arrow" /></span></div><div className="shield-signals"><span><i /> URL analysis</span><span><i /> ML detection</span><span><i /> Threat intelligence</span></div></div></div>}
    {id === 'cinematic' && <div className="cinema-preview"><div className="cinema-top"><span>CINEMATIC<span className="cinema-serif">lens</span></span><span>DISCOVER THE BIGGER PICTURE <Icon name="diagonal" /></span></div><div className="cinema-content"><span className="cinema-kicker">BEYOND THE BOX OFFICE</span><h4>Every film<br />has another story.</h4><div className="cinema-chart">{[35, 60, 43, 75, 55, 93, 72, 100, 85, 65, 88, 110].map((height, index) => <i key={index} style={{ height }} />)}</div><div className="cinema-foot"><span>Explore the art. Understand the numbers.</span><span>01 / 04</span></div></div></div>}
    {id === 'moaoa' && <svg className="project-cover-art" viewBox="0 0 520 290" width="100%" height="100%" focusable="false">
      <rect width="520" height="290" fill="var(--cover-base, #e2e9e4)" />
      <g fill="none" stroke="var(--cover-border, #bdcdc3)" strokeWidth="1">
        {[60, 100, 140, 180, 220, 260].map(y => <path key={y} d={`M24 ${y}H496`} />)}
        {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480].map(x => <path key={x} d={`M${x} 40V266`} />)}
      </g>
      <text x="28" y="30" fill="var(--cover-muted, #405d50)" fontSize="10" fontFamily="monospace" letterSpacing="2">MOAOA / RESEARCH NOTES</text>
      <g transform="translate(130 151)" fill="none" stroke="var(--cover-accent, #527b68)">
        <ellipse rx="77" ry="94" strokeWidth="2" />
        <ellipse rx="61" ry="77" strokeDasharray="3 5" />
        <path d="M0-76C-47-92-72-28-48 0C-80 31-34 82-5 66M0-76C47-92 72-28 48 0C80 31 34 82 5 66M0-72V70" strokeWidth="2" />
        <path d="M-17-55C-44-55-48-30-27-20S-12 15-37 20M17-55C44-55 48-30 27-20S12 15 37 20M-48 0L-22 43M48 0L22 43" />
        <path d="M-91 0H91M0-107V-94M0 94V107" stroke="var(--cover-muted, #829d8e)" />
      </g>
      <rect x="247" y="67" width="245" height="173" rx="4" fill="var(--cover-raised, #f0f4ee)" />
      <text x="265" y="91" fill="var(--cover-accent, #527b68)" fontSize="9" fontFamily="monospace" letterSpacing="1">FROM IMAGES TO FEATURES</text>
      <text x="265" y="127" fill="var(--cover-text, #263f33)" fontSize="27" fontFamily="Georgia, serif">Patterns,</text>
      <text x="265" y="157" fill="var(--cover-text, #263f33)" fontSize="27" fontFamily="Georgia, serif">not assumptions.</text>
      <path d="M265 181H472" stroke="var(--cover-border, #b7cabc)" />
      <text x="265" y="202" fill="var(--cover-muted, #405d50)" fontSize="10" fontFamily="monospace">Segment / Fuse / Classify</text>
      <text x="265" y="223" fill="var(--cover-muted, #405d50)" fontSize="9" fontFamily="monospace">RESEARCH ONLY. NOT DIAGNOSIS.</text>
    </svg>}
    {id === 'shooter' && <svg className="project-cover-art" viewBox="0 0 520 290" width="100%" height="100%" focusable="false">
      <rect width="520" height="290" fill="#182b2a" />
      <g fill="#69877b">{Array.from({ length: 30 }, (_, index) => <rect key={index} x={24 + (index * 79) % 470} y={46 + (index * 47) % 215} width="2" height="2" />)}</g>
      <rect x="26" y="24" width="468" height="237" rx="5" fill="none" stroke="#527061" />
      <path d="M26 54H494" stroke="#527061" />
      <g fill="#a9c79b"><circle cx="41" cy="39" r="3" /><circle cx="53" cy="39" r="3" /><circle cx="65" cy="39" r="3" /></g>
      <text x="83" y="43" fill="#bed0b2" fontSize="10" fontFamily="monospace">./space-shooter</text>
      <text x="49" y="100" fill="#d9e8c5" fontSize="32" fontFamily="monospace" fontWeight="bold">SPACE</text>
      <text x="49" y="136" fill="#d9e8c5" fontSize="32" fontFamily="monospace" fontWeight="bold">SHOOTER_</text>
      <text x="49" y="169" fill="#a7beaa" fontSize="10" fontFamily="monospace">C++ / NCURSES</text>
      <text x="49" y="233" fill="#a7beaa" fontSize="10" fontFamily="monospace">A TERMINAL-SIZED UNIVERSE</text>
      <g fill="#b9cc94">{[0, 1, 2].map(index => <path key={index} transform={`translate(${326 + index * 49} ${82 + (index % 2) * 26})`} d="M0 0H7V7H21V0H28V7H35V28H28V21H7V28H0V7H7V14H14V7H21V14H28V7H0Z" />)}</g>
      <path d="M379 216V195H386V181H393V195H400V216H407V223H372V216Z" fill="#efc17e" />
      <path d="M386 163V152M386 138V127M340 133V145M438 148V160" stroke="#efc17e" strokeWidth="3" />
      <path d="M382 234H397M386 242H393" stroke="#9dae8f" strokeWidth="3" />
    </svg>}
    {id === 'amazon' && <svg className="project-cover-art" viewBox="0 0 520 290" width="100%" height="100%" focusable="false">
      <rect width="520" height="290" fill="var(--cover-base, #efe4d2)" />
      <circle cx="443" cy="40" r="143" fill="var(--cover-raised, #e6d5b8)" />
      <text x="30" y="36" fill="var(--cover-accent, #6a5436)" fontSize="10" fontFamily="monospace" letterSpacing="2">AMAZON CLONE / FRONTEND STUDY</text>
      <text x="30" y="87" fill="var(--cover-text, #453c2d)" fontSize="30" fontFamily="Georgia, serif">Behind the cart.</text>
      <text x="30" y="110" fill="var(--cover-muted, #76654b)" fontSize="11" fontFamily="monospace">Plain JavaScript. Everyday interactions.</text>
      <g transform="translate(30 137)">
        <rect width="286" height="115" rx="5" fill="var(--cover-raised, #faf6ee)" stroke="var(--cover-border, #d3c4ab)" />
        <path d="M0 25H286M94 25V115M190 25V115" stroke="var(--cover-border, #ded3c0)" />
        <text x="13" y="17" fill="var(--cover-muted, #75634a)" fontSize="9" fontFamily="monospace">CATALOGUE / CART / CHECKOUT</text>
        <path d="M28 48L39 40H55L66 48L59 63L55 60V83H39V60L35 63Z" fill="var(--cover-product-sage, #7d9583)" />
        <path d="M127 58C127 37 158 37 158 58M127 57V76M158 57V76" fill="none" stroke="var(--cover-product-teal, #586c6a)" strokeWidth="8" />
        <path d="M218 48H253V79H218ZM253 53H263V72H253" fill="none" stroke="var(--cover-accent, #bd8952)" strokeWidth="4" />
        {[26, 122, 218].map(x => <rect key={x} x={x} y="96" width="43" height="5" rx="2" fill="var(--cover-muted, #d7c3a0)" />)}
      </g>
      <g transform="translate(346 141)">
        <path d="M0 24L61 0L116 25L57 50Z" fill="var(--cover-box-top, #d3af76)" />
        <path d="M0 24L57 50V113L0 86Z" fill="var(--cover-box-side, #bd965f)" />
        <path d="M57 50L116 25V86L57 113Z" fill="var(--cover-box-front, #dabc8b)" />
        <path d="M25 14L84 39V61L96 56V34L38 9Z" fill="var(--cover-accent, #f1dfb9)" />
        <path d="M15 57L40 68M15 67L32 75" stroke="var(--cover-accent, #80613c)" strokeWidth="3" />
      </g>
    </svg>}
    <span className="visual-caption">{id === 'moaoa' || id === 'shooter' || id === 'amazon' ? 'PROJECT ILLUSTRATION' : 'INTERFACE CONCEPT'}</span>
  </div>
}
