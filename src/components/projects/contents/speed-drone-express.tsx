import { cn } from '@/lib/utils'
import {
  Camera,
  Check,
  CreditCard,
  Cuboid,
  Gauge,
  KeyRound,
  Layers,
  LifeBuoy,
  MapPin,
  Orbit,
  PackageCheck,
  PlaneTakeoff,
  Play,
  Radar,
  RefreshCw,
  ShieldCheck,
  Timer,
  Zap,
  type LucideIcon
} from 'lucide-react'
import Image from 'next/image'
import { SectionTitle } from '../section-title'

/**
 * Detailed content for the Speed Drone Express project modal.
 *
 * Status, role, tech stack and highlights live in the project's `overview`.
 * Facts come from the project README and build output.
 * Do not add metrics (users, % improvements) unless they are verified.
 *
 * To do before publishing:
 * - Set DEMO_URL to the real deployed address.
 * - Put the screenshots in public/images/projects/sde/ (see `screens`).
 */

const DEMO_URL = 'https://speed-drone-express.vercel.app'
const DEMO_FLIGHT_URL = `${DEMO_URL}/track/SDE-DEMO01`

const card = 'rounded-2xl border border-zinc-200/80 dark:border-white/10'
const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300'

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const stats = [
  { value: '4', label: 'Camera modes' },
  { value: '5', label: 'Simulated drones' },
  { value: '3', label: 'Drone hubs' },
  { value: '~2.5 min', label: 'One flight at 1× speed' },
  { value: '20 s', label: 'Cancel window before take-off' },
  { value: '~99 kB', label: 'First-load JS on the home page' }
]

const features: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Cuboid,
    title: 'Live 3D tracking',
    description:
      'A city generated entirely in code, with buildings, roads, a river and hubs. A quad-copter with spinning rotors flies a coloured route.'
  },
  {
    icon: Camera,
    title: 'Four cameras, full control',
    description:
      'Chase, Drone cam, Top and Free view. Pause, run at 1×, 5× or 20×, and flip the whole scene to night.'
  },
  {
    icon: Gauge,
    title: 'HUD, timeline and mini map',
    description:
      'A heads-up display, a status timeline and a small 2D map all follow the drone at the same moment.'
  },
  {
    icon: PackageCheck,
    title: 'Booking that feels real',
    description:
      'Sender and receiver details, two map pins, a quote, then a mock checkout with order history and cancellation.'
  },
  {
    icon: KeyRound,
    title: 'Customer and admin roles',
    description:
      'Route guards keep customers out of admin. Admins see totals, fleet and battery status, every shipment and a 3D city overview.'
  },
  {
    icon: ShieldCheck,
    title: 'Payment safe by design',
    description:
      'The checkout accepts only the public test card, so a real card number can never be typed in by mistake. Nothing leaves the browser.'
  }
]

const journey: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: MapPin,
    title: 'Book',
    description:
      'Fill in sender, receiver and weight, drop two pins on the map and get a quote.'
  },
  {
    icon: CreditCard,
    title: 'Pay',
    description:
      'Check out with the public test card. Nothing real is charged or stored.'
  },
  {
    icon: Timer,
    title: 'Hold',
    description: 'A 20-second window where the order can still be cancelled.'
  },
  {
    icon: PlaneTakeoff,
    title: 'Take-off',
    description: 'The drone leaves the hub and the 3D tracker comes alive.'
  },
  {
    icon: Orbit,
    title: 'Follow',
    description:
      'Switch cameras, change speed or flip to night while the timeline and mini map stay in sync until drop-off.'
  },
  {
    icon: Radar,
    title: 'Oversee',
    description:
      'An admin sees the same parcel in the shipment list and in the 3D city overview.'
  }
]

const decisions: {
  icon: LucideIcon
  title: string
  challenge: string
  approach: string
}[] = [
  {
    icon: RefreshCw,
    title: 'Refresh-proof flights',
    challenge: 'A demo that starts over when the page reloads feels fake.',
    approach:
      'Position is a pure function of stored elapsed time. A 200 ms ticker advances each flight clock by dt × speed and redux-persist keeps it, so a reload resumes mid-air.'
  },
  {
    icon: Zap,
    title: 'Heavy 3D, light first load',
    challenge:
      'Three.js is large, and most visitors never open a tracking page.',
    approach:
      'The scene loads through next/dynamic with SSR off, only on tracking and admin pages. The home page never downloads the three.js chunk.'
  },
  {
    icon: Layers,
    title: 'A whole city in a few draw calls',
    challenge: 'A dense 3D city can make phones stutter.',
    approach:
      'Buildings and roads are instanced meshes. A Low / High switch trims pixel ratio, shadows, rain and traffic, and phones start on Low.'
  },
  {
    icon: LifeBuoy,
    title: 'Fail soft',
    challenge:
      'Some browsers have no WebGL, and local storage can be blocked or corrupted.',
    approach:
      'Without WebGL the tracking page shows the 2D Leaflet map instead. Broken browser storage is covered by an end-to-end test.'
  }
]

const flightSnippet = `// A drone stores no position, only how long it has been flying.
const progress = Math.min(elapsed / flight.duration, 1)
const position = pointAlong(flight.route, progress)

// Reload the page: the same elapsed time gives the same position.`

const tested = [
  'Full customer flow',
  'Invalid input',
  'Role guards',
  'Refresh mid-flight',
  'Broken browser storage',
  'Demo-only payment rule',
  'Lazy-loaded 3D bundle',
  'Layouts at 375 / 768 / 1440 px'
]

const screens: {
  file: string
  alt: string
  caption: string
  wide?: boolean
}[] = [
  {
    file: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797042378/track-3d_w4lym4.webp',
    alt: 'Live 3D drone tracking with HUD, timeline and camera controls',
    caption: 'Live 3D tracking',
    wide: true
  },
  {
    file: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797042376/admin_ljd8oz.webp',
    alt: 'Admin page with fleet status, shipments and 3D city overview',
    caption: 'Admin overview'
  },
  {
    file: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797042378/send-package_vauqp9.webp',
    alt: 'Send package page with map pins for pick-up and drop-off',
    caption: 'Booking with map pins'
  },
  {
    file: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797042196/login_khwhda.webp',
    alt: 'Login and register page with sliding glass panel',
    caption: 'Login and register',
    wide: true
  }
]

const credentials = [
  ['customer', 'customer@sde.demo / demo1234'],
  ['admin', 'admin@sde.demo / demo1234'],
  ['test card', '4242 4242 4242 4242, any future date, any 3-digit CVV']
]

/* ------------------------------------------------------------------ */
/* Hero illustration                                                   */
/* ------------------------------------------------------------------ */

const ROUTE = 'M 90 190 C 250 20, 550 20, 710 190'

// [x, width, height] of each skyline block
const skyline: [number, number, number][] = [
  [0, 34, 55],
  [34, 28, 85],
  [62, 56, 70],
  [118, 30, 80],
  [148, 40, 90],
  [188, 36, 120],
  [224, 30, 100],
  [254, 44, 140],
  [298, 32, 110],
  [330, 40, 150],
  [370, 34, 120],
  [404, 46, 160],
  [450, 30, 125],
  [480, 40, 145],
  [520, 34, 110],
  [554, 38, 130],
  [592, 34, 100],
  [626, 30, 85],
  [656, 34, 62],
  [690, 40, 70],
  [730, 34, 90],
  [764, 36, 60]
]

const stars: [number, number][] = [
  [60, 30],
  [118, 78],
  [170, 40],
  [240, 24],
  [330, 46],
  [420, 22],
  [500, 40],
  [570, 24],
  [640, 56],
  [690, 26],
  [780, 70],
  [30, 92]
]

const FlightHero = () => (
  <div className='overflow-hidden rounded-3xl border border-white/10 bg-zinc-950'>
    <style>{`
      @media (prefers-reduced-motion: reduce) { .sde-motion { display: none; } }
      @media (prefers-reduced-motion: no-preference) { .sde-still { display: none; } }
    `}</style>

    <div className='relative'>
      <svg
        viewBox='0 0 800 260'
        role='img'
        aria-label='Illustration of a delivery drone flying over a city skyline from a hub to a drop-off point'
        className='block h-auto w-full'>
        <defs>
          <linearGradient id='sde-sky' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0' stopColor='#0b1220' />
            <stop offset='0.65' stopColor='#12294a' />
            <stop offset='1' stopColor='#1e3a6e' />
          </linearGradient>
          <linearGradient id='sde-route' x1='0' y1='0' x2='1' y2='0'>
            <stop offset='0' stopColor='#38bdf8' />
            <stop offset='1' stopColor='#a78bfa' />
          </linearGradient>
          <radialGradient id='sde-glow'>
            <stop offset='0' stopColor='#38bdf8' stopOpacity='0.55' />
            <stop offset='1' stopColor='#38bdf8' stopOpacity='0' />
          </radialGradient>
          <pattern
            id='sde-windows'
            width='8'
            height='10'
            patternUnits='userSpaceOnUse'>
            <rect x='2' y='3' width='3' height='4' fill='#fde68a' />
          </pattern>
          <g id='sde-drone'>
            <circle r='18' fill='url(#sde-glow)' />
            <path d='M 0 3 V 8' stroke='#94a3b8' strokeWidth='1' />
            <rect x='-3.5' y='8' width='7' height='6' rx='1' fill='#f59e0b' />
            <rect x='-8' y='-3' width='16' height='6' rx='3' fill='#e0f2fe' />
            <path
              d='M -5 -3 V -6 M 5 -3 V -6'
              stroke='#e0f2fe'
              strokeWidth='1.5'
            />
            <path
              d='M -14 -7 H -2 M 2 -7 H 14'
              stroke='#7dd3fc'
              strokeWidth='2'
              strokeLinecap='round'>
              <animate
                attributeName='opacity'
                values='1;0.35;1'
                dur='0.18s'
                repeatCount='indefinite'
              />
            </path>
          </g>
        </defs>

        <rect width='800' height='260' fill='url(#sde-sky)' />

        {stars.map(([x, y]) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r='1'
            fill='#fff'
            opacity='0.6'
          />
        ))}
        <circle cx='742' cy='44' r='22' fill='#e2e8f0' opacity='0.08' />
        <circle cx='742' cy='44' r='12' fill='#e2e8f0' opacity='0.85' />

        {skyline.map(([x, w, h], i) => (
          <g key={x}>
            <rect x={x} y={260 - h} width={w - 2} height={h} fill='#0a1020' />
            <rect
              x={x}
              y={260 - h}
              width={w - 2}
              height={h}
              fill='url(#sde-windows)'
              opacity={0.22 + (i % 4) * 0.08}
            />
          </g>
        ))}

        {/* hub and drop-off markers */}
        <circle cx='90' cy='190' r='8' fill='#38bdf8' opacity='0.25' />
        <circle cx='90' cy='190' r='3.5' fill='#38bdf8' />
        <text
          x='90'
          y='216'
          textAnchor='middle'
          fontSize='11'
          fontWeight='700'
          letterSpacing='1.5'
          fill='#bae6fd'>
          HUB
        </text>
        <circle cx='710' cy='190' r='8' fill='#a78bfa' opacity='0.25' />
        <circle cx='710' cy='190' r='3.5' fill='#a78bfa' />
        <text
          x='710'
          y='216'
          textAnchor='middle'
          fontSize='11'
          fontWeight='700'
          letterSpacing='1.5'
          fill='#ddd6fe'>
          DROP
        </text>

        {/* planned route */}
        <path
          d={ROUTE}
          fill='none'
          stroke='#38bdf8'
          strokeOpacity='0.35'
          strokeWidth='2'
          strokeDasharray='4 7'
          strokeLinecap='round'
        />

        {/* animated version */}
        <path
          className='sde-motion'
          d={ROUTE}
          fill='none'
          stroke='url(#sde-route)'
          strokeWidth='3'
          strokeLinecap='round'
          pathLength='1'
          strokeDasharray='1'
          strokeDashoffset='1'>
          <animate
            attributeName='stroke-dashoffset'
            values='1;0;0'
            keyTimes='0;0.9;1'
            dur='9s'
            repeatCount='indefinite'
          />
        </path>
        <g className='sde-motion'>
          <use href='#sde-drone' />
          <animateMotion
            path={ROUTE}
            dur='9s'
            repeatCount='indefinite'
            calcMode='linear'
            keyPoints='0;1;1'
            keyTimes='0;0.9;1'
          />
        </g>

        {/* still version for people who prefer reduced motion */}
        <g className='sde-still'>
          <path
            d={ROUTE}
            fill='none'
            stroke='url(#sde-route)'
            strokeWidth='3'
            strokeLinecap='round'
          />
          <use href='#sde-drone' x='400' y='62.5' />
        </g>
      </svg>

      <span className='absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-semibold tracking-widest text-sky-200 backdrop-blur'>
        <span className='relative flex h-2 w-2'>
          <span className='absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75 motion-safe:animate-ping' />
          <span className='relative inline-flex h-2 w-2 rounded-full bg-sky-400' />
        </span>
        LIVE 3D TRACKING
      </span>
    </div>

    <div className='flex flex-col gap-4 border-t border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6'>
      <div>
        <p className='text-lg font-bold text-white'>
          Book it. Pay it. Watch it fly.
        </p>
        <p className='mt-1 text-sm text-zinc-400'>
          Runs entirely in the browser. No backend, no API keys, no real
          payments.
        </p>
      </div>
      <a
        href={DEMO_FLIGHT_URL}
        target='_blank'
        rel='noopener noreferrer'
        className={cn(
          'inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-400',
          focusRing
        )}>
        <Play className='h-4 w-4 fill-current' />
        Watch the demo flight
      </a>
    </div>
  </div>
)

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

export const SpeedDroneExpressContent = () => {
  return (
    <div className='space-y-12'>
      <FlightHero />

      {/* Brief */}
      <section className={cn(card, 'p-6')}>
        <SectionTitle>The brief</SectionTitle>
        <p className='leading-7 text-zinc-600 dark:text-zinc-400'>
          A business-school student needed a bachelor&apos;s capstone that felt
          like a real product: a drone delivery service people could click
          through, without real drones, servers or payments behind it. So the
          whole service is simulated in the browser, with believable booking,
          tracking and admin flows driven by mock data. The centrepiece is a 3D
          tracker that makes the idea understandable at a glance.
        </p>
        <ol className='mt-5 grid gap-3 sm:grid-cols-2'>
          {[
            [
              '2024',
              'Commissioned. First version with the home page and the login and register design.'
            ],
            [
              '2026',
              'Revisited and finished: full booking flow, orders, admin and the 3D tracker.'
            ]
          ].map(([year, text]) => (
            <li
              key={year}
              className='flex gap-4 rounded-xl border border-zinc-200/80 px-4 py-3 dark:border-white/10'>
              <span className='bg-[linear-gradient(90deg,#0ea5e9,#6366f1)] bg-clip-text text-lg font-extrabold text-transparent'>
                {year}
              </span>
              <span className='text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                {text}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Numbers */}
      <section>
        <SectionTitle>By the numbers</SectionTitle>
        <div className='grid grid-cols-2 gap-3 md:grid-cols-3'>
          {stats.map(({ value, label }) => (
            <div key={label} className={cn(card, 'p-5 dark:bg-white/[0.02]')}>
              <p className='bg-[linear-gradient(90deg,#0ea5e9,#6366f1)] bg-clip-text text-3xl font-extrabold text-transparent'>
                {value}
              </p>
              <p className='mt-1 text-sm text-zinc-600 dark:text-zinc-400'>
                {label}
              </p>
            </div>
          ))}
        </div>
        <p className='mt-3 text-xs text-zinc-500 dark:text-zinc-500'>
          Counts describe the simulation, not real-world usage.
        </p>
      </section>

      {/* Features */}
      <section>
        <SectionTitle>Features</SectionTitle>
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className={cn(
                card,
                'p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-white/[0.02]'
              )}>
              <div className='mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300'>
                <Icon className='h-5 w-5' />
              </div>
              <h5 className='font-bold text-zinc-950 dark:text-white'>
                {title}
              </h5>
              <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Journey */}
      <section>
        <SectionTitle>From click to delivery</SectionTitle>
        <ol className='relative ml-5 border-l border-zinc-200 dark:border-white/10'>
          {journey.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className='relative pb-8 pl-8 last:pb-0'>
              <span className='absolute -left-[18px] top-0 flex h-9 w-9 items-center justify-center rounded-full border border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-400/30 dark:bg-sky-950 dark:text-sky-300'>
                <Icon className='h-4 w-4' />
              </span>
              <p className='text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-300'>
                Step {index + 1}
              </p>
              <h5 className='font-bold text-zinc-950 dark:text-white'>
                {title}
              </h5>
              <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                {description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Under the hood */}
      <section>
        <SectionTitle>Under the hood</SectionTitle>
        <div className='grid gap-4 md:grid-cols-2'>
          {decisions.map(({ icon: Icon, title, challenge, approach }) => (
            <div key={title} className={cn(card, 'p-5')}>
              <div className='mb-3 flex items-center gap-3'>
                <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300'>
                  <Icon className='h-4 w-4' />
                </div>
                <h5 className='font-bold text-zinc-950 dark:text-white'>
                  {title}
                </h5>
              </div>
              <p className='text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-500'>
                Challenge
              </p>
              <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                {challenge}
              </p>
              <p className='mt-3 text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-300'>
                Approach
              </p>
              <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                {approach}
              </p>
            </div>
          ))}
        </div>

        <figure className='mt-4 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950'>
          <figcaption className='flex items-center gap-2 border-b border-white/10 px-4 py-2.5'>
            <span className='h-2.5 w-2.5 rounded-full bg-red-400/80' />
            <span className='h-2.5 w-2.5 rounded-full bg-amber-400/80' />
            <span className='h-2.5 w-2.5 rounded-full bg-emerald-400/80' />
            <span className='ml-2 text-xs text-zinc-500'>
              the idea, simplified
            </span>
          </figcaption>
          <pre className='overflow-x-auto p-4 text-[13px] leading-6 text-zinc-300'>
            <code>{flightSnippet}</code>
          </pre>
        </figure>
      </section>

      {/* Tests */}
      <section>
        <SectionTitle>Tested end to end</SectionTitle>
        <p className='mb-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
          Playwright tests run against a production build and cover:
        </p>
        <ul className='flex flex-wrap gap-2'>
          {tested.map((item) => (
            <li
              key={item}
              className='inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 px-3 py-1.5 text-sm text-zinc-700 dark:border-white/10 dark:text-zinc-300'>
              <Check className='h-3.5 w-3.5 text-emerald-500' />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Screens */}
      <section>
        <SectionTitle>Screens</SectionTitle>
        <div className='grid gap-4 sm:grid-cols-2'>
          {screens.map(({ file, alt, caption, wide }) => (
            <figure
              key={file}
              className={cn(card, 'overflow-hidden', wide && 'sm:col-span-2')}>
              <Image
                src={file}
                alt={alt}
                width={1440}
                height={900}
                sizes={
                  wide
                    ? '(min-width: 1024px) 900px, 100vw'
                    : '(min-width: 1024px) 440px, 100vw'
                }
                className='h-auto w-full'
              />
              <figcaption className='px-4 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300'>
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Try it */}
      <section>
        <SectionTitle>Try it yourself</SectionTitle>
        <div className='grid gap-4 md:grid-cols-2'>
          <div className={cn(card, 'flex flex-col justify-between p-6')}>
            <div>
              <h5 className='font-bold text-zinc-950 dark:text-white'>
                The 30-second look
              </h5>
              <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                No sign-in needed. A demo drone flies in a loop, so there is
                always something to watch. Try the cameras, 20× speed and night
                mode.
              </p>
            </div>
            <a
              href={DEMO_FLIGHT_URL}
              target='_blank'
              rel='noopener noreferrer'
              className={cn(
                'mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-400',
                focusRing
              )}>
              <Play className='h-4 w-4 fill-current' />
              Open SDE-DEMO01
            </a>
          </div>

          <div className='overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950'>
            <div className='flex items-center gap-2 border-b border-white/10 px-4 py-2.5'>
              <span className='h-2.5 w-2.5 rounded-full bg-red-400/80' />
              <span className='h-2.5 w-2.5 rounded-full bg-amber-400/80' />
              <span className='h-2.5 w-2.5 rounded-full bg-emerald-400/80' />
              <span className='ml-2 text-xs text-zinc-500'>
                full flow: book, pay, track
              </span>
            </div>
            <dl className='space-y-3 p-4 font-mono text-[13px] leading-6'>
              {credentials.map(([label, value]) => (
                <div key={label}>
                  <dt className='text-xs uppercase tracking-widest text-sky-300'>
                    {label}
                  </dt>
                  <dd className='break-words text-zinc-300'>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <p className='text-center text-xs text-zinc-500 dark:text-zinc-500'>
        Demo only. All parcels, drones, prices and payments are simulated.
      </p>
    </div>
  )
}
