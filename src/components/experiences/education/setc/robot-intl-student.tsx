import { cloudinaryImage } from '@/lib/cloudinary'
import Image from 'next/image'

export const RobotIntlStudent = () => {
  return (
    <div className=' w-fullpy-2 gap-2 flex flex-col justify-center items-center'>
      <div className='flex gap-4'>
        <div className='w-[20rem] h-min rounded-2xl shadow-2xl flex justify-center items-center overflow-hidden '>
          <Image
            src={cloudinaryImage(
              'https://res.cloudinary.com/dqj0esw62/image/upload/v1748311469/IMG_7881_eu6geb.jpg',
              800
            )}
            alt='anucha-ram'
            width={64}
            height={64}
            className='w-full h-min object-cover'
          />
        </div>

        <div className=' pl-2'>
          <div className='flex gap-2 items-center'>
            <div className=' w-[4px] h-[4px] rounded-full bg-black' />
            <p>Graduated with High Distinction</p>
          </div>
        </div>
      </div>

      <div className='w-[50rem] h-max flex justify-center items-center overflow-hidden '>
        <Image
          src={cloudinaryImage(
            'https://res.cloudinary.com/dqj0esw62/image/upload/v1748311465/IMG_7882_kjsod9.jpg',
            1600
          )}
          alt='anucha-ram'
          width={64}
          height={64}
          className='w-full h-min object-cover'
        />
      </div>
    </div>
  )
}
