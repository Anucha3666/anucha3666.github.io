'use client'

import { PROJECT_LIST } from '@/data/projects'
import { cn } from '@/lib/utils'
import { TProject } from '@/types'
import { IconX } from '@tabler/icons-react'
import { AnimatePresence, motion } from 'motion/react'
import React, { useState, type ReactNode } from 'react'
import 'react-device-frameset/styles/marvel-devices.min.css'
import { ProjectContent } from '../projects'
import { Card, Carousel } from '../ui/apple-cards-carousel'
import { Coverflow } from '../ui/coverflow'

type ProjectCard = TProject & {
  content: ReactNode
}

export const SectionProjects = () => {
  const cards: ProjectCard[] = PROJECT_LIST.map((project) => ({
    ...project,
    content: <ProjectContent project={project} />
  }))

  const carouselItems = cards.map((card, index) => (
    <Card key={card.title} card={card} index={index} />
  ))

  const containerRef = React.useRef<HTMLDivElement>(null)

  const [project, setProject] = useState('')

  const projectDetails = PROJECT_LIST?.find(({ title }) => title === project)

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
                </span>{' '}
                ({PROJECT_LIST.length})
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
          <div className='[zoom:0.52] min-[360px]:[zoom:0.58] min-[390px]:[zoom:0.63] min-[430px]:[zoom:0.7] min-[480px]:[zoom:0.8] min-[512px]:[zoom:0.93] min-[540px]:[zoom:1]'>
            <Coverflow
              items={PROJECT_LIST}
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

              <ProjectContent project={projectDetails as TProject} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
