import { cn } from '@/lib/utils'
import Image from 'next/image'

type Role = {
  title: string
  description: string
}

/**
 * จัดตำแหน่งตามความยาวข้อความ:
 * - แถวบน (กว้างสุด ยื่นเข้าหาจุดศูนย์กลางได้)  → ข้อความยาว
 * - 2 แถวกลาง (แคบ ถอยออกจากรูป)             → ข้อความสั้น
 * - แถวล่าง (กว้างปานกลาง)                    → ข้อความกลาง ๆ
 */
const LEFT_ROLES: Role[] = [
  {
    title: 'Data Analytics Web',
    description:
      "Built a website to analyze data from We Love Golf's program, applying my development background to create tools that support marketing."
  },
  {
    title: 'Customer Growth',
    description: 'Identified and expanded into new customer segments.'
  },
  {
    title: 'Course Operations',
    description: 'Coordinated and supported golf course operations.'
  },
  {
    title: 'LINE Official Account',
    description:
      "Co-developed the golf course's LINE Official Account for customer communication."
  }
]

const RIGHT_ROLES: Role[] = [
  {
    title: 'Market Research',
    description:
      'Analyzed the market and competitors to shape the golf course’s marketing strategy.'
  },
  {
    title: 'Digital Marketing',
    description: 'Planned and executed digital marketing.'
  },
  {
    title: 'Storyboard & Content',
    description: 'Wrote storyboards and produced content.'
  },
  {
    title: 'SEO',
    description: 'Audited and improved SEO for the golf course website.'
  }
]

type Side = 'left' | 'right'

/**
 * ระยะของแต่ละแถว (index 0 = บนสุด)
 * ค่าลบ = ยื่นเข้าหาจุดศูนย์กลาง, ค่าบวก = ถอยออกจากรูป
 */
const ROW_OFFSET: Record<Side, string[]> = {
  left: ['lg:-mr-10', 'lg:mr-8', 'lg:mr-12', 'lg:mr-8'],
  right: ['lg:-ml-10', 'lg:ml-10', 'lg:ml-18', 'lg:ml-12']
}

const GOLD_TEXT =
  'bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent'
const GOLD_BORDER =
  'bg-gradient-to-br from-amber-200/80 via-yellow-600/30 to-amber-500/80'

function SpeechBubble({
  role,
  side,
  index
}: {
  role: Role
  side: Side
  index: number
}) {
  const tailClass =
    side === 'left'
      ? '-right-[7px] border-r border-t'
      : '-left-[7px] border-b border-l'

  return (
    <li className={cn(ROW_OFFSET[side][index])}>
      <div
        className='motion-safe:animate-[float-bubble_6s_ease-in-out_infinite]'
        style={{
          animationDelay: `${(side === 'left' ? index : index + 4) * -0.75}s`
        }}>
        <div
          className={cn(
            'rounded-2xl p-px shadow-lg shadow-black/40 transition-shadow duration-300 hover:shadow-[0_0_28px_rgba(251,191,36,0.25)]',
            GOLD_BORDER
          )}>
          <div className='relative rounded-2xl bg-neutral-950/90 px-4 py-3 backdrop-blur-sm'>
            <p
              className={cn(
                'font-serif text-md font-semibold tracking-wide',
                GOLD_TEXT
              )}>
              {role.title}
            </p>
            <p className='mt-1 text-xs leading-relaxed text-stone-300'>
              {role.description}
            </p>
            <span
              aria-hidden='true'
              className={cn(
                'absolute top-1/2 hidden h-3 w-3 -translate-y-1/2 rotate-45 border-amber-300/60 bg-neutral-950 lg:block',
                tailClass
              )}
            />
          </div>
        </div>
      </div>
    </li>
  )
}

function BubbleList({
  roles,
  side,
  className
}: {
  roles: Role[]
  side: Side
  className?: string
}) {
  return (
    <ul
      className={cn(
        'grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6',
        side === 'left' && 'lg:text-right',
        className
      )}>
      {roles.map((role, i) => (
        <SpeechBubble key={role.title} role={role} side={side} index={i} />
      ))}
    </ul>
  )
}

export default function GolfMarketingRoles() {
  return (
    <section
      aria-labelledby='golf-roles-heading'
      className='relative w-full overflow-hidden rounded-3xl bg-gradient-to-b p-2 pt-12'>
      <h2 id='golf-roles-heading' className='sr-only'>
        My role at Hermes Golf Club
      </h2>

      <div
        aria-hidden='true'
        className='absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/80 to-transparent'
      />

      <div className='absolute top-4 flex w-full items-center justify-center -ml-2'>
        <Image
          width={300}
          height={300}
          src='https://www.hermesgolfclub.com/assets/HermesGolfClub_Logo_002.Dob4MrZR.webp'
          alt='Hermes Golf Club'
          className='h-38 w-auto object-contain'
        />
      </div>

      <div className='relative flex items-center justify-center gap-8'>
        <div className='grid grid-cols-2 gap-70'>
          <BubbleList roles={LEFT_ROLES} side='left' />
          <BubbleList roles={RIGHT_ROLES} side='right' />
        </div>

        <div className='absolute top-30'>
          <div className='relative flex justify-center'>
            <div
              aria-hidden='true'
              className='absolute inset-x-0 top-1/2 mx-auto h-62 w-62 -translate-y-1/2 rounded-full bg-amber-400/20 blur-3xl'
            />
            <div
              aria-hidden='true'
              className='absolute inset-x-0 top-1/2 mx-auto h-80 w-80 -translate-y-1/2 rounded-full border border-amber-300/20'
            />
            <Image
              width={400}
              height={400}
              src='https://res.cloudinary.com/dqj0esw62/image/upload/v1795839569/golf_nsaye0.webp'
              alt='Me at the golf course'
              className='relative h-76 w-auto object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            />
          </div>
        </div>
      </div>
    </section>
  )
}
