import { TitleYear } from '../common'
import { PrimaryEducation } from './bnm'
import { LowerSecondarySchool } from './pc'
import { BSMechatronicsRobotics } from './rmutto'
import { RobotIntlStudent } from './setc'
import { HVCMechatronicsRobotics, VCElectronics } from './utc'

export const DATA_EDUCATION_EXPERIENCE = [
  {
    title: <TitleYear year='2021' />,
    content: <BSMechatronicsRobotics />
  },
  {
    title: <TitleYear year='2019' />,
    content: (
      <div className=' flex flex-col gap-12'>
        <HVCMechatronicsRobotics />
        <RobotIntlStudent />
      </div>
    )
  },
  {
    title: <TitleYear year='2016' />,
    content: <VCElectronics />
  },
  {
    title: <TitleYear year='2013' />,
    content: <LowerSecondarySchool />
  },
  {
    title: <TitleYear year='2007' />,
    content: <PrimaryEducation />
  }
]
