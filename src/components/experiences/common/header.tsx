import { cn } from '@/lib/utils'
import Image from 'next/image'
import { FC } from 'react'

export type TExperienceHeaderProps = {
  text?: string
  logoUrl?: string
  label?: string
  placeName?: string
  location?: string
  isCompany?: boolean
}

export const ExperienceHeader: FC<TExperienceHeaderProps> = ({
  text,
  logoUrl,
  label,
  placeName,
  location,
  isCompany
}) => {
  return (
    <div className='w-full h-min flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between'>
      <div className=' flex min-w-0 gap-4 items-center'>
        {logoUrl && (
          <div
            className={cn(
              `h-[3.4rem] flex justify-center items-center overflow-hidden`,
              isCompany ? 'w-[5rem]' : 'w-[3.4rem]'
            )}>
            <Image
              src={logoUrl}
              alt='icon-snc'
              width={64}
              height={64}
              className={cn(
                ' bg-transparent',
                isCompany
                  ? 'w-full h-min object-cover'
                  : 'w-min h-full object-cover rounded-full'
              )}
            />
          </div>
        )}

        {text && (
          <p className=' snc-logo text-4xl w-[5rem] text-center '>{text}</p>
        )}
        <div className='min-w-0'>
          {placeName && (
            <p className='text-base font-normal text-neutral-800 dark:text-neutral-100 sm:text-[20px]'>
              {placeName}
            </p>
          )}
          {label && (
            <p className='text-base italic text-neutral-800 dark:text-neutral-100 -mt-1 sm:text-lg'>
              {label}
            </p>
          )}
        </div>
      </div>
      {location && (
        <p className='text-sm font-bold text-neutral-800 dark:text-neutral-100 sm:text-xl'>
          {location}
        </p>
      )}
    </div>
  )
}
