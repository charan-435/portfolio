export const profile = {
  name: 'Charan',
  fullName: 'Charan Sree Teja M',
  github: 'https://github.com/charan-435',
  linkedin: 'https://www.linkedin.com/in/charan435',
  email: 'charanm435@gmail.com',
}

export type ProjectId = 'echo' | 'phones' | 'fraud' | 'meeting' | 'airquality' | 'automl' | 'gradeops' | 'phishguard' | 'cinematic' | 'moaoa' | 'shooter' | 'amazon'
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
  focus?: string
  note?: string
}

export const projects: Project[] = [
  {
    id: 'meeting', title: 'AI Meeting Assistant', category: 'AI & Machine Learning',
    label: 'SPEECH / GROUNDED LLM PIPELINES',
    focus: 'Speaker diarization · transcript refinement · structured outputs',
    description: 'Turns recordings into speaker-labelled transcripts, decisions, and action items. Reviewers can compare the original transcript with the edited version and see where an owner or deadline is missing.',
    technologies: ['Python', 'Deepgram', 'Groq', 'Streamlit'],
    github: 'https://github.com/Adith-Sree/AI-Meeting-Assistant',
    demo: 'https://ai-meeting-assistant-hzp6gbfpbug6t6pxi2caep.streamlit.app/',
    note: 'Inter-IIT ML Bootcamp / Team Paradise / with Adith-Sree',
  },
  {
    id: 'airquality', title: 'Air Quality Forecasting', category: 'AI & Machine Learning',
    label: 'TIME SERIES / WAVECATBOOST',
    focus: 'Wavelet decomposition · temporal evaluation · prediction intervals',
    description: 'Forecasts pollutant levels up to 24 hours ahead using wavelets and CatBoost. The study compares models on CPCB and Shillong data and explores how weather inputs affect the results.',
    technologies: ['R', 'CatBoost', 'Wavelets'],
    github: `${profile.github}/Forecasting-Air-Quality-Data`,
    note: 'Applied Time Series Analysis / group project',
    details: [
      'Based on Borah et al., A Novel Hybrid Approach for Efficiently Forecasting Air Quality Data. WaveCatBoost models wavelet components separately and combines their forecasts.',
      'The cleaned CPCB experiment uses chronological training, validation, and test splits, with 24 input lags and a 24-hour forecast horizon.',
      'Compares forecasts using MAE, RMSE, and MASE. Separate studies explore weather inputs, multivariate models, and prediction-interval coverage.',
      'Includes saved results, reproducible R pipelines, a project report, and an app for exploring the method. Historical recursive results and rolling one-step evaluations use different protocols.',
    ],
  },
  {
    id: 'echo', title: 'EchoLab', category: 'Experiments',
    label: 'SIGNAL PROCESSING / INTERACTIVE AUDIO',
    description: 'Would you hear a lecture more clearly by moving seats or treating the room? EchoLab lets you listen to simulated classrooms and compare the same speech across 180 impulse responses.',
    technologies: ['JavaScript', 'Python', 'Audio simulation'],
    github: `${profile.github}/EchoLab`,
    demo: 'https://charan-435.github.io/EchoLab/',
    note: 'DA3021 / classroom acoustics project',
  },
  {
    id: 'phones', title: 'One Person, Many Phones', category: 'AI & Machine Learning',
    label: 'FRAUD DETECTION / LINK ANALYSIS',
    description: 'An offline prototype that scores synthetic loan applications in arrival order and groups connected applications for human review. The detector runs with the Python standard library.',
    technologies: ['Python', 'HTML', 'Link analysis'],
    github: `${profile.github}/One-Person-Many-Phones`,
    note: 'True Balance challenge / synthetic data only',
    details: [
      'The challenge asks how to identify related loan applications when the phone number changes.',
      'The command-line tool processes synthetic application records in time order and writes a score for each application.',
      'An HTML analyst view groups connected applications so a reviewer can inspect the links between them.',
      'The repository includes sample cases, automated tests and an evaluation script. Scores are for prototype review only.',
    ],
  },
  {
    id: 'moaoa', title: 'Brain Tumour Classification', category: 'AI & Machine Learning',
    label: 'COMPUTER VISION / RESEARCH IMPLEMENTATION',
    focus: 'Image preprocessing · feature selection · classification',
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
    id: 'fraud', title: 'Credit Card Fraud Detection', category: 'AI & Machine Learning',
    label: 'MODEL EVALUATION / DBSCAN',
    description: 'Do density clusters improve fraud detection? On a sampled dataset with 1% fraud, CatBoost using the original features scored 0.926 F1, ahead of the DBSCAN ensemble at 0.915.',
    technologies: ['Python', 'scikit-learn', 'CatBoost', 'DBSCAN'],
    github: `${profile.github}/Credit-card-fraud-detection-using-DBSCAN`,
    note: 'With Deshmane Lalit Santosh / single stratified split',
    details: [
      'The study samples a balanced credit-card dataset to create a test setting with 1% fraud prevalence.',
      'It compares numeric cluster identifiers and a binary noise flag against the original transaction features.',
      'CatBoost missed 10 fraud cases on this split. The ensemble with numeric DBSCAN identifiers missed 14.',
      'The experiment uses one stratified split and a fixed decision threshold. Results may vary across samples and deployment settings.',
    ],
  },
  {
    id: 'phishguard', title: 'PhishGuard', category: 'AI & Machine Learning',
    label: 'APPLIED ML / SECURITY',
    focus: 'URL features · threat intelligence · analyst workflows',
    description: 'A phishing-analysis system combining XGBoost URL classification, threat-intelligence lookups, and DNS / WHOIS checks, with a FastAPI backend, React analyst dashboard, and Chrome extension.',
    technologies: ['Python', 'XGBoost', 'FastAPI', 'React'],
    github: `${profile.github}/URL-Phishing-Detection`, preview: true,
  },
  {
    id: 'gradeops', title: 'GradeOps', category: 'AI & Machine Learning',
    label: 'LLM WORKFLOWS / HUMAN-IN-THE-LOOP',
    focus: 'Workflow orchestration · rubric matching · human review',
    description: 'An AI-assisted grading workflow that connects PDF parsing, rubric matching, and multi-agent evaluation, keeping educators in control with human-in-the-loop review.',
    technologies: ['LangGraph', 'FastAPI', 'Supabase'],
    github: `${profile.github}/gradeOps`, preview: true, note: 'Collaborative project / fork',
  },
  {
    id: 'automl', title: 'AutoML', category: 'AI & Machine Learning',
    label: 'AUTOMATED MACHINE LEARNING',
    focus: 'Preprocessing · model comparison · inference',
    description: 'An end-to-end machine learning workspace that turns datasets into trained models, with automated preprocessing, visual exploration, and real-time predictions.',
    technologies: ['React', 'FastAPI', 'scikit-learn'],
    github: `${profile.github}/Auto-ML`, demo: 'https://automl-one.vercel.app',
    note: 'Collaborative project / fork',
  },
  {
    id: 'cinematic', title: 'Cinematic Lens', category: 'Full-Stack',
    label: 'THE STORIES BEHIND THE SCREEN',
    description: 'A movie analytics platform for exploring box-office trends, building custom insights, and discovering the relationship between critical acclaim and commercial success.',
    technologies: ['PHP', 'MySQL', 'Chart.js'],
    github: `${profile.github}/Cinematic-Lens`, preview: true,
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

export const featuredProjects = projects.filter(({ id }) => ['meeting', 'airquality', 'echo', 'moaoa'].includes(id))

export const skills = [
  { number: '03', title: 'Models & experiments', label: 'AI & MACHINE LEARNING', description: 'From time-series research to speech and language-model workflows.', items: ['PyTorch', 'scikit-learn', 'LangGraph', 'R / CatBoost', 'Deepgram / Groq', 'Pandas / NumPy'] },
  { number: '02', title: 'APIs & data systems', label: 'BACKEND & INFRASTRUCTURE', description: 'Building inference endpoints and storing application data.', items: ['Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'Docker', 'Git'] },
  { number: '01', title: 'Web applications', label: 'FRONTEND', description: 'Interactive dashboards, audio experiments and model demos.', items: ['React', 'TypeScript', 'JavaScript', 'Streamlit', 'Tailwind CSS', 'HTML & CSS'] },
]

export const timeline = [
  { period: 'COLLABORATION', title: 'From conversations to action items', role: 'Inter-IIT ML Bootcamp / Team Paradise', description: 'Built an AI Meeting Assistant with Adith-Sree, connecting speech recognition, transcript refinement, and structured meeting records through a Streamlit interface.' },
  { period: 'APPLIED RESEARCH', title: 'Learning from signals over time', role: 'Applied Time Series Analysis / group project', description: 'Studying air-quality forecasting with wavelet decomposition and CatBoost, with attention to data quality, temporal evaluation, and prediction intervals.' },
  { period: 'FOUNDATION', title: 'Learning by asking better questions', role: 'BTech / IIT Guwahati', description: 'Building a foundation in engineering while exploring metaheuristic optimization and medical image classification through research projects.' },
]
