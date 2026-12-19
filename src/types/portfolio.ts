export interface Profile {
  name: string
  role: string
  headline: string
  biography: string
  email: string
  github: string
  linkedin?: string
  resumeUrl?: string
}

export interface Project {
  id: string
  category: string
  title: string
  description: string
  stack: string[]
  keyFeatures: string[]
  liveUrl?: string
  sourceUrl?: string
  image?: string
  isPlaceholder?: boolean
}

export interface SkillGroup {
  title: string
  skills: string[]
}

export interface AboutContent {
  introduction: string
  journey: string
  currentRole: string
  interests: string[]
  careerGoals: string
}

export interface Experience {
  id: string
  role: string
  organization?: string
  location?: string
  startDate?: string
  endDate?: string
  responsibilities?: string[]
  achievements?: string[]
}

export interface Education {
  id: string
  course?: string
  institution?: string
  graduationYear?: string
  relevantCoursework?: string[]
}

export interface PortfolioData {
  profile: Profile
  about: AboutContent
  skills: SkillGroup[]
}
