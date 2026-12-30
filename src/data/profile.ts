
export const profile = {
  name: 'Anish Vinayak',
  imagePath: '/images/anish.jpg',
  tagline: 'Backend Engineer building scalable APIs, reliable services, and full-stack applications.',
  availableForWork: true,
  email: 'anishkamboj08@gmail.com',
  about:
    'Backend-focused software developer pursuing a B.Sc. in Data Science. I build web applications and backend systems using Node.js, TypeScript, Express, Next.js, PostgreSQL, Redis, and Prisma. My projects include API management, URL shortening, financial tracking, and AI-powered GitHub code review. I enjoy solving backend engineering problems and building reliable, production-oriented software.',
  resumePath: '/resume/Anish_Vinayak_Resume.pdf',
  socials: {
    github: 'https://github.com/anishvinayak',
    linkedin:'https://linkedin.com/in/anishvinayak',
  },
} as const

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'awards', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
] as const
