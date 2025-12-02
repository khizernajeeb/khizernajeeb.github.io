export interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  link?: string
  image?: string
}

export interface Skill {
  name: string
  category: string
}

export interface NavLink {
  name: string
  href: string
}

