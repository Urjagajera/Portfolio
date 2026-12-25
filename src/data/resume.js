// Resume content for the Portfolio > Browse folders. Source: Urja_Gajera_Resume_v4 (Oct 2026).
//
// SAMPLE CONTENT: anything wrapped in [[double brackets]] is a draft placeholder and images with `ph: true` are
// sample pictures. With MARK_PLACEHOLDERS = false they are hidden from visitors entirely; set it to true while
// editing to see them with a dashed yellow highlight.
export const MARK_PLACEHOLDERS = false;

export const RESUME_PDF = '/Urja_Gajera_Resume.pdf?v=2026-12-14';
export const CV_PDF = '/Urja_Gajera_CV.pdf?v=2026-12-14';

export const LINKS = {
  linkedin: 'https://linkedin.com/in/urja-gajera-a70aa631a',
  github: 'https://github.com/Urjagajera',
  githubUser: 'Urjagajera',
  codechef: 'https://www.codechef.com/users/urja07',
  codolio: 'https://codolio.com/profile/Urja12',
  codolioUser: 'Urja12',
};

export const FOLDERS = [
  { id: 'r-projects', label: 'Projects', open: true },
  { id: 'r-internship', label: 'Internship', open: true },
  { id: 'r-education', label: 'Education', open: true },
  { id: 'r-skills', label: 'Technical Skills', open: true },
  { id: 'r-leadership', label: 'Leadership', open: true },
  { id: 'r-hackathons', label: 'Hackathons', open: true },
  { id: 'r-achievements', label: 'Achievements', open: true },
  { id: 'r-certificates', label: 'Certificates', open: true },
  { id: 'r-additional', label: 'Additional Info', open: true },
  { id: 'r-contact', label: 'Summary & Contact', open: true },
  { id: 'r-playground', label: 'Playground', open: true },
];

export const SUMMARY = 'Computer Science student with a strong interest in full-stack web development and practical application of AI in real products. Comfortable across React, Next.js, Node.js, Flask and SQL databases, with experience taking projects from idea to working, deployed applications. Completed a software development internship at MCT IT Solutions, building the farmer, delivery partner and admin apps for a real agricultural supply-chain platform as part of a 4-person team, and has separately built and shipped individual full-stack projects on the side. Also active in hackathons, technical clubs and student leadership.';

// recruiter-facing summary: the hero impact strip and the 60-second view both read from these
export const HEADLINE = 'Full-stack & AI developer · B.Tech CSE, CHARUSAT (2024 - 2028)';
export const AVAILABILITY = 'Open to internships';
// [value, label in the 60-second view, short label for the hero strip]
export const IMPACT = [
  ['1300+', 'problems solved on CodeChef', 'CodeChef problems'],
  ['2nd', 'prize, CHAOS2COMMIT 2026', 'prize, CHAOS2COMMIT'],
  ['Intern', 'React & Node, MCT IT', 'React & Node'],
  ['Secretary', 'IEEE CHARUSAT Student Branch', 'IEEE Branch'],
  ['Elite', 'NPTEL, IIT Kanpur', 'NPTEL, IIT Kanpur'],
];

export const CONTACT = {
  phone: '+91 7984730725',
  email: 'urjagajera12@gmail.com',
  // contact-form delivery (formsubmit.co, no account). The first message triggers a one-time activation email
  // to the address above; after activating you can swap the address for the random alias FormSubmit gives you.
  form: 'https://formsubmit.co/ajax/urjagajera12@gmail.com',
};

const shot = (n, caption, ph = true) => ({ src: `/assets/resume/${n}.svg`, caption, ph });
const png = (n, caption) => ({ src: `/assets/resume/${n}.webp`, caption, ph: false });
const cert = (file, caption) => ({ src: `/assets/certs/${file}`, caption });

export const EDUCATION = {
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  period: 'July 2024 - May 2028',
  school: 'Charotar University of Science and Technology (CHARUSAT), CSPIT - Anand, India',
  cgpa: '7.88 / 10.00 (till Semester 4)',
  // kept for reference, not shown on the page
  sgpa: [['Semester 1', '7.74'], ['Semester 2', '7.50'], ['Semester 3', '7.63'], ['Semester 4', '8.14']],
};

export const INTERNSHIP = {
  role: 'Software Development Intern',
  company: 'MCT IT Solutions Pvt. Ltd.',
  period: '12 May 2026 - 12 June 2026',
  project: 'Company Project: EGE Agritech (agricultural supply-chain platform) | 4-member team | Ahmedabad, Gujarat',
  stats: [['Farmer', 'mobile app + PWA'], ['Delivery', 'partner PWA'], ['Admin', 'user management + APIs'], ['4', 'member team']],
  points: [
    'Built the farmer mobile app in React Native (Expo) and moved it to a progressive web app (PWA), and built the delivery partner PWA for EGE Agritech, an agricultural supply-chain platform.',
    'Built the admin user management pages and the matching API endpoints for admin, inventory, logistics and delivery, with Express and Prisma.',
    'Fixed network issues in the worker app and resolved frontend audit, SEO and accessibility issues across the apps.',
  ],
  shots: [{ src: '/assets/certs/mct-internship.webp', caption: 'Internship completion letter, MCT IT Solutions' }],
  tech: 'React, React Native (Expo), TypeScript, Tailwind CSS, Node.js, Express, Prisma, MySQL, Socket.IO',
};

export const PROJECTS = [
  {
    name: 'Nirman',
    team: true, thumb: '/assets/thumbs/nirman.webp',
    subtitle: 'AI-Powered Solution Builder',
    badge: 'CHAOS2COMMIT 2026 - 2nd Prize',
    meta: '3-member team',
    pitch: 'Turns an idea into a working, deployed app: finds missing requirements, builds a solution blueprint, then generates, previews and deploys the code. Won 2nd prize at CHAOS2COMMIT.',
    paras: [
      'Nirman is an AI-powered solution builder that takes an idea from concept to a structured, working application. Instead of jumping directly into development, it understands the problem, identifies missing requirements, recommends solutions, creates a complete solution blueprint, and helps build, preview, and deploy the application.',
      'The platform combines AI-driven business analysis, architecture planning, technology recommendations, design generation, code generation, build validation, live preview, and deployment into one workflow.',
    ],
    role: 'I was one of 2 full-stack developers in a 3-member team. I developed the React, TypeScript, Vite and Tailwind CSS frontend, including the full landing page, use case and ER diagrams, an interactive graph with node details, an editable solution blueprint and multilingual support. I also wrote the system prompts, built chat isolation, implemented RAG and chained the AI models into one pipeline for faster execution.',
    metrics: [['8', 'stages, idea to deploy'], ['3', 'LLM providers'], ['2nd', 'prize, CHAOS2COMMIT']],
    diagram: { src: '/assets/resume/nirman-how-it-works.webp', caption: 'How Nirman works', whole: true },
    shots: [png('nirman-1', 'Nirman workspaces dashboard'), png('nirman-2', 'CampusBridge — a generated app'), png('photo-nirman-prize', 'Receiving the 2nd prize at CHAOS2COMMIT')],
    tech: 'React, TypeScript, Vite, Tailwind CSS, Python, FastAPI, PostgreSQL, SQLAlchemy, Pydantic, Alembic, JWT, Docker, Groq, Google Gemini, OpenRouter',
    video: { src: '/assets/resume/nirman-product-demo.mp4', poster: '/assets/resume/nirman-product-demo-poster.webp', caption: 'Product demo: idea to deployed app, end to end', controls: true, ratio: '1280 / 680' },
    achievement: '2nd Prize at CHAOS2COMMIT 2026, organized by Futurrizon Technologies Pvt. Ltd., Ahmedabad.',
  },
  {
    name: 'CourtCall',
    team: true, thumb: '/assets/thumbs/courtcall.webp',
    subtitle: 'Real-time Courtroom Communication',
    badge: 'Nexconn Build Challenge 2026',
    meta: 'Team of 4 | Live',
    pitch: 'eCourts tells you which day; CourtCall tells you how far the court has reached. A junior taps one button in court, every firm sharing that courtroom sees it within a second, and each client is alerted about their own case.',
    role: 'I built most of CourtCall: the React app for all five roles, the Express API and its update rules, the Nexconn integration, client links, briefings and translation. My teammate Khushi Undhad added staff alerts and phone-layout fixes.',
    points: [
      'One-tap courtroom reporting for juniors: Now hearing, Passed over, Recalled, Adjourned, Break, Not sitting, Court risen, with a 10-second undo.',
      'Progress you can trust: every update carries the version it builds on, so a late or conflicting tap is refused (409) instead of overwriting newer progress; big jumps need confirmation and quiet rooms are marked stale.',
      'One shared room per courtroom across competing law firms, while each firm sees only its own cases, clients and chat; case teams decide who inside a firm sees what, enforced on the server.',
      'Clients need no app or password: a private WhatsApp link (only a hash of the token is stored, and it locks to their phone) shows Now vs Your item, with alerts at 10, 5 and 2 away, being heard and adjourned.',
      'On the hearing day the client’s phone “rings” between 9 and 10 am and reads a briefing aloud in English, Hindi or Gujarati; the whole app works in all three, and chat translates itself between them.',
      'Every live part runs on the Nexconn Chat SDK and Server API: measured 0.5–1.0 s from a junior’s tap to screens in other firms. Tested with 213 end-to-end API checks and 29 unit tests; installable as a phone app.',
    ],
    metrics: [['0.5–1 s', 'tap to every firm’s screen'], ['3', 'languages, incl. Hindi & Gujarati'], ['213', 'end-to-end checks'], ['5', 'user roles']],
    diagram: { src: '/assets/resume/courtcall-how-it-works.webp', caption: 'How CourtCall works', whole: true },
    // the narrated submission film (real lawyers and a real client; emails and phone numbers blurred)
    video: { src: '/assets/resume/courtcall-film.mp4', poster: '/assets/resume/courtcall-film-poster.webp', caption: 'The Nexconn Build Challenge film: the problem, every role signing in, the client’s WhatsApp link, the 9 am briefing, a live shared courtroom and chat (6 min, with voice)', film: true, filmLength: '6 min · with voice' },
    tech: 'React 19, TypeScript, Vite, Tailwind CSS, Node.js, Express, Zod, PostgreSQL (Supabase), Drizzle ORM, Nexconn Chat SDK & Server API, Web Push, PWA, Vercel',
    repo: 'https://github.com/Urjagajera/CourtCall',
    live: 'https://courtcall-kappa.vercel.app',
  },
  {
    name: 'SchemeSetu',
    thumb: '/assets/thumbs/schemesetu.webp',
    subtitle: 'Government Scheme Discovery Platform',
    badge: '2026',
    meta: 'Individual | Deployed',
    pitch: 'Helps citizens find the central and state government schemes they qualify for: 4,722 real schemes, eligibility filters, and English, Hindi and Gujarati.',
    points: [
      'Built a pan-India scheme discovery platform that organises 4,722 real central and state government schemes across all 36 states and union territories.',
      'Added multi-criteria eligibility filtering (state, age, gender, social category, occupation and family income) so people see only schemes they could qualify for.',
      'Made the whole site trilingual (English, Hindi and Gujarati), with scheme content translated through an LLM pipeline.',
      'Wrote a CSV ingestion pipeline that validates and repairs every scheme record, plus a weekly GitHub Actions job that pulls newly published schemes from myScheme into the database.',
      'Covered the frontend and backend with 1,100+ automated tests run in CI on every push.',
    ],
    metrics: [['4,722', 'government schemes'], ['36', 'states & UTs'], ['3', 'languages'], ['1,100+', 'automated tests']],
    diagram: { src: '/assets/resume/schemesetu-how-it-works.webp', caption: 'How SchemeSetu works', whole: true },
    video: { src: '/assets/resume/schemesetu-demo.mp4', poster: '/assets/resume/schemesetu-demo-poster.webp', caption: 'Search, eligibility filters, scheme details and the Gujarati version', controls: true },
    tech: 'React 19, TypeScript, Vite, Tailwind CSS, Node.js, Express, PostgreSQL, Prisma, Groq, GitHub Actions',
    repo: 'https://github.com/Urjagajera/SchemeSetu',
    live: 'https://schemesetu-chi.vercel.app',
  },
  {
    name: 'Shruti',
    thumb: '/assets/thumbs/shruti.webp',
    subtitle: 'Photos of a book, turned into a book that reads itself aloud',
    badge: '2026',
    meta: 'Individual | Installable app (PWA)',
    pitch: 'Photograph the pages of any book and Shruti turns them into a digital book that reads aloud with every spoken word highlighted; tap a word for its meaning in English, Hindi or Gujarati. Works offline.',
    points: [
      'Turns photos (or a PDF) of real book pages into a styled digital book: crop each page, and Google Gemini reads the text word for word; offline, in-browser Tesseract.js OCR takes over and asks you to check it.',
      'Read-along: the page is read aloud while each spoken word is highlighted, with natural Gemini voices (2 female, 2 male) cached on the device, speeds from 0.5× to 2× and automatic page turning.',
      'Tap any word for its English meaning plus a Hindi or Gujarati translation, save it to “My words” and practise with flashcards; bookmarks, highlights, notes and full-book search.',
      'Offline-first: the whole library (books, page photos, covers, notes, progress) lives in IndexedDB via Dexie, and the app installs on a phone or iPad as a PWA.',
      'Optional sync to my own Neon PostgreSQL through Vercel serverless functions keeps a PC and an iPad in step: changes queue offline, the newest edit wins, and reading progress and time merge sensibly.',
      'Reading habits built in: a daily goal, streaks, a 7-day chart and shelves (Currently reading, Next up, Finished); the Gemini key stays on the server and never reaches the browser.',
    ],
    metrics: [['2', 'ways to read text: Gemini + in-browser OCR'], ['3', 'languages for meanings'], ['100%', 'works offline'], ['4', 'natural voices']],
    shots: [png('shruti-1', 'Home: continue reading, your books and the reading schedule'), png('shruti-2', 'Reader: the page read aloud, word by word'), png('shruti-3', 'Tap a word: meaning, translation, save it'), png('shruti-4', 'Library shelves')],
    diagram: { src: '/assets/resume/shruti-how-it-works.webp', caption: 'How Shruti works', whole: true },
    tech: 'React, Vite, React Router, Dexie (IndexedDB), PWA (vite-plugin-pwa), Tesseract.js, PDF.js, Google Gemini (OCR + text-to-speech), Vercel serverless functions, Neon PostgreSQL, Web Speech API, Open Library API',
    repo: 'https://github.com/Urjagajera/Shruti',
  },
  {
    name: 'CrackIt',
    cover: '#f6c9ce', // no screenshots yet: a plain title cover
    subtitle: 'AI Interview Coach',
    badge: '2026',
    meta: 'Individual',
    pitch: 'Upload a resume, match it against a job description, then practise voice mock interviews with an AI interviewer that scores answers and writes a report.',
    points: [
      'Built an AI interview coach: resume upload (PDF/DOCX), a detailed resume review, and job-description matching with tailoring advice.',
      'Mock interviews with AI-written questions that adapt to each answer, with voice answers transcribed by Whisper on Groq and a live speech preview.',
      'Grounded interview questions in the user’s own documents (project reports, specs, job descriptions) through RAG with a local embedding model.',
      'Each interview ends in a report: scores, per-question feedback, “what you could say”, answering-method guides like STAR, and a PDF download.',
      'FastAPI backend with SQLAlchemy and Alembic migrations on Supabase PostgreSQL, a React 19 frontend, and tests run in GitHub Actions on every push.',
    ],
    diagram: { src: '/assets/resume/crackit-how-it-works.webp', caption: 'How CrackIt works', whole: true },
    tech: 'React 19, TypeScript, Vite, Tailwind CSS, Python, FastAPI, SQLAlchemy, Alembic, PostgreSQL (Supabase), Groq, Whisper, sentence-transformers',
    // repo is private, so no link
  },
  {
    name: 'Strux',
    cover: '#cfe6e4', // no screenshots yet: a plain title cover
    subtitle: 'AI Productivity Operating System',
    badge: '2025/2026',
    meta: 'Individual | Completed | Deployed',
    pitch: 'One AI workspace for chat, tasks, notes, calendar and habits, with long-term memory and automatic task extraction. Built and deployed solo on Vercel.',
    points: [
      'Built a single AI-powered workspace that combines chat, tasks, notes, calendar, habit tracking and a focus timer, instead of switching between separate apps.',
      'Added two AI modes with long-term memory using Groq SDK, so the assistant can recall context from earlier conversations.',
      'Built an autonomous background AI feature that reads a conversation and automatically pulls out action items as tasks.',
      'Designed 9 dashboard modules including a Pomodoro focus timer, a 365-day habit tracker and weekly AI-generated reports backed by a 10-table database.',
      'Handled the entire build individually: Next.js 16/React 19 frontend, Supabase PostgreSQL database, Google OAuth login via NextAuth, and deployment on Vercel.',
    ],
    metrics: [['9', 'dashboard modules'], ['10', 'table database'], ['2', 'AI modes with memory'], ['365', 'day habit tracker']],
    tech: 'Next.js 16, React 19, TypeScript, Tailwind CSS, Supabase (PostgreSQL), NextAuth, Groq SDK',
    repo: 'https://github.com/Urjagajera/Strux',
    diagram: { src: '/assets/resume/strux-how-it-works.webp', caption: 'How Strux works', whole: true },
  },
  {
    name: 'NutriFit',
    thumb: '/assets/thumbs/nutrifit.webp',
    subtitle: 'Fitness & Nutrition Management Platform',
    badge: '2025',
    meta: 'Individual | Completed',
    pitch: 'Flask platform that generates diet and workout plans from each user’s BMI and BMR, with user and admin roles and progress dashboards.',
    points: [
      'Built a full-stack fitness and nutrition management platform in Flask where admins (dietitians) manage and assign personalized diet plans, workout links, and health recommendations.',
      'Designed dedicated User and Admin roles with secure authentication, password hashing, and CSRF protection using Flask-WTF.',
      'Implemented daily water and weight tracking dashboards with Chart.js visualizations so users can monitor progress against assigned plans.',
      'Structured the app across 12 - 15 pages and 6 database tables, covering health assessments, plan management, and administrative tracking.',
      'Used SQLAlchemy for database operations and handled secure file uploads for user health data.',
    ],
    metrics: [['12-15', 'pages'], ['6', 'database tables'], ['2', 'user roles']],
    shots: [png('nutrifit-1', 'NutriFit landing page'), png('nutrifit-2', 'User dashboard — cockpit'), png('nutrifit-3', 'Admin panel — tracking & plans')],
    tech: 'Python, Flask, MySQL, SQLAlchemy, Flask-WTF, Chart.js, HTML, CSS',
    repo: 'https://github.com/Urjagajera/NutriFit',
    // recorded on a local copy with made-up members (no real user data)
    videos: [
      { label: 'Member side', src: '/assets/resume/nutrifit-user-demo.mp4', poster: '/assets/resume/nutrifit-user-demo-poster.webp', caption: 'Sign up, health quiz, personal dashboard and progress charts', controls: true },
      { label: 'Admin side', src: '/assets/resume/nutrifit-admin-demo.mp4', poster: '/assets/resume/nutrifit-admin-demo-poster.webp', caption: 'Member list, a member’s progress, assigning a diet plan and workout', controls: true },
    ],
    diagram: { src: '/assets/resume/nutrifit-how-it-works.webp', caption: 'How NutriFit works', whole: true },
  },
];

export const SKILLS = [
  ['Programming Languages', 'Python, TypeScript, JavaScript, SQL, Java, C++, C, HTML, CSS'],
  ['Frontend', 'React, Next.js, Vite, Tailwind CSS, installable offline apps (PWA)'],
  ['Backend', 'Node.js, Express.js, FastAPI, Flask, REST APIs, JWT authentication, Socket.IO'],
  ['Databases & ORMs', 'PostgreSQL, MySQL, Supabase, Prisma, Drizzle ORM, SQLAlchemy, pgvector'],
  ['AI / ML', 'Groq, Google Gemini, OpenRouter, LangChain, LangGraph, RAG, Whisper, sentence-transformers, OCR (Tesseract.js), prompt engineering'],
  ['Testing & DevOps', 'Pytest, Jest, Vitest, Playwright, Docker, GitHub Actions (CI/CD), Vercel'],
  ['Data', 'Pandas, Matplotlib, Chart.js, Jupyter Notebook, Google Colab, Kaggle'],
  ['Concepts & Tools', 'Object-Oriented Programming, Data Structures & Algorithms, Git, GitHub, Postman'],
];

export const LEADERSHIP = [
  {
    role: 'Secretary, IEEE CHARUSAT Student Branch',
    period: 'July 2025 - June 2026',
    points: [
      'Organized 5+ workshops and a general body meeting for 100+ members.',
      'Coordinated "Introduction to Network Sniffing: Hands-on with Wireshark" (July 2025).',
    ],
  },
  {
    role: 'Secretary, IEEE CHARUSAT WIE Affinity Group',
    period: 'March 2025 - July 2025',
    points: [
      'Volunteered at the STEM outreach event with the NSS unit at S. I. Patel D. Kanya Vidhyalay, Roon (August 2025).',
    ],
  },
];
// presenting Nirman live to the CHAOS2COMMIT 2026 judges (we won 2nd prize): shown on the Leadership page
export const LEADERSHIP_VIDEO = {
  src: '/assets/resume/nirman-presentation.mp4',
  poster: '/assets/resume/nirman-presentation-poster.webp',
  caption: 'Presenting Nirman live to the judges at CHAOS2COMMIT 2026 (2nd prize)',
};

// hosting the IEEE CHARUSAT General Body Meeting (Feb 2025): every chapter's executive team and ~150 students
export const LEADERSHIP_EVENT_VIDEO = {
  src: '/assets/resume/ieee-gbm.mp4',
  poster: '/assets/resume/ieee-gbm-poster.webp',
  caption: 'Hosting the IEEE CHARUSAT General Body Meeting, Feb 2025: every chapter and ~150 students, with games and ice-breakers',
  controls: true,
  ratio: '9 / 16',
};

export const LEADERSHIP_MEDIA = [
  cert('ieee-sb-secretary.webp', 'IEEE certificate: Secretary, Student Branch'),
  cert('ieee-wie-secretary.webp', 'IEEE certificate: Secretary, WIE Affinity Group'),
  cert('wireshark-workshop.webp', 'Wireshark workshop, IEEE CHARUSAT SB'),
  cert('ieee-stem.webp', 'STEM outreach, IEEE WIE x NSS'),
  cert('step-talk.webp', 'STEP Talk, IEEE CSPIT SB'),
];

export const HACKATHON_STATS = [['10+', 'hackathons'], ['15', 'events volunteered'], ['4', 'events organized'], ['2nd', 'prize at CHAOS2COMMIT']];

export const HACKATHONS = [
  {
    name: 'CHAOS2COMMIT 2026',
    by: 'Futurrizon Technologies Pvt. Ltd., Ahmedabad',
    project: 'Nirman, an AI-powered solution builder',
    role: 'One of 2 full-stack developers: built the React/TypeScript frontend (landing page, use case and ER diagrams, interactive graph, editable solution blueprint, multilingual support), wrote the system prompts, built chat isolation and implemented RAG in the AI pipeline.',
    result: '2nd Prize',
    media: [png('photo-nirman-prize', 'Receiving the 2nd prize'), cert('chaos2commit-winner.webp', 'CHAOS2COMMIT winner certificate')],
  },
  {
    name: 'Odoo x CHARUSAT Hackathon 2025',
    by: '24 hours, 2 March 2025 (my first hackathon)',
    project: 'TaxMate, a smart tax assistant for freelancers and small business owners: tracks income and expenses, suggests tax-saving tips and supports e-filing',
    role: 'API & Integration team: financial APIs, backend services, real-time data',
    result: 'Selected for the Project Development Round',
    stack: 'React.js, Node.js, Express.js, PostgreSQL, Python (AI/ML), Kaggle APIs',
    media: [cert('odoo-hackathon.webp', 'Odoo x CHARUSAT certificate')],
  },
  {
    name: 'MSBC Company Hackathon 2025',
    project: 'AI Meeting Analyzer',
    role: 'Frontend development: designed and built the UI pages',
    result: 'Finalist',
  },
  {
    name: 'Bharatiya Antariksh Hackathon 2026 (ISRO)',
    by: 'Presented by ISRO, powered by Hack2skill',
    result: 'Idea submitted',
    media: [cert('isro-bah-2026.webp', 'ISRO participation certificate')],
  },
  {
    name: 'We For She Hacker-ramp 2026',
    result: 'Participated',
  },
];

export const CODING_PROFILES = [['1300+', 'problems solved on CodeChef'], ['Diamond', 'Problem Solver badge']];

export const ACHIEVEMENTS = [
  { text: '2nd Prize at CHAOS2COMMIT 2026, organized by Futurrizon Technologies Pvt. Ltd., Ahmedabad (Nirman).', img: png('photo-nirman-prize', 'CHAOS2COMMIT 2nd prize') },
  { text: 'Solved 1300+ problems on CodeChef and earned the Problem Solver Diamond Badge, across C, C++, Java, Python and Web Development.', img: cert('codechef-diamond.jpg', 'CodeChef Problem Solver Diamond Badge') },
  { text: 'NPTEL Elite certification in Theory of Computation, IIT Kanpur (one of 754 candidates certified).', img: cert('nptel-toc.webp', 'NPTEL Elite: Theory of Computation') },
  { text: 'Won first place and the Dhyan Chand Trophy in the inter-institute basketball tournament at CHARUSAT.', img: cert('dhyan-chand-cup.webp', 'Major Dhyan Chand Cup, basketball champions') },
];

export const ADDITIONAL = [
  ['Languages', 'English, Hindi, Gujarati'],
  ['Interests', 'Sketching & Realistic Portrait Drawing, Sports & Fitness, Karate (Wado-kai, Purple Belt), Volunteering, Hackathons'],
];
