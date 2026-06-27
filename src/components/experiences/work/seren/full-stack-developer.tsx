import { ExperienceHeader } from '../../common'

export const FullStackDeveloperWork = () => {
  return (
    <div className=' w-fullpy-2 gap-2 flex flex-col justify-center items-start'>
      <ExperienceHeader
        text='SEREN'
        label='Full Stack Developer'
        placeName='SNC Serenity co., ltd. (SNC)'
        location='Rayong, TH'
        isCompany
      />

      <div className=' pl-2'>
        <div className='flex gap-2 items-center'>
          <div className=' w-[4px] h-[4px] rounded-full bg-black' />
          <p>
            Responsible for both front-end and back-end development of web
            applications
          </p>
        </div>
        <div className='flex gap-2 items-center'>
          <div className=' w-[4px] h-[4px] rounded-full bg-black' />
          <p>
            Developed and maintained APIs, databases, and server-side logic to
            support seamless user experiences
          </p>
        </div>
        <div className='flex gap-2 items-center'>
          <div className=' w-[4px] h-[4px] rounded-full bg-black' />
          <p>
            Collaborated with cross-functional teams to deliver scalable,
            secure, and high-performance web solutions
          </p>
        </div>
      </div>
    </div>
  )
}
