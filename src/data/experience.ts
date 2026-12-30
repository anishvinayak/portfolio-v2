
export type Experience = {
  id: string
  company: string
  role: string
  location: string
  startDate: string
  endDate: string
  highlights: string[]
  logo?: string
  logoClass?: string
  logoNodeClass?: string
}

export const experience: Experience[] = [
  {
    id: 'softwizz',
    company: 'Softwizz',
    role: 'Web Development Intern (Training Internship)',
    location: 'India',
    startDate: '[June, 2026]',
    endDate: '[August, 2026]',
    logo: '../public/images/softwizz.png',
    
highlights: [
  'Gained practical experience in web development through hands-on training and development tasks.',
  'Worked with frontend and backend development concepts, including building web interfaces and understanding application workflows.',
  'Strengthened understanding of JavaScript, web technologies, debugging, and problem-solving.',
  'Practiced writing structured code and understanding the development lifecycle of web applications.',
],

  },
]
