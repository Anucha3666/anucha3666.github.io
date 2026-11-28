import { Link } from 'lucide-react'
import Image from 'next/image'
import { ReactNode } from 'react'
import TeachingStats from './teaching-stats'

function DetailRow({
  label,
  children
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className='grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-6'>
      <dt className='text-sm font-medium text-slate-500 sm:pt-0.5 sm:text-right dark:text-slate-400'>
        {label}
      </dt>
      <dd className='min-w-0 text-slate-900 dark:text-slate-100'>{children}</dd>
    </div>
  )
}

type TeachingProgram = {
  programName: string
  role: string
  courseTitleTh: string
  courseTitleEn: string
  courseUrl: string
  futureSkills: string[]
}

const PROGRAM: TeachingProgram = {
  programName: 'Thailand Skill Bridge',
  role: 'วิทยากร (ภาคปฏิบัติ) รับเชิญพิเศษ',
  courseTitleTh: 'การออกแบบ พัฒนา และบูรณาการแอปพลิเคชันระดับองค์กร',
  courseTitleEn: 'Enterprise Application Design, Development & Integration',
  courseUrl:
    'https://www.stemplus.or.th/boi/courses/8ed1d1a6-ff13-4e6c-bce9-250bff8bc9d8',
  futureSkills: [
    'Application Development',
    'Application Integration',
    'UX/UI Design'
  ]
}

const courseHost = new URL(PROGRAM.courseUrl).hostname.replace(/^www\./, '')

export const ThailandSkillBridge = () => {
  return (
    <div className=' flex w-full justify-center'>
      <Image
        width={300}
        height={800}
        src={
          'https://res.cloudinary.com/dqj0esw62/image/upload/v1795833460/BOI-Stem_beyrgx.webp'
        }
        alt='BOI-Stem++'
        className=' object-cover h-100 w-60'
      />

      <div className=' w-full mt-4 flex flex-col gap-4 min-w-max'>
        <span className=' text-3xl font-bold -mt-2 pl-2 bg-gradient-to-br [-webkit-text-stroke:1px_white] from-orange-600 via-purple-600 to-blue-700 bg-clip-text tabular-nums tracking-tight text-transparent'>
          Thailand Skill Bridge
        </span>

        <div className=' flex justify-center items-center '>
          <Image
            width={300}
            height={200}
            src={
              'https://res.cloudinary.com/dqj0esw62/image/upload/v1795834654/32e25955-0746-4773-83f7-14dfe95bcc0f.png'
            }
            alt='tsb'
            className=' h-12 -mt-2 w-min object-cover mr-4'
          />
          <Image
            width={300}
            height={200}
            src={
              'https://res.cloudinary.com/dqj0esw62/image/upload/v1795834410/a3a3241c-2aa4-4c8f-9723-4b6a6ffd7ddc.png'
            }
            alt='อสวช'
            className=' h-10 w-min object-cover'
          />
          <Image
            width={300}
            height={200}
            src={
              'https://res.cloudinary.com/dqj0esw62/image/upload/v1795835013/BOISTEM_1_ofxz3w.webp'
            }
            alt='boi'
            className=' h-10 w-min object-cover'
          />
          <p className=' snc-logo text-4xl w-[5rem] text-center '>SNC</p>
          <p className=' snc-logo text-4xl w-[5rem] text-center '>99IS</p>
        </div>

        <DetailRow label='บทบาท'>
          <p className='font-medium leading-relaxed'>
            วิทยากร (ภาคปฏิบัติ) รับเชิญพิเศษ
          </p>
        </DetailRow>

        <DetailRow label='ชื่อหลักสูตร'>
          <p className='font-medium leading-relaxed'>{PROGRAM.courseTitleTh}</p>
          <p className='mt-0.5 text-sm text-slate-500 dark:text-slate-400'>
            {PROGRAM.courseTitleEn}
          </p>
        </DetailRow>

        <DetailRow label='Future Skills Set'>
          <ul className='flex flex-wrap gap-2'>
            {PROGRAM.futureSkills.map((skill) => (
              <li
                key={skill}
                className='rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'>
                {skill}
              </li>
            ))}
          </ul>
        </DetailRow>

        <DetailRow label='ลิงก์หลักสูตร'>
          <a
            href={PROGRAM.courseUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='group inline-flex items-center gap-1.5 rounded font-medium text-blue-600 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:text-blue-400 dark:focus-visible:ring-offset-slate-900'>
            <Link size={16} />
            ดูรายละเอียดหลักสูตร
            <span className='sr-only'>(เปิดในแท็บใหม่)</span>
          </a>
          <p className='mt-0.5 text-xs text-slate-400 dark:text-slate-500'>
            {courseHost}
          </p>
        </DetailRow>

        <TeachingStats />
      </div>
    </div>
  )
}
