import { ReactNode } from 'react'

export type TProjectStatus = 'completed' | 'in-progress' | 'archived'

export type TProjectOverview = {
  status: TProjectStatus
  role: string
  techStack: string[]
  highlights: string[]
  githubUrl?: string
}

export type TProject = {
  category: string
  title: string
  src: string
  description?: string
  demoUrl?: string
  overview?: TProjectOverview
  content?: ReactNode
  lock?: boolean
}
