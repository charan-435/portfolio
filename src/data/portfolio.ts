export const profile = {
  name: 'Charan',
  github: 'https://github.com/charan-435',
  linkedin: 'https://www.linkedin.com/in/charan435',
  email: 'charanm435@gmail.com',
}

export type ProjectId = 'automl' | 'gradeops' | 'phishguard' | 'cinematic'
export type Category = 'All work' | 'AI & Machine Learning' | 'Full-Stack'
export interface Project {
  id: ProjectId
  title: string
  category: Exclude<Category, 'All work'>
  label: string
  description: string
  technologies: string[]
  github: string
  demo?: string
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
    github: `${profile.github}/gradeOps`, note: 'Collaborative project / fork',
  },
  {
    id: 'phishguard', title: 'PhishGuard', category: 'AI & Machine Learning',
    label: 'A SAFER CLICK STARTS HERE',
    description: 'A phishing detection system combining machine learning, URL analysis, and threat intelligence. A browser extension and analyst dashboard bring the signals together.',
    technologies: ['Python', 'XGBoost', 'React'],
    github: `${profile.github}/URL-Phishing-Detection`,
  },
  {
    id: 'cinematic', title: 'Cinematic Lens', category: 'Full-Stack',
    label: 'THE STORIES BEHIND THE SCREEN',
    description: 'A movie analytics platform for exploring box-office trends, building custom insights, and discovering the relationship between critical acclaim and commercial success.',
    technologies: ['PHP', 'MySQL', 'Chart.js'],
    github: `${profile.github}/Cinematic-Lens`,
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
