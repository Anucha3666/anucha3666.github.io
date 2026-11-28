import { cloudinaryImage } from '@/lib/cloudinary'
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
        logoUrl={cloudinaryImage(
          'https://res.cloudinary.com/dqj0esw62/image/upload/v1785741758/logo_dhh7tr.png',
          128
        )}
        label='B.S. in Mechatronics and Robotics Engineering'
        placeName='Rajamangala University of Technology Tawan-ok'
        location='Chon Buri, TH'
      />
    ),
    summary:
      'Pursued a Bachelor of Science in Mechatronics and Robotics Engineering, building on the vocational foundation from earlier years with deeper study in mechanical design, electronics, embedded systems, control theory, automation, and robotics. Worked across disciplines, from hardware and circuits to programming, and applied that blend in hands-on projects where machines, sensors, and software had to work together as a single system. The program shaped the engineering mindset that later carried into industrial IoT, production monitoring, and robotics work in industry.',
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
    summary: [
      'Continued from electronics into a Higher Vocational Certificate in Mechatronics and Robotics, combining mechanical, electrical, and programming skills into one discipline. Studied PLC and industrial automation, sensors and actuators, pneumatics, and robot control through workshop-based learning, where most of the coursework meant building, wiring, and debugging real machines rather than only reading about them.',
      'Took part in the Robot International Student Program at Sichuan Engineering Technical College in China, studying robotics in a foreign academic environment. Worked alongside international classmates, adapted to a new language and culture, and saw robotics practice from a different technical perspective, an experience that built independence, adaptability, and cross-cultural communication skills.'
    ],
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
    summary:
      'Studied electronics at the vocational level, learning to read schematics, build and test circuits, use measuring instruments, and diagnose faults in electronic equipment. Learning was workshop-driven, with regular practice in soldering, assembling, and troubleshooting. Gained real-world exposure through a vocational internship at CAT Telecom in 2018, working in the field and in the network operations room, which complemented the classroom with experience on live communications infrastructure.',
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
    summary:
      'Completed Matthayom 1-3 in the Arts program at Phichai School, with a focus on languages and social studies alongside general science and mathematics. Built habits of reading, writing, and communicating clearly, and developed a growing interest in technology that led to the decision to move into vocational and engineering education afterward.',
    content: <LowerSecondarySchool />
  },
  {
    title: <TitleYear strat='2007' end='2013' />,
    header: (
      <ExperienceHeader
        logoUrl={'/images/experience/education/bnm.webp'}
        label='Primary Education (Prathom 1-6)'
        placeName='Bannaimuang School'
        location='Uttaradit, TH'
      />
    ),
    summary:
      'Completed Prathom 1-6 at Bannaimuang School in Uttaradit, building the foundations in Thai language, mathematics, science, and social studies, along with early habits of curiosity and learning together with classmates.',
    content: <PrimaryEducation />
  }
]
