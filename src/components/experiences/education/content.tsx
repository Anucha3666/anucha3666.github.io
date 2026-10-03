import { ExperienceHeader, TitleYear } from '../common'
import { PrimaryEducation } from './bnm'
import { LowerSecondarySchool } from './pc'
import { BSMechatronicsRobotics } from './rmutto'
import { RobotIntlStudent } from './setc'
import { HVCMechatronicsRobotics, VCElectronics } from './utc'

export const DATA_EDUCATION_EXPERIENCE = [
  {
    title: <TitleYear strat='2021' end='2024' />,
    header: (
      <ExperienceHeader
        logoUrl={
          'https://res.cloudinary.com/dqj0esw62/image/upload/v1785741758/logo_dhh7tr.png'
        }
        label='B.S. in Mechatronics and Robotics Engineering'
        placeName='Rajamangala University of Technology Tawan-ok'
        location='Chon Buri, TH'
      />
    ),
    summary:
      'Completed a Bachelor of Science in Mechatronics and Robotics Engineering, developing interdisciplinary knowledge in mechanical systems, electronics, automation, control systems, and robotics.',
    content: <BSMechatronicsRobotics />
  },
  {
    title: <TitleYear strat='2019' end='2021' />,
    header: [
      <div key={'Uttaradit Technical College'}>
        <ExperienceHeader
          logoUrl={
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREHKUN1ZiTYjAhWQKgq-y0YEaGvk8Ds1JvuA&s'
          }
          label='Higher Vocational Certificate in Mechatronics and Robotics'
          placeName='Uttaradit Technical College'
          location='Uttaradit, TH'
        />
      </div>,
      <div key={'Sichuan Engineering Technical College'}>
        <ExperienceHeader
          logoUrl={
            'https://tethys-engineering.pnnl.gov/sites/default/files/taxonomy-images/scetc-logo.jpg'
          }
          label='Robot International Student Program'
          placeName='Sichuan Engineering Technical College'
          location='Sichuan, CN'
        />
      </div>
    ],
    summary: ['', ''],
    content: [
      <div key={'HVCMechatronicsRobotics'}>
        <HVCMechatronicsRobotics />
      </div>,
      <div key={'RobotIntlStudent'}>
        <RobotIntlStudent />
      </div>
    ]
  },
  {
    title: <TitleYear strat='2016' end='2019' />,
    header: (
      <ExperienceHeader
        logoUrl={
          'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREHKUN1ZiTYjAhWQKgq-y0YEaGvk8Ds1JvuA&s'
        }
        label='Vocational Certificate in Electronics'
        placeName='Uttaradit Technical College'
        location='Uttaradit, TH'
      />
    ),
    summary: '',
    content: <VCElectronics />
  },
  {
    title: <TitleYear strat='2013' end='2016' />,
    header: (
      <ExperienceHeader
        logoUrl={'/images/experience/education/pc.jpg'}
        label='Lower Secondary School (Matthayom 1-3) - Arts Major'
        placeName='Phichai School'
        location='Uttaradit, TH'
      />
    ),
    summary: '',
    content: <LowerSecondarySchool />
  },
  {
    title: <TitleYear strat='2007' end='2013' />,
    header: (
      <ExperienceHeader
        logoUrl={'/images/experience/education/bnm.jpg'}
        label='Primary Education (Prathom 1-6)'
        placeName='Bannaimuang School'
        location='Uttaradit, TH'
      />
    ),
    summary: '',
    content: <PrimaryEducation />
  }
]
