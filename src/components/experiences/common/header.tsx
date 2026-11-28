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
    <div className=' w-full h-min flex justify-between'>
      <div className=' flex gap-4 items-center'>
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
        <div>
          {placeName && (
            <p className='text-[20px] font-normal text-neutral-800 dark:text-neutral-100'>
              {placeName}
            </p>
          )}
          {label && (
            <p className='text-lg italic text-neutral-800 dark:text-neutral-100 -mt-1'>
              {label}
            </p>
          )}
        </div>
      </div>
      {location && (
        <p className='text-xl font-bold text-neutral-800 dark:text-neutral-100'>
          {location}
        </p>
      )}
    </div>
  )
}
