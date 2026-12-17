export const profile = {
  first: 'Mahrukh',
  last: 'Muzzamil',
  role: 'Founding Engineer',
  location: 'Lahore, Pakistan',
  email: 'mahrukhmuzzamil66@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mahrukh-muzzamil-0b51a2269/',
  github: 'https://github.com/MahrukhMuzzamil',
  cv: '/Mahrukh_Muzzamil_CV.pdf',
  summary:
    'Founding Engineer and full-stack software engineer who leads engineering and owns platforms end to end, from architecture and AWS infrastructure to CI/CD, production deployment and LLM observability. I ship Django and React apps with AI built in, and I like working closely with customers to take an idea from requirements all the way to rollout.',
}

export const rotatingWords = ['platforms', 'AI features', 'CI/CD pipelines', 'pretty interfaces', 'things people use']

export const stats = [
  { value: 500, suffix: '+', label: 'patients on one platform I unified from two siloed systems', color: 'bg-blush' },
  { value: 60, suffix: '%', label: 'less waiting at the clinic, thanks to a custom AI model I trained', color: 'bg-mint' },
  { value: 45, prefix: '~', suffix: '%', label: 'cut in hosting cost by moving services onto Cloudflare Tunnels', color: 'bg-lilac' },
  { value: 5000, suffix: '+', label: 'attendees at SOFTEC, where I headed graphic design', color: 'bg-butter' },
]

export const experience = [
  {
    role: 'Founding Engineer',
    company: 'The Prompt Group',
    place: 'Toronto, Canada · Remote',
    dates: 'Aug 2026 – Present',
    color: 'bg-blush',
    tape: 'bg-rose',
    current: true,
    points: [
      'Lead the engineering team and own the platform end to end, from system design and architecture to production.',
      'Manage AWS infrastructure and production deployments; built and maintain the CI/CD pipelines.',
      'Work across the full stack, backend and frontend.',
      'Own the Langfuse setup for LLM observability and tracing.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Orydex',
    place: 'Passau, Germany · Remote',
    dates: 'Oct 2025 – Sep 2026',
    color: 'bg-lilac',
    tape: 'bg-lav',
    points: [
      'Shipped several production Django + React apps end to end, cutting time-to-deploy by ~30%.',
      'Configured Cloudflare Tunnels to expose internal services publicly, cutting costs by ~45%.',
      'Integrated FastAPI AI inference endpoints into client-facing products.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Aesthetics Lab by Tibbi',
    place: 'Lahore, Pakistan · Onsite',
    dates: 'Feb 2025 – Oct 2025',
    color: 'bg-mint',
    tape: 'bg-sage',
    points: [
      'Unified 2 siloed systems into one platform serving 500+ active patients, ~25% less ops overhead.',
      'Trained a custom AI model that cut patient waiting time from ~25 to ~10 minutes.',
      'Deployed the whole platform on-premise, saving ~$800/month in AWS; replaced the old booking system and cut drop-off by ~35%.',
      'Built and deployed the company website and the cross-platform Flutter app used by real patients.',
    ],
  },
  {
    role: 'Machine Learning Engineer',
    company: 'Aesthetics Lab by Tibbi',
    place: 'Intern → Full-Time · Lahore',
    dates: 'Oct 2024 – Feb 2025',
    color: 'bg-peach',
    tape: 'bg-rose',
    points: [
      'Built Dermlytic (Flutter + TensorFlow), an AI skin analysis app with post-treatment image generation: 25%+ more bookings.',
      'Fine-tuned ML models on clinical datasets to production accuracy, delivered as my FYP alongside a real commercial launch.',
    ],
  },
  {
    role: 'React Native Intern',
    company: 'PureLogics',
    place: 'Lahore, Pakistan · Onsite',
    dates: 'Jun 2024 – Oct 2024',
    color: 'bg-sky',
    tape: 'bg-lav',
    points: [
      'Built a hospital appointment app in React Native: booking flows, doctor scheduling and patient management.',
      'Delivered it on time in a 4-month cycle.',
    ],
  },
  {
    role: 'Campus Ambassador',
    company: 'IDP Education',
    place: 'Lahore, Pakistan',
    dates: 'Jan 2024 – Mar 2024',
    color: 'bg-lilac',
    tape: 'bg-lav',
    points: ['Represented IDP Education on campus as a student ambassador.'],
  },
  {
    role: 'Software Engineering Intern',
    company: 'Questera Digital',
    place: 'Lahore, Pakistan · Hybrid',
    dates: 'Jun 2023 – Aug 2023',
    color: 'bg-butter',
    tape: 'bg-honey',
    points: ['Built an agricultural management system on the full MERN stack (MongoDB, Express, React, Node.js).'],
  },
  {
    role: 'Game Programming Intern',
    company: 'Mindstorm Studios',
    place: 'Lahore, Pakistan · Hybrid',
    dates: 'Jun 2023 – Aug 2023',
    color: 'bg-mint',
    tape: 'bg-sage',
    points: ['Hands-on game programming and interactive systems at one of Pakistan’s leading game studios.'],
  },
  {
    role: 'Online A Level Tutor',
    company: 'Tutor Expertz',
    place: 'Remote',
    dates: 'Dec 2022 – Present',
    color: 'bg-peach',
    tape: 'bg-rose',
    points: ['Teach A Level students across the Middle East, the USA and Canada, alongside my full-time engineering roles.'],
  },
]

// What changed at each company because I was there.
export const impact = [
  {
    company: 'The Prompt Group',
    role: 'Founding Engineer',
    dates: '2026 – now',
    color: 'bg-blush',
    metrics: [
      { value: '3', label: 'publishing integrations shipped: WordPress, Shopify and Sanity' },
      { value: '0', label: 'high-severity findings in the OWASP ZAP security scans' },
      { value: '100%', label: 'of LLM calls traced in Langfuse, with cost tracked per client' },
      { value: 'E2E', label: 'ownership of the platform, from architecture to production' },
    ],
    did: [
      'Lead the engineering team and set the architecture for the platform.',
      'Built and run the AWS infrastructure, CI/CD pipelines and production deploys.',
      'Built the AEO visibility platform: our team edits clients’ WordPress, Sanity and Shopify sites straight from the portal.',
      'Led SOC 2 work: AWS GuardDuty, encryption, secrets and password management, HTTPS and security reviews.',
      'Wired Sentry health alerts into each client’s Slack channel, so problems surface before clients notice.',
      'Set up Langfuse so every LLM call is traced, its prompt versioned and its cost tracked.',
    ],
  },
  {
    company: 'Orydex',
    role: 'Software Engineer',
    dates: '2025 – 2026',
    color: 'bg-lilac',
    metrics: [
      { value: '~30%', label: 'faster time-to-deploy across production Django + React apps' },
      { value: '~45%', label: 'lower hosting cost after moving services onto Cloudflare Tunnels' },
    ],
    did: [
      'Shipped several client apps end to end, from first commit to production.',
      'Plugged FastAPI AI inference endpoints into client-facing products.',
    ],
  },
  {
    company: 'Aesthetics Lab by Tibbi',
    role: 'Software Engineer · ML Engineer',
    dates: '2024 – 2025',
    color: 'bg-mint',
    metrics: [
      { value: '60%', label: 'shorter patient waits, from ~25 to ~10 minutes, with a custom AI model' },
      { value: '500+', label: 'active patients on one platform that used to be two siloed systems' },
      { value: '~$800', label: 'saved every month by moving the platform from AWS to on-premise' },
      { value: '25%+', label: 'more appointment bookings after launching Dermlytic' },
    ],
    did: [
      'Cut operations overhead by ~25% by merging two systems into one.',
      'Replaced the old booking system and reduced booking drop-off by ~35%.',
      'Built Dermlytic, an AI skin analysis app, and shipped it as a real product.',
      'Built the camera + AI wait-time tracker, with a real-time dashboard, and deployed it on the clinic’s own server.',
      'Built the clinic booking portal, kept in sync with the patients’ mobile app.',
      'Built and deployed the company website and the cross-platform Flutter app for patients.',
    ],
  },
  {
    company: 'PureLogics',
    role: 'React Native Intern',
    dates: '2024',
    color: 'bg-sky',
    metrics: [
      { value: '4 mo', label: 'from start to a delivered hospital booking app, on time' },
      { value: '3', label: 'core flows built: booking, doctor scheduling and patient management' },
    ],
    did: [
      'Built the React Native app that patients use to book hospital appointments.',
      'Owned the doctor-scheduling and patient-management screens.',
    ],
  },
  {
    company: 'Tutor Expertz',
    role: 'Online A Level Tutor',
    dates: '2022 – now',
    color: 'bg-peach',
    metrics: [
      { value: '4 yrs', label: 'of teaching, kept up alongside full-time engineering jobs' },
      { value: '3', label: 'regions taught: the Middle East, the USA and Canada' },
    ],
    did: ['Teach A Level students one to one, online, across three regions.'],
  },
  {
    company: 'Early internships',
    role: 'Questera Digital · Mindstorm Studios',
    dates: '2023',
    color: 'bg-butter',
    metrics: [
      { value: 'MERN', label: 'full-stack agricultural management system built at Questera Digital' },
      { value: 'Games', label: 'game programming and interactive systems at Mindstorm Studios' },
    ],
    did: [
      'Questera Digital: built an agricultural management system with MongoDB, Express, React and Node.js.',
      'Mindstorm Studios: worked on game programming and interactive systems at a leading Pakistani game studio.',
    ],
  },
]

export const projects = [
  {
    name: 'Dermlytic',
    kind: 'skin',
    blurb:
      'An AI skin analysis app I built for an aesthetics clinic. A patient takes a photo, the model reads their skin, and the app generates a preview of how it could look after treatment.',
    wins: ['25%+ more appointment bookings', 'Fine-tuned on clinical datasets', 'My FYP, shipped as a real product'],
    stack: ['Flutter', 'Dart', 'TensorFlow', 'Image generation'],
    color: 'bg-blush',
  },
  {
    name: 'AEO Platform',
    kind: 'aeo',
    blurb:
      'Helps brands show up in AI answers. Teams edit clients’ WordPress, Sanity and Shopify sites straight from our portal, while the platform keeps each client’s data and facts straight.',
    wins: ['3 CMS integrations live', 'SOC 2 controls + GuardDuty', 'Sentry alerts to client Slack'],
    stack: ['Django', 'React', 'Celery', 'PostgreSQL', 'AWS', 'Sentry'],
    color: 'bg-lilac',
  },
  {
    name: 'AI Researcher',
    kind: 'research',
    blurb:
      'A real-time AI research assistant with live log streaming over WebSockets, Celery task queues, Google OAuth + OTP 2FA and a Dependabot security pipeline.',
    wins: ['Live streaming logs', 'OAuth + 2FA built in'],
    stack: ['Django', 'React', 'WebSockets', 'Celery', 'OAuth', 'FastAPI'],
    color: 'bg-mint',
  },
  {
    name: 'Patient Wait-Time Tracker',
    kind: 'waiting',
    blurb:
      'Cameras in the clinic feed custom AI models that track the queue and predict each patient’s wait, with a real-time dashboard for staff. I set up the client’s own server and deployed it there.',
    wins: ['Waits cut from ~25 to ~10 minutes', 'Zero recurring cloud cost, fully on-premise'],
    stack: ['Django', 'React', 'AI model training', 'On-premise'],
    color: 'bg-sky',
  },
  {
    name: 'Clinic Booking Portal',
    kind: 'booking',
    blurb:
      'A booking portal for clinics, kept in sync with the patients’ mobile app. It handles client bookings, doctor registration and appointment allotment, and replaced the old system with more features at lower cost.',
    wins: ['~35% less booking drop-off', 'Web and mobile on one schedule'],
    stack: ['Flutter', 'Django', 'REST APIs'],
    color: 'bg-peach',
  },
  {
    name: 'Justice Online',
    kind: 'justice',
    blurb:
      'Connects people with the right lawyer. Clients find lawyers and follow their cases; lawyers manage cases, payments and notifications. Published to the client’s App Store and Play Store accounts.',
    wins: ['Live on the App Store and Play Store', 'Lawyer and client apps in one'],
    stack: ['Flutter', 'Riverpod', 'Firebase', 'Firestore'],
    color: 'bg-butter',
  },
  {
    name: 'FBR Invoicing Platform',
    kind: 'invoice',
    blurb:
      'Creates tax invoices and reports them to the Federal Board of Revenue’s digital invoicing system, so businesses stay compliant without the manual paperwork.',
    wins: ['FBR-compliant e-invoices', 'No manual tax paperwork'],
    stack: ['Django', 'React', 'FBR API'],
    color: 'bg-mint',
  },
  {
    name: 'Digital Pathology Platform',
    kind: 'pathology',
    blurb:
      'The client’s first-ever digital slide workflow. Whole-slide images streamed with OpenSlide, AI inference over FastAPI, stored on self-hosted Minio.',
    wins: ['~50% faster review turnaround', '~$800/month saved vs AWS S3'],
    stack: ['Django', 'React', 'Docker', 'Minio', 'OpenSlide', 'FastAPI'],
    color: 'bg-lilac',
  },
]

// Security and compliance work across clients.
export const compliance = ['SOC 2', 'HIPAA', 'AWS GuardDuty', 'Encryption', 'Secrets & password management', 'CI/CD', 'Sentry health alerts → client Slack']

export const skillGroups = [
  { title: 'Languages', color: 'bg-blush', items: ['Python', 'JavaScript', 'Dart', 'Java'] },
  { title: 'Security & Compliance', color: 'bg-peach', items: ['SOC 2', 'HIPAA', 'AWS GuardDuty', 'Encryption', 'Secrets management', 'Sentry alerts'] },
  { title: 'Frameworks', color: 'bg-lilac', items: ['Django', 'React', 'React Native', 'Flutter', 'FastAPI', 'Node.js'] },
  { title: 'Cloud & DevOps', color: 'bg-sky', items: ['AWS EC2', 'AWS S3', 'Docker', 'CI/CD', 'Nginx', 'Cloudflare Tunnel', 'Render', 'Minio'] },
  { title: 'AI / ML', color: 'bg-mint', items: ['Langfuse', 'LLM observability', 'AI model integration', 'TensorFlow', 'scikit-learn', 'OpenCV'] },
  { title: 'Tools & Data', color: 'bg-butter', items: ['PostgreSQL', 'Redis', 'Celery', 'WebSockets', 'REST APIs', 'OAuth', '2FA (OTP)', 'Git', 'OpenSlide'] },
]

export const achievements = [
  { icon: 'medal', title: 'Runner-up', sub: 'Software Project Competition · SOFTEC ’25', detail: 'Placed second in the Software Project Competition at SOFTEC 2025.', color: 'bg-blush' },
  { icon: 'trophy', title: 'GDC Winner', sub: 'Graphic Design Competition · SOFTEC ’23', detail: 'Won the Graphic Design Competition (GDC) at SOFTEC 2023.', color: 'bg-butter' },
  { icon: 'pen', title: 'Logo Winner', sub: 'Logo Designing Competition · SOFTEC ’22', detail: 'Won the Logo Designing Competition at SOFTEC 2022.', color: 'bg-mint' },
  { icon: 'crown', title: 'Exceptional Deputy Head', sub: 'SOFTEC', detail: 'Recognised as an Exceptional Deputy Head at SOFTEC.', color: 'bg-lilac' },
  { icon: 'star', title: 'High Achiever', sub: 'A Levels Award', detail: 'A Levels High Achiever Award at Garrison Academy Multan.', color: 'bg-sky' },
  { icon: 'palette', title: 'Head of Graphics', sub: 'SOFTEC & FSDS', detail: 'Led the visual identity for SOFTEC, an event with 5,000+ attendees, and for FSDS.', color: 'bg-lilac' },
  { icon: 'crown', title: 'Director of Graphics', sub: 'AICP', detail: 'Directed all graphics and visual design for AICP.', color: 'bg-peach' },
  { icon: 'heart', title: 'Lead Designer', sub: 'Team Let’s Help', detail: 'Led graphic design for Team Let’s Help.', color: 'bg-blush' },
]

export const education = [
  { school: 'FAST NUCES Lahore', degree: 'Bachelor of Software Engineering', dates: '2021 – 2025', color: 'bg-lilac', note: 'FYP: Dermlytic ♡' },
  { school: 'Garrison Academy Multan', degree: 'GCE A Levels', dates: '2019 – 2021', color: 'bg-mint', note: 'High Achiever Award ☆' },
]
