'use client'

import Graph from '@/components/home/section-skills'
import { Footer, Navbar } from '@/components/layouts'

import {
  SectionAbout,
  SectionCertifications,
  SectionExperience,
  SectionHome,
  SectionProjects
} from '@/components/home'
import DynamicBackground from '@/components/layouts/dynamic-background'
import { cn } from '@/lib/utils'
import { Ban } from 'lucide-react'
import { FC } from 'react'

const BanX: FC<{ size?: 'md' | 'lg' }> = ({ size = 'md' }) => {
  const className =
    'flex justify-center items-center aspect-square rounded-full group-hover:bg-red-200/5 group-hover:backdrop-blur-xs transition-all duration-300'

  const H =
    size === 'md'
      ? ['h-[50%]', 'h-[70%]', '40%']
      : ['h-[400%]', 'h-[70%]', '40%']
  return (
    <div className={cn(H[0], className, 'delay-[1s] group-hover:delay-[2.5s]')}>
      <div
        className={cn(H[1], className, 'delay-[1.5s] group-hover:delay-[2s]')}>
        <div
          className={cn(
            H[1],
            className,
            'delay-[2s] group-hover:delay-[1.5s]'
          )}>
          <Ban
            size={H[2]}
            className='text-transparent group-hover:text-red-500 transition-all duration-300 delay-[2.5s] group-hover:delay-[1s]'
          />
        </div>
      </div>
    </div>
  )
}

const COMMON_CN =
  'absolute flex overflow-hidden justify-center items-center bg-transparent group-hover:bg-red-200/5 group-hover:backdrop-blur-xs transition-all duration-300 delay-[0.5s] group-hover:delay-[3s]'

export default function Home() {
  return (
    <div className=' w-full h-min min-h-full flex flex-col justify-center overflow-x-hidden items-center relative'>
      <DynamicBackground />

      <div className=' '>
        <Navbar />
        <SectionHome />
        <SectionAbout />
      </div>
      <div className=' w-screen h-[98vh] overflow-hidden flex rounded- -2xl  relative'>
        <Graph />
        <div className='group'>
          <div className={cn('left-0 top-[10%] h-[80%] w-[10%]', COMMON_CN)}>
            <BanX />
          </div>
          <div className={cn('right-0 top-[10%] h-[80%] w-[10%]', COMMON_CN)}>
            <BanX />
          </div>
          <div className={cn('top-0 w-full h-[10%] rounded-t-full', COMMON_CN)}>
            <BanX size='lg' />
          </div>
          <div
            className={cn('bottom-0 w-full h-[10%] rounded-b-full', COMMON_CN)}>
            <BanX size='lg' />
          </div>
        </div>
      </div>

      <div className=' '>
        <SectionProjects />
        <SectionExperience />
        <SectionCertifications />
        <Footer />
      </div>
    </div>
  )
}
