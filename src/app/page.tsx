'use client'

import { Footer } from '@/components/layouts'

import {
  SectionAbout,
  SectionCertifications,
  SectionExperience,
  SectionHome,
  SectionProjects
} from '@/components/home'
import DynamicBackground from '@/components/layouts/dynamic-background'

export default function Home() {
  return (
    <div className=' w-full h-min min-h-full flex flex-col relative'>
      <DynamicBackground />

      <SectionHome />
      <SectionAbout />
      <SectionProjects />
      <SectionExperience />
      <SectionCertifications />
      <Footer />
    </div>
  )
}
