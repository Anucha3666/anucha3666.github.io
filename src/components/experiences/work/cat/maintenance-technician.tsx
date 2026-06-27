import { CAT_LOGO_IMAGE } from '@/constants'
import { ExperienceHeader } from '../../common'

export const MaintenanceTechnicianWork = () => {
  return (
    <div className=' w-fullpy-2 gap-2 flex flex-col justify-center items-start'>
      <ExperienceHeader
        logoUrl={CAT_LOGO_IMAGE}
        label='Maintenance technician (Internship)'
        placeName='The Communications Authority of Thailand (CAT)'
        location='Uttaradit, TH'
        isCompany
      />

      <div className=' pl-2'>
        {[
          'Provided customer service and resolved technical issues',
          'Conducted training sessions for students on telecommunication systems',
          'Installed and repaired fiber optic cables',
          'Troubleshot and maintained telecommunication network systems',
          'Performed routine maintenance on communication equipment and network infrastructure',
          'Installed and upgraded various signal cable systems',
          'Documented maintenance activities and prepared technical reports'
        ]?.map((info, i) => (
          <div key={i} className='flex gap-2 items-center'>
            <div className=' w-[4px] h-[4px] rounded-full bg-black' />
            <p>{info}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
