import { TitleYear } from '../common'
import { FrontEndDeveloperWork } from './99is/front-end-developer'
import { MaintenanceTechnicianWork } from './cat/maintenance-technician'
import { MakerWork } from './scan/maker'
import { MarketingWork } from './scan/marketing'
import { FullStackDeveloperWork } from './seren/full-stack-developer'

export const DATA_WORK_EXPERIENCE = [
  {
    title: <TitleYear year='2026' />,
    content: <MarketingWork />
  },
  {
    title: <TitleYear year='2025' />,
    content: <FullStackDeveloperWork />
  },
  {
    title: <TitleYear year='2023' />,
    content: <FrontEndDeveloperWork />
  },
  {
    title: <TitleYear year='2021' />,
    content: <MakerWork />
  },
  {
    title: <TitleYear year='2018' />,
    content: <MaintenanceTechnicianWork />
  }
]
