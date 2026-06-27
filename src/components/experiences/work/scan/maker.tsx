import { ExperienceHeader } from '../../common'

export const MakerWork = () => {
  return (
    <div className=' w-fullpy-2 gap-2 flex flex-col justify-center items-start'>
      <ExperienceHeader
        text='SCAN'
        label='Maker, 3D Designer & Front-End Developer'
        placeName='SNC Creativity Anthology co., ltd. (SNC)'
        location='Rayong, TH'
        isCompany
      />

      <div className=' pl-2'>
        <div className='flex gap-2 items-center'>
          <div className=' w-[4px] h-[4px] rounded-full bg-black' />
          <p>Designed 3D models and jigs for copper pipe manufacturing</p>
        </div>
        <div className='flex gap-2 items-center'>
          <div className=' w-[4px] h-[4px] rounded-full bg-black' />
          <p>
            Developed front-end components and interfaces for internal tools
          </p>
        </div>
        <div className='flex gap-2 items-center'>
          <div className=' w-[4px] h-[4px] rounded-full bg-black' />
          <p>
            Combined design thinking with practical engineering for prototyping
          </p>
        </div>
      </div>
    </div>
  )
}
