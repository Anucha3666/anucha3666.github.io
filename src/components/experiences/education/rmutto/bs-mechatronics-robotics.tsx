import { cloudinaryImage } from '@/lib/cloudinary'
import { cn } from '@/lib/utils'
import { Award, GraduationCap } from 'lucide-react'
import Image from 'next/image'

const PHOTO =
  'https://res.cloudinary.com/dqj0esw62/image/upload/v1748311393/IMG_7879_j39x2j.jpg'
const CERTIFICATE =
  'https://res.cloudinary.com/dqj0esw62/image/upload/v1790995353/Graduation_certificate_ltdcr9.webp'
const PROJECT =
  'https://res.cloudinary.com/dqj0esw62/image/upload/v1748318163/ipss_h6eiko.png'

const cardClassName = cn(
  'overflow-hidden rounded-[1.6rem] border border-zinc-200/80 bg-white/75 p-3 backdrop-blur-xl',
  'shadow-[0_18px_55px_-30px_rgba(0,0,0,0.35)]',
  'dark:border-white/10 dark:bg-white/[0.045]'
)

export const BSMechatronicsRobotics = () => {
  return (
    <div className='mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-6 text-zinc-950 dark:text-white'>
      {/* Header */}
      <div className='text-center'>
        <h3 className='text-balance text-2xl font-black tracking-tight sm:text-3xl'>
          B.S. Mechatronics &amp; Robotics
        </h3>
        <div className='mt-3 flex flex-wrap justify-center gap-2 text-xs font-bold'>
          <span className='inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 px-3 py-1.5 text-violet-600 ring-1 ring-violet-500/20 dark:text-violet-300'>
            <GraduationCap className='h-4 w-4' aria-hidden='true' />
            GPA 3.50 / 4.00
          </span>
          <span className='inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 text-amber-700 ring-1 ring-amber-500/20 dark:text-amber-300'>
            <Award className='h-4 w-4' aria-hidden='true' />
            Second-Class Honors (Upper Division)
          </span>
        </div>
      </div>

      {/* Photo and certificate */}
      <div className='grid items-stretch gap-4 md:grid-cols-2'>
        <div className={cardClassName}>
          <div className='relative aspect-square h-full w-full overflow-hidden rounded-2xl md:aspect-auto md:min-h-80'>
            <Image
              src={cloudinaryImage(PHOTO, 1000)}
              alt='Anucha on graduation day'
              fill
              sizes='(min-width: 768px) 50vw, 100vw'
              className='object-cover'
            />
          </div>
        </div>

        <div className={cn(cardClassName, 'flex items-center justify-center')}>
          <Image
            src={cloudinaryImage(CERTIFICATE, 1000)}
            alt='Graduation certificate'
            width={800}
            height={1131}
            sizes='(min-width: 768px) 50vw, 100vw'
            className='h-auto w-full rounded-2xl'
          />
        </div>
      </div>

      {/* Senior project */}
      <figure className={cardClassName}>
        <Image
          src={cloudinaryImage(PROJECT, 1600)}
          alt='Screens of the utility management platform'
          width={1600}
          height={900}
          sizes='(min-width: 1024px) 1024px, 100vw'
          className='h-auto w-full rounded-2xl'
        />
        <figcaption className='px-2 pb-1 pt-4 text-center'>
          <p className='text-xs font-bold uppercase tracking-[0.22em] text-violet-600 dark:text-violet-400'>
            Senior Project
          </p>
          <p className='mt-1 text-sm font-bold sm:text-base'>
            A Utility Management Platform for the Industrial Sector
          </p>
        </figcaption>
      </figure>
    </div>
  )
}
