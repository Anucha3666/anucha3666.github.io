import { ExperienceHeader } from '../../common'
import GolfMarketingRoles from './marketing/golf-marketing-roles'
import { ThailandSkillBridge } from './marketing/thailand-skill-bridge'

export const MarketingWork = () => {
  return (
    <div className=' w-fullpy-2 gap-2 flex flex-col justify-center items-start'>
      <ExperienceHeader
        text={'SCAN'}
        label='Marketing'
        placeName='SNC Creativity Anthology co., ltd. (SNC)'
        location='Rayong, TH'
        isCompany
      />
      <div className=' pl-2 flex flex-col gap-2'>
        {/* //? BOI-Stem++ */}
        <ThailandSkillBridge />

        {/* //? HERMES GOLF CLUB */}
        <GolfMarketingRoles />

        <div className='w-full rounded-full bg-gray-400 h-1' />

        <div className='flex gap-2 items-center'>
          <div className=' w-[4px] h-[4px] rounded-full bg-black' />
          <p>
            Developed marketing plans and communication strategies to support
            brand awareness and sales growth
          </p>
        </div>

        <div className='flex gap-2 items-center'>
          <div className=' w-[4px] h-[4px] rounded-full bg-black' />
          <p>
            Designed and prepared marketing materials, product presentations,
            brochures, and digital content for customer engagement
          </p>
        </div>

        <div className='flex gap-2 items-center'>
          <div className=' w-[4px] h-[4px] rounded-full bg-black' />
          <p>
            Supported market research, customer communication, and coordination
            with related departments to improve marketing effectiveness
          </p>
        </div>
      </div>
    </div>
  )
}
