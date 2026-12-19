import type { PortfolioData } from '../types/portfolio'

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Vivek Khairnar',
    role: 'Full Stack MERN Developer',
    headline: 'Vivek Khairnar — Full Stack MERN Developer',
    biography:
      'I am a Full Stack MERN Developer and Software Facilitator, currently working on UI/UX design.',
    email: 'vivekkhairnar99@gmail.com',
    github: 'https://github.com/VivekKhairnanr07',
    resumeUrl: `${import.meta.env.BASE_URL}Vivek_Khairnar_Resume.pdf`,
  },
  about: {
    introduction:
      'I’m a Full Stack MERN Developer and Software Facilitator. I’m currently working on UI/UX design.',
    journey:
      'I have less than a year of development experience. I’m focused on strengthening my foundations across the MERN stack and improving how I think about UI/UX.',
    currentRole:
      'I currently work as a Software Facilitator. I’m also working on UI/UX design.',
    interests: ['Full-stack development', 'AI-powered applications', 'System design'],
    careerGoals:
      'I want to grow as a full-stack developer, build applications that use AI thoughtfully, and get better at system design.',
  },
  skills: [
    {
      title: 'Frontend',
      skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'],
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      title: 'Database',
      skills: ['MongoDB'],
    },
    {
      title: 'Other',
      skills: ['Git', 'GitHub', 'AI integration', 'Problem solving'],
    },
  ],
}
