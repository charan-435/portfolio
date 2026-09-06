export const profile = {
  name: 'Charan',
  github: 'https://github.com/charan-435',
  linkedin: 'https://www.linkedin.com/in/charan435',
  email: 'charanm435@gmail.com',
}

export type ProjectId = 'automl' | 'gradeops' | 'phishguard' | 'cinematic' | 'moaoa' | 'shooter' | 'amazon'
export type Category = 'All work' | 'AI & Machine Learning' | 'Full-Stack' | 'Experiments'
export interface Project {
  id: ProjectId
  title: string
  category: Exclude<Category, 'All work'>
  label: string
  description: string
  technologies: string[]
  github: string
  demo?: string
  preview?: boolean
  details?: string[]
  note?: string
}

export const projects: Project[] = [
  {
    id: 'automl', title: 'AutoML', category: 'AI & Machine Learning',
    label: 'FROM RAW DATA TO REAL INSIGHT',
    description: 'An end-to-end machine learning workspace that turns datasets into trained models, with automated preprocessing, visual exploration, and real-time predictions.',
    technologies: ['React', 'FastAPI', 'scikit-learn'],
    github: `${profile.github}/Auto-ML`, demo: 'https://automl-one.vercel.app',
    note: 'Collaborative project / fork',
  },
  {
    id: 'gradeops', title: 'GradeOps', category: 'AI & Machine Learning',
    label: 'INTELLIGENT GRADING. HUMAN JUDGMENT.',
    description: 'An AI-assisted grading workflow that connects PDF parsing, rubric matching, and multi-agent evaluation, keeping educators in control with human-in-the-loop review.',
    technologies: ['LangGraph', 'FastAPI', 'Supabase'],
    github: `${profile.github}/gradeOps`, preview: true, note: 'Collaborative project / fork',
  },
  {
    id: 'phishguard', title: 'PhishGuard', category: 'AI & Machine Learning',
    label: 'A SAFER CLICK STARTS HERE',
    description: 'A phishing detection system combining machine learning, URL analysis, and threat intelligence. A browser extension and analyst dashboard bring the signals together.',
    technologies: ['Python', 'XGBoost', 'React'],
    github: `${profile.github}/URL-Phishing-Detection`, preview: true,
  },
  {
    id: 'cinematic', title: 'Cinematic Lens', category: 'Full-Stack',
    label: 'THE STORIES BEHIND THE SCREEN',
    description: 'A movie analytics platform for exploring box-office trends, building custom insights, and discovering the relationship between critical acclaim and commercial success.',
    technologies: ['PHP', 'MySQL', 'Chart.js'],
    github: `${profile.github}/Cinematic-Lens`, preview: true,
  },
  {
    id: 'moaoa', title: 'Brain Tumour Classification', category: 'AI & Machine Learning',
    label: 'EXPLORING MEDICAL IMAGE CLASSIFICATION',
    description: 'A research implementation exploring brain MRI classification through image preprocessing, Archimedes optimization, fused deep-learning features, and an LSTM classifier.',
    technologies: ['Python', 'PyTorch', 'OpenCV'],
    github: `${profile.github}/MOAOA-Brain-Tumour-Classification`,
    note: 'Research implementation / not a clinical tool',
    details: [
      'Implements a pipeline based on the MOAOA-FDL paper by B. Devanathan and M. Kamarasan, published in Multimedia Tools and Applications (2023).',
      'The documented pipeline includes contrast enhancement, skull stripping, augmentation, and Archimedes optimization with Shannon-entropy thresholding for segmentation.',
      'Combines MobileNet-V2 and EfficientNet-B0 features, applies entropy-based feature selection, and uses an LSTM classifier with Archimedes-based hyperparameter optimization.',
      'Uses a Kaggle brain MRI dataset with tumour and normal classes. This is an experimental research implementation, not a clinically validated diagnostic tool; no medical predictions run in this portfolio.',
    ],
  },
  {
    id: 'shooter', title: 'Space Shooter', category: 'Experiments',
    label: 'SMALL TERMINAL. BIG ORBIT.',
    description: 'A terminal-based spaceship shooter built with C++ and ncurses. Dodge enemy fire, track score and lives, and face increasing difficulty as the score grows.',
    technologies: ['C++', 'ncurses', 'Make'],
    github: `${profile.github}/Space-Shooter-Game`,
    details: [
      'A 2D terminal game using ncurses, with Linux requirements and Ubuntu listed as the tested platform in the README.',
      'Move left and right with the arrow keys, fire with the up arrow, pause with p, and restart after game over with r.',
      'Enemies fire bullets, and their speed and spawn rate increase with the score. Collision handling tracks hits, points, and player lives.',
      'The repository includes a Makefile for the native game. This portfolio provides project details, not a browser port or a playable demo.',
    ],
  },
  {
    id: 'amazon', title: 'Amazon Clone', category: 'Experiments',
    label: 'LEARNING THE LOGIC BEHIND THE CART',
    description: 'An Amazon-style frontend learning project using HTML, CSS, and JavaScript, with a product catalogue, a locally saved cart, and checkout summary calculations.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    github: `${profile.github}/Amazon-Clone`,
    note: 'Learning project / not affiliated with Amazon',
    details: [
      'Uses plain HTML pages, CSS stylesheets, and JavaScript modules rather than a frontend framework.',
      'Cart code supports adding and removing products, changing quantities, selecting delivery options, and saving cart state in localStorage.',
      'Checkout code calculates item totals, shipping, estimated tax, and an order summary. The repository also includes order and tracking page layouts.',
      'Presented as a frontend exercise, not a production storefront. No working payment processing, real order fulfilment, or Amazon affiliation is claimed.',
    ],
  },
]

export const skills = [
  { number: '01', title: 'Interfaces that feel right.', label: 'FRONTEND', description: 'Responsive, accessible experiences with a careful eye for the details.', items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML & CSS'] },
  { number: '02', title: 'Solid beneath the surface.', label: 'BACKEND & INFRASTRUCTURE', description: 'Clear APIs, thoughtfully modeled data, and systems built to grow.', items: ['Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'Docker', 'Git'] },
  { number: '03', title: 'Intelligence with purpose.', label: 'AI & MACHINE LEARNING', description: 'From experimentation to useful, human-centered applications.', items: ['PyTorch', 'scikit-learn', 'LangGraph', 'Pandas', 'NumPy', 'LLM pipelines'] },
]

export const timeline = [
  { period: 'NOW', title: 'Building human-centered AI', role: 'Independent & collaborative projects', description: 'Exploring agentic workflows with GradeOps, connecting language models with structured evaluation and meaningful human oversight.' },
  { period: '2026', title: 'From models to working products', role: 'Applied machine learning & full-stack development', description: 'Working across automated ML, phishing detection, and movie analytics. Bringing experiments out of notebooks and into usable interfaces.' },
  { period: 'FOUNDATION', title: 'Learning by asking better questions', role: 'BTech / IIT Guwahati', description: 'Building a foundation in engineering while exploring metaheuristic optimization and medical image classification through research projects.' },
]
