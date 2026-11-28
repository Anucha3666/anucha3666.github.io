import { cn } from '@/lib/utils'
import { TDeviceMode, TProject } from '@/types'
import Image from 'next/image'
import { DeviceFrameset } from 'react-device-frameset'
import { Iphone } from '../ui/iphone'

export const DeviceProjectPreview = ({
  project,
  mode
}: {
  project: TProject
  mode: TDeviceMode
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
          'scale-[0.27] sm:scale-[0.4] md:scale-[0.62] lg:scale-[0.70]'
        )}>
        <DeviceFrameset device='MacBook Pro'>{content}</DeviceFrameset>
      </div>
    </div>
  )
}
