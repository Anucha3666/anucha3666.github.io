import { CAT_LOGO_IMAGE } from '@/constants'
import { ExperienceHeader, TitleYear } from '../common'
import { FrontEndDeveloperWork } from './99is/front-end-developer'
import { MaintenanceTechnicianWork } from './cat/maintenance-technician'
import { MakerWork } from './scan/maker'
import { MarketingWork } from './scan/marketing'
import { FullStackDeveloperWork } from './seren/full-stack-developer'

export const DATA_WORK_EXPERIENCE = [
  {
    title: <TitleYear strat='2021' />,
    header: (
      <ExperienceHeader
        text={'SNC'}
        label='Software Engineer'
        // label='Full Stack Developer | Marketing'
        placeName='SNC Former Public Company Limited'
        location='Rayong, TH'
        isCompany
      />
    ),
    summary:
      "Began on the factory floor assembling air conditioning units, then moved into technical drafting for copper pipe manufacturing, designing parts and inspection jigs. Stepped in to cover a gap in the company's IIoT team and ended up staying — building real-time production monitoring systems, energy and cost-tracking platforms, audit scheduling tools, booking systems, and a 3D digital-twin platform for an automated paint shop. Took on a leading role in major company-wide projects, traveled domestically and internationally to support implementation and sales, and contributed to a durian export initiative covering both field operations and system development. Also helped develop a manufacturing execution system for a plastics factory and supported an internal humanoid robotics initiative. Currently contributing to brand communications and marketing materials.",
    content: (
      <div className=''>
        <MarketingWork />
        <FullStackDeveloperWork />
        <FrontEndDeveloperWork />
        <MakerWork />
      </div>
    )
  },
  {
    title: <TitleYear end='2018' />,
    header: (
      <ExperienceHeader
        logoUrl={CAT_LOGO_IMAGE}
        label='Maintenance technician (Internship)'
        placeName='The Communications Authority of Thailand (CAT)'
        location='Uttaradit, TH'
        isCompany
      />
    ),
    summary:
      "Completed a vocational internship at CAT Telecom (now part of NT – National Telecom, following the merger with TOT), Thailand's national telecommunications provider. Went out into the field to repair and install customer internet connections, and worked inside the network operations room handling cable repairs and infrastructure maintenance. Also took on a teaching role, guiding visiting students from other vocational colleges through facility tours and explaining how the network systems worked.",
    content: <MaintenanceTechnicianWork />
  }
]

// {
//   title: <TitleYear end='2026' />,
//   content: <MarketingWork />
// },
// {
//   title: <TitleYear end='2025' />,
//   content: <FullStackDeveloperWork />
// },
// {
//   title: <TitleYear end='2023' />,
//   content: <FrontEndDeveloperWork />
// },
// {
//   title: <TitleYear end='2021' />,
//   content: <MakerWork />
// },
