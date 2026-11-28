'use client'

import {
  DraggableCardBody,
  DraggableCardContainer
} from '@/components/ui/draggable-card'
import { cloudinaryImage } from '@/lib/cloudinary'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { TypewriterEffectSmooth } from '../ui/typewriter-effect'

type GalleryItem = {
  title: string
  image: string
  className: string
}

type SocialLink = {
  label: string
  link: string
  src: string
  color: string
}

const galleryItems: GalleryItem[] = [
  {
    title: 'Sichuan, China 2019',
    image:
      'https://res.cloudinary.com/dqj0esw62/image/upload/v1791275059/sichuan_2019_xqwyau.webp',
    className: cn(
      'absolute rotate-[-7deg]',
      'bottom-[1%] left-[calc(50%-154px)]',
      'min-[400px]:left-[calc(50%-172px)]',
      'sm:left-[8%] sm:top-[48%]',
      'lg:left-[5%] lg:top-[38%]',
      'xl:left-[10%] xl:top-[42%]'
    )
  },
  {
    title: 'Chanthaburi, Thailand 2024',
    image:
      'https://res.cloudinary.com/dqj0esw62/image/upload/v1791275059/chanthaburi_2024_wiy9bc.webp',
    className: cn(
      'absolute rotate-[-5deg]',
      'left-[calc(50%-154px)] top-[1%]',
      'min-[400px]:left-[calc(50%-172px)]',
      'sm:left-[5%] sm:top-[5%]',
      'lg:left-[1%] lg:top-[9%]',
      'xl:left-[2%] xl:top-[12%]'
    )
  },
  {
    title: 'Chon Buri, Thailand 2024',
    image:
      'https://res.cloudinary.com/dqj0esw62/image/upload/v1791275059/chon_buri_2024_z7usbo.webp',
    className: cn(
      'absolute rotate-[8deg]',
      'left-[calc(50%-86px)] top-[3%]',
      'min-[400px]:left-[calc(50%-88px)]',
      'sm:left-[29%] sm:top-[3%]',
      'lg:left-[25%] lg:top-[4%]',
      'xl:left-[30%] xl:top-[5%]'
    )
  },
  {
    title: 'Surat Thani, Thailand 2024',
    image:
      'https://res.cloudinary.com/dqj0esw62/image/upload/v1791275062/surat-thani_2024_h65znr.webp',
    className: cn(
      'absolute rotate-[10deg]',
      'bottom-[2%] left-[calc(50%+50px)]',
      'min-[400px]:left-[calc(50%+80px)]',
      'sm:right-[4%] sm:top-[46%]',
      'lg:right-[1%] lg:top-[37%]',
      'xl:right-[2%] xl:top-[42%]'
    )
  },
  {
    title: 'Kunming, China 2024',
    image:
      'https://res.cloudinary.com/dqj0esw62/image/upload/v1791275060/kunming_2024_o260wq.webp',
    className: cn(
      'absolute rotate-[2deg]',
      'left-[calc(50%-18px)] top-0',
      'min-[400px]:left-[calc(50%-4px)]',
      'sm:bottom-[2%] sm:left-[16%]',
      'lg:bottom-[2%] lg:left-[13%]',
      'xl:bottom-[3%] xl:left-[16%]'
    )
  },
  {
    title: 'Rayong, Thailand 2025',
    image:
      'https://res.cloudinary.com/dqj0esw62/image/upload/v1791275059/rayong_2025_ezdiht.webp',
    className: cn(
      'absolute rotate-[-7deg]',
      'bottom-0 left-[calc(50%-86px)]',
      'min-[400px]:left-[calc(50%-88px)]',
      'sm:bottom-[2%] sm:right-[17%]',
      'lg:bottom-[2%] lg:right-[13%]',
      'xl:bottom-[3%] xl:right-[16%]'
    )
  },
  {
    title: 'Rayong, Thailand 2025',
    image:
      'https://res.cloudinary.com/dqj0esw62/image/upload/v1791271586/IMG_0166_escypn.webp',
    className: cn(
      'absolute rotate-[8deg]',
      'bottom-[3%] left-[calc(50%-18px)]',
      'min-[400px]:left-[calc(50%-4px)]',
      'sm:bottom-[52%] sm:right-[7%]',
      'lg:bottom-[48%] lg:right-[3%]',
      'xl:bottom-[51%] xl:right-[6%]'
    )
  },
  {
    title: 'Chon Buri, Thailand 2026',
    image:
      'https://res.cloudinary.com/dqj0esw62/image/upload/v1791271587/IMG_5970_fqeaag.webp',
    className: cn(
      'absolute rotate-[4deg]',
      'left-[calc(50%+50px)] top-0',
      'min-[400px]:left-[calc(50%+80px)]',
      'sm:left-[36%] sm:top-[27%]',
      'lg:left-[31%] lg:top-[24%]',
      'xl:left-[35%] xl:top-[27%]'
    )
  }
  // {
  //   title: 'Mahingsa',
  //   image: '/images/me/mahingsa.jpeg',
  //   className: cn(
  //     'absolute rotate-[4deg]',
  //     'left-[34%] top-[26%]',
  //     'sm:left-[36%] sm:top-[27%]',
  //     'lg:left-[31%] lg:top-[24%]',
  //     'xl:left-[35%] xl:top-[27%]'
  //   )
  // }
]

const socialLinks: SocialLink[] = [
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1757299692/LinkedIn_qystba.png',
    color:
      'border-blue-200 bg-white text-zinc-800 hover:border-blue-400 hover:bg-blue-50 dark:border-white/10 dark:bg-white/90'
  },
  {
    label: 'GitHub',
    link: 'https://github.com/Anucha3666',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1757299692/GitHub_eomiat.png',
    color:
      'border-zinc-300 bg-white text-zinc-800 hover:border-zinc-500 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/90'
  },
  {
    label: 'LeetCode',
    link: 'https://leetcode.com/Anucha3666/',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1757299692/LeetCode_bcubfx.png',
    color:
      'border-zinc-900 bg-zinc-950 text-white hover:bg-zinc-800 dark:border-white/10'
  },
  {
    label: 'Gmail',
    link: 'mailto:anucha.ram3666@gmail.com',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1757303129/Gmail_jj4hcw.png',
    color:
      'border-red-200 bg-white text-zinc-800 hover:border-red-400 hover:bg-red-50 dark:border-white/10 dark:bg-white/90'
  }
]

const getExperienceText = () => {
  const startDate = new Date('2021-08-16')
  const currentDate = new Date()

  let years = currentDate.getFullYear() - startDate.getFullYear()
  let months = currentDate.getMonth() - startDate.getMonth()

  if (currentDate.getDate() < startDate.getDate()) {
    months--
  }

  if (months < 0) {
    years--
    months += 12
  }

  if (years > 0) {
    return `${years}+ years`
  }

  return `${Math.max(months, 1)} months`
}

export const SectionHome = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }

  return (
    <section
      id='home'
      className={cn(
        'relative grid w-full grid-cols-1 items-center',
        'min-h-[calc(100svh-3rem)] gap-10 overflow-x-hidden',
        'px-4 pb-12 pt-20',
        'sm:px-6 sm:pb-16 sm:pt-24',
        'lg:h-[min(calc(100svh-3rem),54rem)] lg:min-h-0',
        'xl:h-[calc(100svh-3rem)]',
        'lg:grid-cols-[0.9fr_1.1fr] lg:gap-6',
        'lg:overflow-hidden lg:px-8 lg:py-6',
        'xl:grid-cols-[0.85fr_1.15fr] xl:gap-10 xl:px-12',
        '2xl:gap-16 2xl:px-20',
        'min-[1600px]:mx-auto min-[1600px]:max-w-[100rem]'
      )}>
      <div
        className={cn(
          'relative z-20 mx-auto flex w-full max-w-2xl',
          'flex-col items-center justify-center text-center',
          'lg:mx-0 lg:items-start lg:text-left'
        )}>
        <div className='mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-600 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-zinc-300'>
          Full-Stack Developer
        </div>

        <div className='flex w-full flex-col items-center lg:items-start'>
          <h1
            className={cn(
              'text-balance font-black tracking-[-0.04em]',
              'text-4xl sm:text-5xl',
              'lg:text-5xl xl:text-6xl 2xl:text-7xl'
            )}>
            Hi, Guys
          </h1>

          <div
            className={cn(
              'mt-1 flex min-h-16 w-full items-center justify-center',
              'overflow-hidden',
              'sm:min-h-20',
              'lg:justify-start',
              'xl:min-h-24'
            )}>
            <div className='max-w-full scale-[0.78] sm:scale-90 lg:origin-left lg:scale-90 xl:scale-100'>
              <TypewriterEffectSmooth
                words={[
                  {
                    text: "I'm"
                  },
                  {
                    text: 'Anucha'
                  },
                  {
                    text: 'Rampeungnit'
                  }
                ]}
              />
            </div>
          </div>

          <p
            className={cn(
              'mt-1 max-w-xl text-pretty',
              'text-sm leading-7 text-muted-foreground',
              'sm:text-base md:text-lg',
              'lg:text-left xl:text-xl xl:leading-8'
            )}>
            Full-Stack Developer & UX/UI Designer with{' '}
            <span className='font-bold text-foreground'>
              {getExperienceText()}
            </span>{' '}
            of experience building useful and modern web applications.
          </p>
        </div>

        {/* CTA */}
        <div
          className={cn(
            'mt-7 grid w-full max-w-sm grid-cols-1 gap-3',
            'min-[400px]:grid-cols-2',
            'lg:max-w-md'
          )}>
          <button
            type='button'
            onClick={() => scrollToSection('contact')}
            className={cn(
              'rounded-xl border border-zinc-950',
              'bg-zinc-950 px-5 py-3 text-sm font-bold text-white',
              'shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)]',
              'transition-all duration-200',
              'hover:-translate-y-1 hover:shadow-[5px_5px_0_0_rgba(124,58,237,0.7)]',
              'active:translate-y-0 active:scale-95',
              'dark:border-white dark:bg-white dark:text-zinc-950'
            )}>
            Contact Me
          </button>

          <button
            type='button'
            onClick={() => scrollToSection('projects')}
            className={cn(
              'rounded-xl border border-zinc-300',
              'bg-white/70 px-5 py-3 text-sm font-bold text-zinc-900',
              'shadow-sm backdrop-blur-xl',
              'transition-all duration-200',
              'hover:-translate-y-1 hover:border-violet-400',
              'hover:shadow-[5px_5px_0_0_rgba(34,211,238,0.55)]',
              'active:translate-y-0 active:scale-95',
              'dark:border-white/15 dark:bg-white/5 dark:text-white'
            )}>
            View Projects
          </button>
        </div>

        {/* Social links */}
        <div
          className={cn(
            'mt-6 grid w-full max-w-md grid-cols-2 gap-2',
            'sm:flex sm:max-w-none sm:flex-wrap sm:justify-center',
            'lg:justify-start'
          )}>
          {socialLinks.map(({ label, link, src, color }) => {
            const isExternal = link.startsWith('http')

            return (
              <Link
                key={label}
                href={link}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className={cn(
                  'inline-flex min-w-0 items-center justify-center gap-2',
                  'rounded-xl border px-3 py-2.5',
                  'text-xs font-bold shadow-sm',
                  'transition-all duration-200',
                  'hover:-translate-y-0.5 hover:scale-[1.03]',
                  'active:translate-y-0 active:scale-95',
                  'focus:outline-none focus:ring-4 focus:ring-violet-500/20',
                  color
                )}>
                <Image
                  src={cloudinaryImage(src, 96)}
                  width={28}
                  height={28}
                  className='h-5 w-5 shrink-0 object-contain sm:h-6 sm:w-6'
                  alt=''
                />

                <span className='truncate'>{label}</span>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Draggable gallery */}
      <div
        className={cn(
          'relative flex w-full items-center justify-center',
          'h-[30rem] min-[430px]:h-[34rem]',
          'sm:h-[39rem]',
          'lg:h-full lg:min-h-0'
        )}>
        <DraggableCardContainer
          className={cn(
            'relative flex h-full w-full items-center justify-center',
            'overflow-hidden rounded-[2rem]',
            'border border-zinc-200/60 bg-white/30',
            'shadow-[0_30px_100px_-50px_rgba(0,0,0,0.4)]',
            'backdrop-blur-sm',
            'dark:border-white/10 dark:bg-white/[0.02]',
            'lg:rounded-[2.5rem]'
          )}>
          {/* Center quote */}
          <div
            className={cn(
              'pointer-events-none absolute left-1/2 top-1/2 z-0',
              'w-[80%] -translate-x-1/2 -translate-y-1/2',
              'min-[400px]:w-[82%] sm:w-[70%]',
              'text-center'
            )}>
            <p
              className={cn(
                'text-balance font-black text-neutral-300 select-none',
                'text-xl leading-tight',
                'sm:text-3xl',
                'lg:text-3xl',
                'xl:text-4xl',
                'dark:text-neutral-200'
              )}>
              The more knowledge we gain, the more we become aware of our
              ignorance.
            </p>

            {/* <p className='mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400 sm:text-xs'>
              Drag the photos
            </p> */}
          </div>

          {galleryItems.map((item, index) => (
            <DraggableCardBody
              key={`${item.title}-${index}`}
              className={cn(
                'group z-10 cursor-grab active:cursor-grabbing',
                'p-1.5 sm:p-6',
                item.className
              )}>
              <div
                className={cn(
                  'rounded-xl border border-white/70 bg-white p-2',
                  'shadow-[0_15px_35px_-15px_rgba(0,0,0,0.65)]',
                  'transition-shadow duration-300',
                  'group-hover:shadow-[0_25px_55px_-20px_rgba(0,0,0,0.8)]',
                  'dark:border-white/10 dark:bg-zinc-900',
                  'sm:p-2.5 lg:p-3'
                )}>
                <Image
                  src={cloudinaryImage(item.image, 448)}
                  alt={item.title}
                  width={256}
                  height={256}
                  draggable={false}
                  className={cn(
                    'pointer-events-none relative z-10 rounded-lg object-cover',
                    'h-14 w-14',
                    'min-[400px]:h-16 min-[400px]:w-16',
                    'sm:h-36 sm:w-36',
                    'md:h-40 md:w-40',
                    'lg:h-36 lg:w-36',
                    'xl:h-48 xl:w-48',
                    '2xl:h-56 2xl:w-56'
                  )}
                />

                <h2
                  className={cn(
                    'mt-2 max-w-[4.5rem] truncate text-center font-bold',
                    'text-xs text-neutral-700',
                    'min-[400px]:max-w-20',
                    'sm:max-w-36 sm:text-xs',
                    'md:max-w-40',
                    'lg:max-w-36',
                    'xl:max-w-48 xl:text-sm',
                    '2xl:max-w-56',
                    'dark:text-neutral-300'
                  )}
                  title={item.title}>
                  {item.title}
                </h2>
              </div>
            </DraggableCardBody>
          ))}
        </DraggableCardContainer>
      </div>
    </section>
  )
}
