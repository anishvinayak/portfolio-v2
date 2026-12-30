
export type SkillGroup = {
  category: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    skills: [
      'JavaScript',
      'TypeScript',
      'SQL',
      'Python',
    ],
  },
  {
    category: 'Backend Development',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'API Design',
      'Authentication',
      'JWT',
      'Webhooks',
    ],
  },
  {
    category: 'Databases & Caching',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'Prisma',
      'Redis',
      'Database Design',
      'SQL Queries',
    ],
  },
  {
    category: 'Frontend Development',
    skills: [
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'HTML',
      'CSS',
    ],
  },
  {
    category: 'Tools & Infrastructure',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'Nginx',
      'BullMQ',
      'Postman',
      'Bun',
    ],
  },
  {
    category: 'AI Integration',
    skills: [
      'LLM Integration',
      'GitHub API',
      'AI Code Review',
    ],
  },
]
