'use client'

import { cn } from '@/lib/utils'
import { IconX } from '@tabler/icons-react'
import {
  ArrowUpRight,
  Expand,
  Laptop,
  MonitorSmartphone,
  Smartphone,
  Sparkles
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import React, { useState, type ReactNode } from 'react'
import { DeviceFrameset } from 'react-device-frameset'
import 'react-device-frameset/styles/marvel-devices.min.css'
import { Card, Carousel } from '../ui/apple-cards-carousel'
import { Coverflow } from '../ui/coverflow'
import { Iphone } from '../ui/iphone'

type DeviceMode = 'mobile' | 'desktop'

type Project = {
  category: string
  title: string
  src: string
  description?: string
  demoUrl?: string
  content?: ReactNode
}

type ProjectCard = Project & {
  content: ReactNode
}

const projects: Project[] = [
  {
    category: 'Freemium Resource Platform',
    title: 'Warelit',
    src: '/images/projects/warelit/home.jpg',
    description:
      'A modern web application designed to provide a simple and efficient user experience.',
    demoUrl: 'https://warelit.vercel.app/'
  },
  {
    category: 'AI Personality Assessment',
    title: 'iEnnea AI',
    src: '/images/projects/iennea-ai/home.jpg',
    description:
      'An AI-powered personality assessment experience presented through a clean and accessible interface.'
  },
  {
    category: 'E-Commerce Platform',
    title: 'SS | Saraburi Souvenirs',
    src: '/images/projects/ss/home.jpg',
    description:
      'An e-commerce experience for discovering and purchasing souvenirs from Saraburi.',
    demoUrl: 'https://saraburi-souvenir.vercel.app/th'
  },
  {
    category: 'Management System',
    title: 'PTMS | Part Tag Management System',
    src: '/images/projects/ptms/login.png',
    description:
      'A management system focused on organizing and tracking part-tag information.'
  },
  {
    category: 'Logistics Management System',
    title: 'SDE | Speed Drone Express',
    src: '/images/projects/sde/login.png',
    description:
      'A logistics management interface designed to support delivery and operational workflows.'
  },
  {
    category: 'Game',
    title: 'CGG | Color Guessing Game',
    src: '/images/projects/ccg/home.png',
    description:
      'An interactive color guessing game with a playful and responsive interface.',
    demoUrl: 'https://cgg-color-guessing-game.vercel.app/'
  },
  {
    category: 'Developer Tools',
    title: 'KC | Key Codes',
    src: '/images/projects/kc/home.jpg',
    description:
      'A lightweight developer utility for viewing keyboard keys and their corresponding key codes.'
  },
  {
    category: 'Game',
    title: 'TTT | Tic Tac Toe',
    src: '/images/projects/ttt/home.png',
    description:
      'A modern browser-based version of the classic Tic Tac Toe game.'
  },
  {
    category: 'Web Application',
    title: 'WPD | Pokedex',
    src: '/images/projects/pokedex/home.png',
    description:
      'A web-based Pokédex for browsing and exploring Pokémon information.'
  },
  {
    category: 'Food Ordering Platform',
    title: 'OFO | Online Food Ordering System',
    src: '/images/projects/ofo/home.png',
    description:
      'An online food ordering interface designed around a simple customer journey.'
  }
]

const DevicePreview = ({
  project,
  mode
}: {
  project: Project
  mode: DeviceMode
}) => {
  const content = project.demoUrl ? (
    <iframe
      key={`${project.title}-${mode}`}
      src={project.demoUrl}
      title={`${project.title} live preview`}
      loading='lazy'
      className='h-full w-full border-0 bg-white'
      style={{
        zoom: mode === 'mobile' ? 0.82 : 0.7
      }}
    />
  ) : (
    <div className='relative h-full w-full overflow-hidden bg-zinc-100'>
      <Image
        src={project.src}
        alt={`${project.title} preview`}
        fill
        sizes={mode === 'mobile' ? '375px' : '1000px'}
        className='object-cover object-top'
      />
    </div>
  )

  if (mode === 'mobile') {
    return (
      <div className='relative flex h-[39rem] w-full items-start justify-center overflow-hidden sm:h-[43rem]'>
        <div
          className={cn(
            'absolute top-2 origin-top',
            'scale-[0.67] sm:scale-[0.76] md:scale-[0.8]'
          )}>
          <div className='w-[400px]'>
            <Iphone>{content}</Iphone>
          </div>
          {/* <DeviceFrameset device='iPhone X'>{content}</DeviceFrameset> */}
        </div>
      </div>
    )
  }

  return (
    <div className='relative flex h-[25rem] w-full items-start justify-center overflow-hidden sm:h-[32rem] lg:h-[38rem]'>
      <div
        className={cn(
          'absolute top-6 origin-top',
          'scale-[0.3] sm:scale-[0.4] md:scale-[0.62] lg:scale-[0.70]'
        )}>
        <DeviceFrameset device='MacBook Pro'>{content}</DeviceFrameset>
      </div>
    </div>
  )
}

const ProjectContent = ({ project }: { project: Project }) => {
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('desktop')

  return (
    <div className='w-full '>
      {/* Project header */}
      <div className='mb-8 flex flex-col gap-5 border-b border-zinc-200/80 pb-8 dark:border-white/10 md:flex-row md:items-end md:justify-between'>
        <div>
          <div className='mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-violet-600 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300'>
            <Sparkles className='h-3.5 w-3.5' />
            {project.category}
          </div>

          <h3 className='text-3xl font-black tracking-tight text-zinc-950 dark:text-white md:text-5xl'>
            {project.title}
          </h3>

          {project.description && (
            <p className='mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400 md:text-lg'>
              {project.description}
            </p>
          )}
        </div>

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target='_blank'
            rel='noreferrer'
            className={cn(
              'group inline-flex shrink-0 items-center justify-center gap-2',
              'rounded-full bg-zinc-950 px-5 py-3',
              'text-sm font-bold text-white',
              'transition-all duration-300',
              'hover:-translate-y-1 hover:shadow-xl',
              'dark:bg-white dark:text-zinc-950'
            )}>
            View live project
            <ArrowUpRight className='h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
          </a>
        )}
      </div>

      {/* Preview card */}
      <div
        className={cn(
          'relative overflow-hidden rounded-[2rem]',
          'border border-zinc-200/80 bg-zinc-100/80',
          'shadow-[0_30px_100px_-45px_rgba(0,0,0,0.5)]',
          'dark:border-white/10 dark:bg-[#0d1018]'
        )}>
        {/* Preview background */}
        <div className='pointer-events-none absolute inset-0'>
          <div className='absolute -left-32 -top-32 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl' />

          <div className='absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl' />

          <div
            className='absolute inset-0 opacity-[0.04] dark:opacity-[0.08]'
            style={{
              backgroundImage:
                'radial-gradient(currentColor 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />
        </div>

        {/* Toolbar */}
        <div className='relative z-20 flex flex-col gap-4 border-b border-zinc-200/70 bg-white/60 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-black/20 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex gap-1.5'>
              <span className='h-3 w-3 rounded-full bg-red-400' />
              <span className='h-3 w-3 rounded-full bg-amber-400' />
              <span className='h-3 w-3 rounded-full bg-emerald-400' />
            </div>

            <div className='hidden h-7 w-px bg-zinc-200 dark:bg-white/10 sm:block' />

            <div className='flex items-center gap-2 text-sm font-semibold text-zinc-600 dark:text-zinc-300'>
              <MonitorSmartphone className='h-4 w-4' />
              Responsive preview
            </div>
          </div>

          {/* Device switch */}
          <div className='grid grid-cols-2 rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-white/10 dark:bg-white/5'>
            <button
              type='button'
              onClick={() => setDeviceMode('mobile')}
              className={cn(
                'flex items-center justify-center gap-2 rounded-lg px-4 py-2',
                'text-sm font-semibold transition-all duration-200',
                deviceMode === 'mobile'
                  ? 'bg-white text-zinc-950 shadow-sm dark:bg-white dark:text-zinc-950'
                  : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              )}>
              <Smartphone className='h-4 w-4' />
              Mobile
            </button>

            <button
              type='button'
              onClick={() => setDeviceMode('desktop')}
              className={cn(
                'flex items-center justify-center gap-2 rounded-lg px-4 py-2',
                'text-sm font-semibold transition-all duration-200',
                deviceMode === 'desktop'
                  ? 'bg-white text-zinc-950 shadow-sm dark:bg-white dark:text-zinc-950'
                  : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              )}>
              <Laptop className='h-4 w-4' />
              Desktop
            </button>
          </div>
        </div>

        {/* Device */}
        <div className='relative z-10'>
          <DevicePreview project={project} mode={deviceMode} />
        </div>

        {/* Bottom status */}
        <div className='relative z-20 flex flex-col gap-3 border-t border-zinc-200/70 bg-white/60 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-black/20 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400'>
            <span className='relative flex h-2.5 w-2.5'>
              <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50' />
              <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500' />
            </span>

            {project.demoUrl
              ? 'Interactive live preview'
              : 'Project interface preview'}
          </div>

          <div className='flex items-center gap-2 text-sm font-medium text-zinc-500 dark:text-zinc-400'>
            <Expand className='h-4 w-4' />

            {deviceMode === 'mobile'
              ? 'iPhone X viewport'
              : 'MacBook Pro viewport'}
          </div>
        </div>
      </div>
    </div>
  )
}

export const SectionProjects = () => {
  const cards: ProjectCard[] = projects.map((project) => ({
    ...project,
    content: <ProjectContent project={project} />
  }))

  const carouselItems = cards.map((card, index) => (
    <Card key={card.title} card={card} index={index} />
  ))

  const containerRef = React.useRef<HTMLDivElement>(null)

  const [project, setProject] = useState('')

  const projectDetails = projects?.find(({ title }) => title === project)

  return (
    <>
      <section
        id='projects'
        className={cn(
          'relative isolate w-full overflow-hidden',
          'px-4 text-zinc-950 pt-10',
          ' dark:text-white',
          'sm:px-6 lg:px-8'
        )}>
        <div className='mx-auto w-full max-w-[100rem]'>
          {/* Section header */}
          <div className='mx-auto max-w-3xl text-center'>
            <div className='  flex gap-4 justify-center items-center'>
              <h2 className='text-balance text-4xl font-black tracking-tight'>
                My{' '}
                <span className='bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 bg-clip-text text-transparent'>
                  Projects
                </span>
              </h2>
            </div>

            <p className='mx-auto text-pretty text-base leading-[-20px] mt-2 text-zinc-600 dark:text-zinc-400'>
              Here are some of the projects I&apos;ve worked on. Each project
              represents a unique challenge, creative process and learning
              opportunity.
            </p>
          </div>

          {/* Carousel */}
          <div className='relative w-full overflow-hidden  hidden'>
            <Carousel items={carouselItems} />
          </div>
          <div className=' '>
            <Coverflow
              items={projects}
              handleClick={setProject}
              initialIndex={1}
            />
          </div>
        </div>
      </section>

      <AnimatePresence>
        {project !== '' && (
          <div className='fixed inset-0 z-[60] h-screen overflow-auto'>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='fixed inset-0 h-full w-full bg-black/80 backdrop-blur-lg'
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              ref={containerRef}
              layoutId={projectDetails?.title}
              className='relative z-[60] mx-auto my-10 h-fit max-w-5xl rounded-3xl bg-white p-4 font-sans md:p-10 dark:bg-neutral-900'>
              <button
                className='sticky top-4 right-0 ml-auto flex h-8 w-8 z-50 items-center justify-center rounded-full bg-black dark:bg-white'
                onClick={() => setProject('')}>
                <IconX className='h-6 w-6 text-neutral-100 dark:text-neutral-900' />
              </button>

              <ProjectContent project={projectDetails as Project} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
