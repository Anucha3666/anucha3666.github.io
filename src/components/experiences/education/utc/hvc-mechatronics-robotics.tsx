import { cloudinaryImage } from '@/lib/cloudinary'
import { cn } from '@/lib/utils'
import { Award, Code2, GraduationCap } from 'lucide-react'
import Image from 'next/image'

const PHOTO =
  'https://res.cloudinary.com/dqj0esw62/image/upload/v1748311483/IMG_7878_whcj65.jpg'
const ACTIVITY =
  'https://res.cloudinary.com/dqj0esw62/image/upload/v1748311487/IMG_7880_cjliyt.jpg'

const cardClassName = cn(
  'overflow-hidden rounded-[1.6rem] border border-zinc-200/80 bg-white/75 p-3 backdrop-blur-xl',
  'shadow-[0_18px_55px_-30px_rgba(0,0,0,0.35)]',
  'dark:border-white/10 dark:bg-white/[0.045]'
)

export const HVCMechatronicsRobotics = () => {
  return (
    <div className='mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-6 text-zinc-950 dark:text-white'>
      {/* Header */}
      <div className='text-center'>
        <h3 className='text-balance text-2xl font-black tracking-tight sm:text-3xl'>
          High Vocational Certificate in Mechatronics &amp; Robotics
        </h3>
        <div className='mt-3 flex flex-wrap justify-center gap-2 text-xs font-bold'>
          <span className='inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 px-3 py-1.5 text-violet-600 ring-1 ring-violet-500/20 dark:text-violet-300'>
            <GraduationCap className='h-4 w-4' aria-hidden='true' />
            GPA 3.69 / 4.00
          </span>
          <span className='inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 text-amber-700 ring-1 ring-amber-500/20 dark:text-amber-300'>
            <Award className='h-4 w-4' aria-hidden='true' />
            Second-Class Honors (Upper Division)
          </span>
        </div>
      </div>

      {/* Photos */}
      <div className='grid items-center gap-4 md:grid-cols-[0.8fr_1.2fr]'>
        <div className={cardClassName}>
          <Image
            src={cloudinaryImage(PHOTO, 1000)}
            alt='Anucha, vocational certificate graduation'
            width={800}
            height={800}
            sizes='(min-width: 768px) 40vw, 100vw'
            className='h-auto w-full rounded-2xl'
          />
        </div>

        <div className={cardClassName}>
          <Image
            src={cloudinaryImage(ACTIVITY, 1600)}
            alt='Anucha during vocational studies'
            width={1600}
            height={1200}
            sizes='(min-width: 768px) 60vw, 100vw'
            className='h-auto w-full rounded-2xl'
          />
        </div>
      </div>

      {/* Highlight */}
      <div className={cn(cardClassName, 'flex items-center gap-3 p-5')}>
        <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/20 dark:text-violet-400'>
          <Code2 className='h-5 w-5' aria-hidden='true' />
        </div>
        <p className='text-sm font-bold'>
          Developed front-end components and interfaces for internal tools
        </p>
      </div>
    </div>
  )
}
