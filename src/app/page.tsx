'use client'

// import Graph from '@/components/home/section-skills'
// import { Footer, Navbar } from '@/components/layouts'

import {
  // SectionAbout,
  // SectionCertifications,
  SectionExperience
} from '@/components/home'
// import DynamicBackground from '@/components/layouts/dynamic-background'

export default function Home() {
  return (
    <div className=' w-full h-min min-h-full flex flex-col justify-center overflow-x-hidden items-center relative pb-10'>
      {/* <DynamicBackground /> */}
      {/* 
      <Navbar />
      <SectionHome />
      <SectionAbout />
      <Graph />
      <SectionProjects /> */}

      <SectionExperience />

      {/* <SectionCertifications />
      <Footer /> */}
    </div>
  )
}
