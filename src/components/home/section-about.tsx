'use client'

import { cn } from '@/lib/utils'
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Database,
  Layers3,
  Lightbulb,
  Palette,
  Sparkles,
  Users,
  Wrench,
  X,
  type LucideIcon
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { CardBody, CardContainer, CardItem } from '../ui/3d-card'

type Highlight = {
  label: string
  content: string
  icon: LucideIcon
}

type Technology = {
  name: string
  image: string
  className?: string
}

type SkillGroup = {
  label: string
  description: string
  icon: LucideIcon
  gradient: string
  iconClassName: string
  technologies: Technology[]
}

const PREVIEW_LIMIT = 10

const highlights: Highlight[] = [
  {
    label: 'Problem Solver',
    content:
      'I enjoy turning complex problems into simple, reliable and elegant solutions.',
    icon: Lightbulb
  },
  {
    label: 'Continuous Learner',
    content:
      'Always exploring modern technologies and better ways to improve my craft.',
    icon: BookOpen
  },
  {
    label: 'Team Player',
    content:
      'I thrive in collaborative environments and enjoy building great products together.',
    icon: Users
  }
]

const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    description: 'Modern and interactive user experiences',
    icon: Code2,
    gradient:
      'from-cyan-500/20 via-blue-500/10 to-transparent dark:from-cyan-400/15',
    iconClassName:
      'bg-cyan-500/10 text-cyan-600 ring-cyan-500/20 dark:text-cyan-400',
    technologies: [
      {
        name: 'React',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg'
      },
      {
        name: 'Next.js',
        image:
          'https://www.drupal.org/files/project-images/nextjs-icon-dark-background.png'
      },
      {
        name: 'Tailwind CSS',
        image: 'https://mwop.net/images/tailwindcss.svg'
      },
      {
        name: 'Vite',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/f/f1/Vitejs-logo.svg'
      },
      {
        name: 'Three.js',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/3/3f/Three.js_Icon.svg'
      },
      {
        name: 'Django',
        image:
          'https://cdn.iconscout.com/icon/free/png-512/free-django-logo-icon-download-in-svg-png-gif-file-formats--company-brand-world-logos-vol-7-pack-icons-282754.png?f=webp&w=512'
      },
      {
        name: 'Ant Design',
        image:
          'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg'
      },
      {
        name: 'Material UI',
        image: 'https://img.icons8.com/?size=256&id=r9QJ0VFFrn7T&format=png'
      },
      {
        name: 'shadcn/ui',
        image:
          'https://mediaresource.sfo2.digitaloceanspaces.com/wp-content/uploads/2024/04/20161105/shadcn-ui-logo-EF735EC0E5-seeklogo.com.png',
        className: 'p-2'
      },
      {
        name: 'Radix UI',
        image: 'https://cdn.worldvectorlogo.com/logos/radix-ui.svg',
        className: 'p-2'
      }

      /*
       * เพิ่มเครื่องมือได้เรื่อย ๆ เช่น
       *
       * {
       *   name: 'Redux',
       *   image: '/images/technologies/redux.svg'
       * }
       */
    ]
  },
  {
    label: 'Backend',
    description: 'Scalable APIs and reliable data systems',
    icon: Database,
    gradient:
      'from-violet-500/20 via-purple-500/10 to-transparent dark:from-violet-400/15',
    iconClassName:
      'bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:text-violet-400',
    technologies: [
      {
        name: 'Next.js',
        image:
          'https://www.drupal.org/files/project-images/nextjs-icon-dark-background.png'
      },
      {
        name: 'PHP',
        image:
          'https://i.namu.wiki/i/JVA4oU1jDLzpr1ZvLr-efrz4u6UilD8Fl9SwjZ9HDLmkrXRJqp21grdW7Xf4hswGIc4XhMc2cGmgeQXhasHxUrFtFEW4xvIp50pwsYabnO3gVMluTHK6U6FoYShHTM8uqBskkXWmMDy_VyayxBf3wA.svg'
      },
      {
        name: 'Laravel',
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg'
      },
      {
        name: 'CodeIgniter',
        image:
          'https://webtechseosolutions.com/assets/front/images/Codeigniter.png'
      },
      {
        name: 'Node.js',
        image:
          'https://cdn.hashnode.com/res/hashnode/image/upload/v1703155483443/e42a7be2-890a-4bd2-accf-306e53ccebbd.png?w=1600&h=840&fit=crop&crop=entropy&auto=compress,format&format=webp'
      },
      {
        name: 'Express.js',
        image:
          'https://hire.codeclouds.com/_next/image/?url=https%3A%2F%2Fmedia.codeclouds.com%2Fxsmall%2Ficon-expressjs.svg&w=1080&q=75'
      },
      {
        name: 'Flask',
        image: 'https://icon.icepanel.io/Technology/png-shadow-512/Flask.png'
      },
      {
        name: 'MongoDB',
        image: 'https://d2lgmzy8vjj79z.cloudfront.net/mongodb.svg'
      },
      {
        name: 'PostgreSQL',
        image:
          'https://static-00.iconduck.com/assets.00/pgadmin-icon-512x512-ghd4xf2u.png'
      },
      {
        name: 'MySQL',
        image: 'https://img.icons8.com/?size=256&id=laYYF3dV0Iew&format=png'
      }
    ]
  },
  {
    label: 'Design',
    description: 'Clean, intuitive and thoughtful visual design',
    icon: Palette,
    gradient:
      'from-pink-500/20 via-rose-500/10 to-transparent dark:from-pink-400/15',
    iconClassName:
      'bg-pink-500/10 text-pink-600 ring-pink-500/20 dark:text-pink-400',
    technologies: [
      {
        name: 'Figma',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg'
      },
      {
        name: 'Canva',
        image:
          'https://static.vecteezy.com/system/resources/previews/048/759/334/non_2x/canva-transparent-icon-free-png.png'
      },
      {
        name: 'Adobe Photoshop',
        image:
          'https://1000logos.net/wp-content/uploads/2023/04/Photoshop-logo.png'
      },
      {
        name: 'SolidWorks',
        image:
          'https://images.sftcdn.net/images/t_app-icon-s/p/d7eafcb1-2a34-4d22-ba9e-035597bd31bb/1559553972/solidworks-solidworks-training-500x500.png'
      },
      {
        name: 'Blender',
        image:
          'https://static-00.iconduck.com/assets.00/blender-icon-512x419-whopcj5o.png'
      }
    ]
  },
  {
    label: 'Tools',
    description: 'Development, deployment and productivity',
    icon: Wrench,
    gradient:
      'from-amber-500/20 via-orange-500/10 to-transparent dark:from-amber-400/15',
    iconClassName:
      'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400',
    technologies: [
      {
        name: 'Git',
        image: 'https://avatars.githubusercontent.com/u/18133?s=200&v=4'
      },
      {
        name: 'Docker',
        image: 'https://www.svgrepo.com/show/349342/docker.svg'
      },
      {
        name: 'Visual Studio Code',
        image:
          'https://store-images.s-microsoft.com/image/apps.16970.13851527096222888.2b60149a-04a5-4578-a6b2-d7b7377332d5.807ee9a5-23e5-4fec-846e-4073ccd4d00b?h=307'
      },
      {
        name: 'Android Studio',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/5/51/Android_Studio_Logo_2024.svg'
      },
      {
        name: 'Postman',
        image: 'https://img.icons8.com/?size=48&id=bpip0gGiBLT1&format=png'
      }
    ]
  }
]

const TechnologyLogo = ({
  technology,
  showName = false
}: {
  technology: Technology
  showName?: boolean
}) => {
  return (
    <div
      title={technology.name}
      className={cn(
        'group/technology relative flex items-center',
        showName ? 'gap-3' : 'justify-center',
        showName
          ? 'rounded-2xl border border-zinc-200/80 bg-zinc-50 p-3 dark:border-white/10 dark:bg-white/[0.04]'
          : 'aspect-square overflow-hidden rounded-xl border border-zinc-200/70 bg-white/90 p-2 shadow-sm',
        'transition-all duration-300',
        'hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg',
        'dark:border-white/10',
        technology.className
      )}>
      <div
        className={cn(
          'flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white',
          showName ? 'h-12 w-12 p-2' : 'h-full w-full'
        )}>
        <img
          src={technology.image}
          alt={`${technology.name} logo`}
          loading='lazy'
          referrerPolicy='no-referrer'
          className='h-full w-full object-contain transition-transform duration-300 group-hover/technology:scale-110'
        />
      </div>

      {showName ? (
        <span className='min-w-0 truncate text-sm font-semibold text-zinc-700 dark:text-zinc-200'>
          {technology.name}
        </span>
      ) : (
        <div className='pointer-events-none absolute inset-x-1 bottom-1 translate-y-2 rounded-md bg-zinc-950/85 px-1 py-0.5 text-center text-[8px] font-medium text-white opacity-0 backdrop-blur-sm transition-all duration-200 group-hover/technology:translate-y-0 group-hover/technology:opacity-100'>
          {technology.name}
        </div>
      )}
    </div>
  )
}

const SkillsModal = ({
  group,
  onClose
}: {
  group: SkillGroup
  onClose: () => void
}) => {
  const GroupIcon = group.icon

  useEffect(() => {
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className='fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/75 p-3 backdrop-blur-md sm:p-6'>
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.94,
          y: 30
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }}
        exit={{
          opacity: 0,
          scale: 0.94,
          y: 30
        }}
        transition={{
          type: 'spring',
          damping: 24,
          stiffness: 260
        }}
        onClick={(event) => event.stopPropagation()}
        className={cn(
          'relative flex max-h-[90svh] w-full max-w-5xl flex-col overflow-hidden',
          'rounded-[2rem] border border-white/20 bg-white',
          'shadow-[0_40px_120px_-30px_rgba(0,0,0,0.75)]',
          'dark:bg-[#0b0d13]'
        )}>
        {/* Modal background */}
        <div
          className={cn(
            'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80',
            group.gradient
          )}
        />

        {/* Modal header */}
        <div className='relative z-10 flex shrink-0 items-start justify-between gap-4 border-b border-zinc-200/80 p-5 backdrop-blur-xl dark:border-white/10 sm:p-7'>
          <div className='flex min-w-0 items-center gap-4'>
            <div
              className={cn(
                'flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ring-1',
                group.iconClassName
              )}>
              <GroupIcon className='h-6 w-6' />
            </div>

            <div className='min-w-0'>
              <div className='flex flex-wrap items-center gap-3'>
                <h3 className='text-2xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-3xl'>
                  {group.label}
                </h3>

                <span className='inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-bold text-zinc-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400'>
                  <Layers3 className='h-3.5 w-3.5' />
                  {group.technologies.length} technologies
                </span>
              </div>

              <p className='mt-1.5 text-sm text-zinc-500 dark:text-zinc-400 sm:text-base'>
                {group.description}
              </p>
            </div>
          </div>

          <button
            type='button'
            onClick={onClose}
            aria-label='Close technologies'
            className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white/80 text-zinc-600 shadow-sm transition-all hover:scale-105 hover:bg-red-50 hover:text-red-500 active:scale-95 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-red-500/10'>
            <X className='h-5 w-5' />
          </button>
        </div>

        {/* Modal content */}
        <div className='relative z-10 min-h-0 flex-1 overflow-y-auto p-5 sm:p-7'>
          <div className='grid grid-cols-1 gap-3 min-[430px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'>
            {group.technologies.map((technology) => (
              <TechnologyLogo
                key={technology.name}
                technology={technology}
                showName
              />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export const SectionAbout = () => {
  const [selectedGroup, setSelectedGroup] = useState<SkillGroup | null>(null)

  return (
    <>
      <section
        id='about'
        className={cn(
          'relative isolate w-full overflow-x-hidden',
          'min-h-[100svh] bg-[#f7f8fc] px-4 py-16 text-zinc-950',
          'dark:bg-[#07090f] dark:text-white',
          'sm:px-6',
          'lg:h-[100svh] lg:min-h-0 lg:overflow-hidden lg:px-8 lg:py-5'
        )}>
        {/* Background */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 -z-10'>
          <div className='absolute -left-40 top-10 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-400/10' />

          <div className='absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-500/10' />

          <div className='absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-pink-400/10 blur-3xl' />

          <div
            className='absolute inset-0 opacity-[0.035] dark:opacity-[0.06]'
            style={{
              backgroundImage:
                'radial-gradient(currentColor 1px, transparent 1px)',
              backgroundSize: '28px 28px'
            }}
          />
        </div>

        <div className='mx-auto flex h-full w-full max-w-7xl flex-col'>
          {/* Header */}
          <div className='mx-auto mb-9 shrink-0 max-w-3xl text-center lg:mb-4'>
            <div className='mb-3 inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-zinc-300'>
              <Sparkles className='h-3.5 w-3.5 text-violet-500' />
              About Me
            </div>

            <h2 className='text-balance text-4xl font-black tracking-tight sm:text-5xl lg:text-[2.75rem] xl:text-5xl'>
              My{' '}
              <span className='bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 bg-clip-text text-transparent'>
                Background
              </span>
            </h2>

            <p className='mx-auto mt-3 max-w-2xl text-pretty text-sm leading-6 text-zinc-600 dark:text-zinc-400 sm:text-base lg:mt-2 lg:text-sm lg:leading-6 xl:text-base'>
              I&apos;m a passionate developer with a background in computer
              science and a love for creating beautiful, functional web
              applications.
            </p>
          </div>

          {/* Main content */}
          <div className='grid min-h-0 flex-1 items-stretch gap-7 lg:grid-cols-[0.72fr_1.55fr] lg:gap-6'>
            {/* Left column */}
            <div className='flex flex-col justify-center'>
              <div className='mb-5 lg:mb-3'>
                <p className='text-xs font-bold uppercase tracking-[0.22em] text-violet-600 dark:text-violet-400'>
                  Core strengths
                </p>

                <h3 className='mt-2 text-2xl font-bold tracking-tight lg:text-xl xl:text-2xl'>
                  How I approach my work
                </h3>

                <p className='mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                  I combine technical knowledge, creativity and teamwork to turn
                  ideas into useful digital experiences.
                </p>
              </div>

              <div className='grid gap-3'>
                {highlights.map(
                  ({ label, content, icon: HighlightIcon }, index) => (
                    <div
                      key={label}
                      className={cn(
                        'group relative overflow-hidden rounded-2xl',
                        'border border-zinc-200/80 bg-white/70 p-4',
                        'shadow-[0_10px_35px_-22px_rgba(0,0,0,0.3)]',
                        'backdrop-blur-xl transition-all duration-300',
                        'hover:-translate-y-1 hover:border-violet-300',
                        'hover:shadow-[0_18px_45px_-25px_rgba(124,58,237,0.45)]',
                        'dark:border-white/10 dark:bg-white/[0.045]',
                        'dark:hover:border-violet-400/40'
                      )}>
                      <div className='absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-400 via-violet-500 to-pink-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100' />

                      <div className='flex items-center gap-3'>
                        <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/20 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110 dark:text-violet-400'>
                          <HighlightIcon className='h-4.5 w-4.5' />
                        </div>

                        <div className='min-w-0'>
                          <div className='flex items-center gap-2'>
                            <span className='text-[10px] font-bold text-zinc-400'>
                              0{index + 1}
                            </span>

                            <h4 className='text-sm font-bold'>{label}</h4>
                          </div>

                          <p className='mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-400 xl:text-sm'>
                            {content}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Skill groups */}
            <div className='grid min-h-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-rows-2'>
              {skillGroups.map((group) => {
                const GroupIcon = group.icon
                const previewTechnologies = group.technologies.slice(
                  0,
                  PREVIEW_LIMIT
                )
                const remainingCount = group.technologies.length - PREVIEW_LIMIT

                return (
                  <CardContainer
                    key={group.label}
                    className='inter-var h-full w-full'>
                    <CardBody
                      className={cn(
                        'group/card relative flex h-full w-full flex-col overflow-hidden',
                        'rounded-[1.6rem] border border-zinc-200/80',
                        'bg-white/75 p-4 backdrop-blur-xl',
                        'shadow-[0_18px_55px_-30px_rgba(0,0,0,0.35)]',
                        'transition-all duration-500',
                        'hover:border-zinc-300',
                        'hover:shadow-[0_28px_70px_-35px_rgba(99,102,241,0.5)]',
                        'dark:border-white/10 dark:bg-white/[0.045]',
                        'dark:hover:border-white/20',
                        'xl:p-5'
                      )}>
                      <div
                        className={cn(
                          'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80',
                          group.gradient
                        )}
                      />

                      <div className='pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full border border-current opacity-[0.04] transition-transform duration-700 group-hover/card:scale-150' />

                      <div className='relative z-10 flex h-full flex-col'>
                        <CardItem translateZ='45' className='w-full'>
                          <div className='flex items-start justify-between gap-3'>
                            <div className='flex min-w-0 items-center gap-3'>
                              <div
                                className={cn(
                                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1',
                                  group.iconClassName
                                )}>
                                <GroupIcon className='h-5 w-5' />
                              </div>

                              <div className='min-w-0'>
                                <h3 className='text-lg font-bold tracking-tight'>
                                  {group.label}
                                </h3>

                                <p className='mt-0.5 line-clamp-1 text-[11px] text-zinc-500 dark:text-zinc-400 xl:text-xs'>
                                  {group.description}
                                </p>
                              </div>
                            </div>

                            <span className='shrink-0 rounded-full border border-zinc-200/80 bg-white/60 px-2.5 py-1 text-[10px] font-bold text-zinc-500 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-zinc-400'>
                              {group.technologies.length}
                            </span>
                          </div>
                        </CardItem>

                        <CardItem
                          translateZ='65'
                          className='mt-4 w-full flex-1'>
                          <div className='grid grid-cols-6 gap-2'>
                            {previewTechnologies.map((technology) => (
                              <TechnologyLogo
                                key={technology.name}
                                technology={technology}
                              />
                            ))}

                            {remainingCount > 0 && (
                              <button
                                type='button'
                                onClick={() => setSelectedGroup(group)}
                                className={cn(
                                  'group/more relative aspect-square rounded-xl',
                                  'border border-dashed border-violet-300',
                                  'bg-violet-500/10 text-violet-600',
                                  'transition-all duration-300',
                                  'hover:-translate-y-1 hover:scale-105',
                                  'hover:border-violet-500 hover:bg-violet-500 hover:text-white',
                                  'dark:border-violet-400/40 dark:text-violet-300'
                                )}>
                                <span className='text-sm font-black'>
                                  +{remainingCount}
                                </span>

                                <span className='absolute inset-x-0 bottom-1 text-[7px] font-semibold opacity-0 transition-opacity group-hover/more:opacity-100'>
                                  More
                                </span>
                              </button>
                            )}
                          </div>
                        </CardItem>

                        <CardItem translateZ='55' className='mt-4 w-full'>
                          <button
                            type='button'
                            onClick={() => setSelectedGroup(group)}
                            className={cn(
                              'group/button flex w-full items-center justify-between',
                              'rounded-xl border border-zinc-200/80',
                              'bg-white/65 px-3.5 py-2.5',
                              'text-xs font-bold text-zinc-700',
                              'shadow-sm backdrop-blur',
                              'transition-all duration-300',
                              'hover:border-violet-300 hover:bg-white',
                              'hover:text-violet-600 hover:shadow-md',
                              'dark:border-white/10 dark:bg-white/5',
                              'dark:text-zinc-300 dark:hover:border-violet-400/40',
                              'dark:hover:bg-white/10 dark:hover:text-violet-300'
                            )}>
                            <span className='flex items-center gap-2'>
                              <Layers3 className='h-3.5 w-3.5' />
                              View all technologies
                            </span>

                            <ArrowUpRight className='h-4 w-4 transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5' />
                          </button>
                        </CardItem>
                      </div>
                    </CardBody>
                  </CardContainer>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedGroup && (
          <SkillsModal
            key={selectedGroup.label}
            group={selectedGroup}
            onClose={() => setSelectedGroup(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
