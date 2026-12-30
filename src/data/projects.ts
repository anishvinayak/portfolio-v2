
export type ProjectLinks = {
  live?: string
  github?: string
  githubApp?: string
  showcase?: string
}

export type ProjectMedia = {
  cover: string
  screenshots: string[]
  demoVideo?: string
}

export type Project = {
  id: string
  title: string
  description: string
  highlights: string[]
  tech: string[]
  links: ProjectLinks
  media: ProjectMedia
  featured: boolean
}

const projectBase = '/assets/projects'

export const projects: Project[] = [
  // {
  //   id: 'review-pilot',
  //   title: 'ReviewPilot',
  //   description:
  //     'An AI-powered GitHub code review platform that analyzes pull requests and helps developers identify potential bugs, code quality issues, and maintainability improvements.',
  //   highlights: [
  //     'Building GitHub App integration with webhook-based pull request event processing.',
  //     'Developing an automated review pipeline using TypeScript, Node.js, LLM integration, and structured validation.',
  //     'Focused on delivering actionable code review feedback rather than overwhelming developers with unnecessary comments.',
  //   ],
  //   tech: [
  //     'Node.js',
  //     'TypeScript',
  //     'GitHub API',
  //     'Webhooks',
  //     'LLM',
  //     'Zod',
  //   ],
  //   links: {},
  //   media: {
  //     cover: `${projectBase}/review-pilot/screenshots/604722390-0f6223d2-eae3-4cb1-b95b-89559e605bcd.png`,
  //     screenshots: [
  //       `${projectBase}/review-pilot/screenshots/604722390-0f6223d2-eae3-4cb1-b95b-89559e605bcd.png`,
  //       `${projectBase}/review-pilot/screenshots/2.png`,
  //       `${projectBase}/review-pilot/screenshots/3.png`,
  //     ],
  //   },
  //   featured: true,
  // },
  {
    id: 'snaplink',
    title: 'SnapLink',
    description:
      'A URL shortening platform with fast redirects, Redis caching, rate limiting, and asynchronous click analytics.',
    highlights: [
      'Built URL shortening and redirection APIs using Next.js, TypeScript, and Prisma.',
      'Implemented Redis caching and rate limiting to improve API performance.',
      'Designed asynchronous click analytics processing using BullMQ and Redis.',
      'Used PostgreSQL, Docker, and Nginx in a multi-service development setup.',
    ],
    tech: [
      'Next.js',
      'TypeScript',
      'Bun',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'BullMQ',
      'Docker',
    ],
    links: {
      live: 'https://snaplink-url.vercel.app',
      github:'https://github.com/anishvinayak/snaplink'
    },
    media: {
      cover: `${projectBase}/snaplink/cover.svg`,
      screenshots: [`./public/images/snaplink.png`],
    },
    featured: true,
  },
  {
    id: 'apiflow',
    title: 'Apiflow',
    description:
      'An API management platform providing API key authentication, gateway functionality, Redis caching, and usage analytics.',
    highlights: [
      'Built API key-based authentication and API request handling.',
      'Implemented Redis caching to improve API response performance.',
      'Integrated PostgreSQL with Prisma for persistent data management.',
      'Developed usage analytics to monitor API consumption.',
    ],
    tech: [
      'Next.js',
      'TypeScript',
      'Bun',
      'PostgreSQL',
      'Prisma',
      'Redis',
    ],
    links: {
      live: 'https://apiflow-dev.vercel.app',
       github:'https://github.com/anishvinayak/apiflow'
    },
    media: {
      cover: `${projectBase}/apiflow/cover.svg`,
      screenshots: [ `./public/images/apiflow.png`],
    },
    featured: true,
  },
  {
    id: 'flowledger',
    title: 'FlowLedger',
    description:
      'A personal finance management application for tracking expenses, organizing transactions, and managing budgets.',
    highlights: [
      'Implemented transaction management and expense categorization.',
      'Built budget management functionality for tracking spending.',
      'Integrated authentication and PostgreSQL database persistence using Prisma.',
      'Added a guest account experience for application demonstrations.',
    ],
    tech: [
      'Next.js',
      'TypeScript',
      'Bun',
      'PostgreSQL',
      'Prisma',
      'NextAuth',
    ],
    links: {
      live: 'https://flowledger-dev.vercel.app',
       github:'https://github.com/anishvinayak/flowledger'
    },
    media: {
      cover: `${projectBase}/flowledger/cover.svg`,
      screenshots:  [`./public/images/flowledger.png`],
    },
    featured: true,
  },
]
