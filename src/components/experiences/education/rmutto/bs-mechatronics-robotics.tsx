import { cloudinaryImage } from '@/lib/cloudinary'
import Image from 'next/image'

export const BSMechatronicsRobotics = () => {
  return (
    <div className=' w-fullpy-2 gap-2 flex flex-col justify-center items-center'>
      <div className='flex gap-4'>
        <div className=' gap-4'>
          <div className='w-[20rem] h-[20rem] rounded-2xl shadow-2xl flex justify-center items-center overflow-hidden '>
            <Image
              src={cloudinaryImage(
                'https://res.cloudinary.com/dqj0esw62/image/upload/v1748311393/IMG_7879_j39x2j.jpg',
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
              <p>
                GPA: 3.50 / 4.00 | Second-Class Honors (Upper Division) Senior
              </p>
            </div>
          </div>
        </div>
        <Image
          src={cloudinaryImage(
            'https://res.cloudinary.com/dqj0esw62/image/upload/v1790995353/Graduation_certificate_ltdcr9.webp',
            800
          )}
          alt='anucha-ram'
          width={64}
          height={64}
          className=' w-min h-[40rem] object-cover'
        />
      </div>

      <div className='w-[60rem] h-max flex justify-center items-center overflow-hidden '>
        <Image
          src={cloudinaryImage(
            'https://res.cloudinary.com/dqj0esw62/image/upload/v1748318163/ipss_h6eiko.png',
            1600
          )}
          alt='anucha-ram'
          width={64}
          height={64}
          className='w-full h-min object-cover'
        />
      </div>
      <p className=' font-bold'>
        Project: “A utility management platform for industrial sector”
      </p>
    </div>
  )
}
