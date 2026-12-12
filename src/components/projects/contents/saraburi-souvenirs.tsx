'use client'

/**
 * Saraburi Souvenirs (SS) project modal content.
 *
 * Facts come only from the project README. Things the README does not state
 * (exact ranking date, Open Graph / JSON-LD, Three.js, page names) are left out.
 *
 * Images: none are stored locally. The SEO screenshot is remote
 * (res.cloudinary.com), so that host must be allowed in next.config
 * images.remotePatterns (the project cover already uses it).
 *
 * TODO: add the date the #1 ranking was checked (README gives none).
 */

import { cn } from '@/lib/utils'
import {
  Code,
  ExternalLink,
  Image as ImageIcon,
  Languages,
  MapPin,
  Package,
  Search,
  Smartphone,
  Zap
} from 'lucide-react'
import Image from 'next/image'
import { useState, type ReactNode } from 'react'
import { SectionTitle } from '../section-title'

const DEMO_URL = 'https://saraburi-souvenir.vercel.app/th'
// const REPO_URL = 'https://github.com/Anucha3666/saraburi-souvenir'
const SEO_IMAGE =
  'https://res.cloudinary.com/dqj0esw62/image/upload/v1773218683/seo-result_vjrmhs.webp'

const SS_CSS = `
@media (prefers-reduced-motion: no-preference) {
  .ss-steam { animation: ss-steam 2.8s ease-in-out infinite; }
  @keyframes ss-steam {
    0% { opacity: 0; transform: translateY(6px); }
    50% { opacity: 0.7; }
    100% { opacity: 0; transform: translateY(-8px); }
  }
}
`

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950'

// README: Thai (ไทย), English, Chinese (中文); codes th / en / zh
const LANGS = [
  { code: 'th', name: 'ไทย', greeting: 'สวัสดี' },
  { code: 'en', name: 'English', greeting: 'Hello' },
  { code: 'zh', name: '中文', greeting: '你好' }
] as const

type LangCode = (typeof LANGS)[number]['code']

// README: i18n table (3 languages), tech stack table (6 rows), src/ folders (app, components, lib, locales)
const STATS = [
  { value: '3', label: 'Languages: TH, EN, ZH' },
  { value: '6', label: 'Tools in the stack' },
  { value: '4', label: 'Folders under src' }
] as const

const FEATURES: ReadonlyArray<{
  icon: ReactNode
  title: string
  text: string
}> = [
  {
    icon: <Languages className='h-5 w-5' aria-hidden='true' />,
    title: 'Three languages',
    text: 'Fully localized in Thai, English and Chinese. All three are marked complete in the README.'
  },
  {
    icon: <Package className='h-5 w-5' aria-hidden='true' />,
    title: 'Product showcase',
    text: 'Presents the province\u2019s curry puffs and other local souvenirs.'
  },
  {
    icon: <MapPin className='h-5 w-5' aria-hidden='true' />,
    title: 'Tourism guide',
    text: 'Hidden gems, temples and natural attractions across Saraburi Province.'
  },
  {
    icon: <Smartphone className='h-5 w-5' aria-hidden='true' />,
    title: 'Responsive design',
    text: 'Built for mobile, tablet and desktop.'
  },
  {
    icon: <Zap className='h-5 w-5' aria-hidden='true' />,
    title: 'Fast loading',
    text: 'Next.js with server-side rendering and optimized loading.'
  },
  {
    icon: <ImageIcon className='h-5 w-5' aria-hidden='true' />,
    title: 'Optimized images',
    text: 'Cloudinary handles fast, responsive image delivery.'
  }
]

const TREE = [
  { path: 'public/', note: 'Static assets such as icons and images' },
  { path: 'src/app/', note: 'Next.js App Router pages' },
  { path: 'src/components/', note: 'Reusable UI components' },
  { path: 'src/lib/', note: 'Utility functions and helpers' },
  { path: 'src/locales/', note: 'Translation files for TH, EN and ZH' },
  {
    path: '.env.example',
    note: 'Environment variable template (for example Cloudinary keys)'
  }
] as const

const STACK = [
  { category: 'Framework', name: 'Next.js' },
  { category: 'Language', name: 'TypeScript' },
  { category: 'Styling', name: 'Tailwind CSS' },
  { category: 'UI components', name: 'shadcn/ui' },
  { category: 'Image hosting', name: 'Cloudinary' },
  { category: 'Deployment', name: 'Vercel' }
] as const

const LINKS = [
  { label: 'Open the live site', href: DEMO_URL, kind: 'demo' }
  // { label: 'View the source', href: REPO_URL, kind: 'repo' }
] as const

const Section = ({
  title,
  children
}: {
  title: string
  children: ReactNode
}) => (
  <section className='space-y-4'>
    <SectionTitle>{title}</SectionTitle>
    {children}
  </section>
)

const PuffMark = () => (
  <svg
    className='h-28 w-36 shrink-0'
    viewBox='0 -10 160 130'
    aria-hidden='true'
    focusable='false'>
    <defs>
      <linearGradient id='ss-puff-body' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0%' stopColor='#fcd34d' />
        <stop offset='100%' stopColor='#d97706' />
      </linearGradient>
    </defs>
    {[0, 1, 2].map((i) => (
      <path
        key={i}
        className='ss-steam'
        style={{ animationDelay: `${i * 0.7}s` }}
        d={`M${58 + i * 22} 14 C${52 + i * 22} 8 ${64 + i * 22} 2 ${58 + i * 22} -4`}
        fill='none'
        stroke='#d97706'
        strokeWidth='3'
        strokeLinecap='round'
        opacity='0.5'
      />
    ))}
    <ellipse cx='80' cy='104' rx='52' ry='6' fill='#92400e' opacity='0.15' />
    <path
      d='M22 92 C22 44 50 20 80 20 C110 20 138 44 138 92 Z'
      fill='url(#ss-puff-body)'
      stroke='#b45309'
      strokeWidth='2'
    />
    {Array.from({ length: 14 }, (_, i) => 28 + i * 8).map((x) => (
      <circle
        key={x}
        cx={x}
        cy='92'
        r='4.5'
        fill='#fbbf24'
        stroke='#b45309'
        strokeWidth='1.5'
      />
    ))}
    <path
      d='M44 70 C48 50 62 38 80 36'
      fill='none'
      stroke='#ffffff'
      strokeWidth='4'
      strokeLinecap='round'
      opacity='0.5'
    />
  </svg>
)

/** Hero: a tiny language switcher that mirrors the site's TH / EN / ZH support. */
const LanguageDemo = () => {
  const [code, setCode] = useState<LangCode>('th')
  const current = LANGS.find((lang) => lang.code === code) ?? LANGS[0]

  return (
    <div className='rounded-3xl border border-amber-200 bg-[linear-gradient(150deg,#fffbeb_0%,#fef3c7_55%,#ffedd5_100%)] p-5 dark:border-amber-900/50 dark:bg-[linear-gradient(150deg,#1c1407_0%,#241707_60%,#0c0a09_100%)] sm:p-8'>
      <div className='flex flex-col items-center gap-6 md:flex-row md:gap-10'>
        <PuffMark />
        <div className='w-full min-w-0 space-y-4'>
          <div>
            <p className='text-xs font-semibold tracking-widest text-amber-700 dark:text-amber-300'>
              ONE SITE, THREE LANGUAGES
            </p>
            <p
              lang={current.code}
              aria-live='polite'
              className='mt-1 text-5xl font-bold text-amber-950 dark:text-amber-50'>
              {current.greeting}
            </p>
          </div>

          <div
            role='group'
            aria-label='Language'
            className='flex w-full gap-1 rounded-full border border-amber-200 bg-white/60 p-1 dark:border-amber-900/50 dark:bg-black/30'>
            {LANGS.map((lang) => {
              const active = lang.code === code
              return (
                <button
                  key={lang.code}
                  type='button'
                  aria-pressed={active}
                  onClick={() => setCode(lang.code)}
                  className={cn(
                    'flex-1 rounded-full border px-3 py-2 text-sm font-medium transition-colors motion-reduce:transition-none',
                    FOCUS,
                    active
                      ? 'border-amber-600 bg-amber-600 text-white'
                      : 'border-transparent text-neutral-700 hover:bg-amber-100 dark:text-neutral-300 dark:hover:bg-amber-950'
                  )}>
                  <span lang={lang.code}>{lang.name}</span>
                </button>
              )
            })}
          </div>

          <p className='text-xs leading-relaxed text-neutral-600 dark:text-neutral-400'>
            Locale: <code>{current.code}</code>. A greeting demo only, not the
            site&apos;s actual copy.
          </p>
        </div>
      </div>
    </div>
  )
}

export const SaraburiSouvenirsContent = () => {
  return (
    <div className='space-y-12 text-neutral-800 dark:text-neutral-100'>
      <style>{SS_CSS}</style>

      <LanguageDemo />

      <Section title='Found on Google'>
        <div className='space-y-4 rounded-2xl border border-amber-200 p-5 dark:border-amber-900/50'>
          <div className='flex flex-wrap items-center gap-x-6 gap-y-3'>
            <span className='text-7xl font-black leading-none text-amber-600 dark:text-amber-400'>
              #1
            </span>
            <div className='min-w-0 space-y-2'>
              <div className='inline-flex max-w-full items-center gap-2 rounded-full border border-amber-200 bg-white px-4 py-2 text-sm dark:border-amber-900/50 dark:bg-neutral-950'>
                <Search
                  aria-hidden='true'
                  className='h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400'
                />
                <span className='min-w-0 break-words'>saraburi souvenirs</span>
              </div>
              <p className='text-sm text-neutral-600 dark:text-neutral-400'>
                Google ranking reported in the project README. Search rankings
                change over time.
              </p>
            </div>
          </div>

          <div className='relative aspect-[16/9] overflow-hidden rounded-xl border border-amber-200 bg-amber-50 dark:border-amber-900/50 dark:bg-amber-950/20'>
            <Image
              src={SEO_IMAGE}
              alt='Screenshot from the project README of Google search results for the keyword saraburi souvenirs'
              fill
              sizes='(min-width: 768px) 700px, 100vw'
              className='object-contain'
            />
          </div>
        </div>
      </Section>

      <Section title='Overview'>
        <p className='leading-7 text-neutral-700 dark:text-neutral-300'>
          A tourism promotion web application that showcases souvenirs and local
          attractions from Saraburi Province, Thailand. It centers on the
          Karipap (curry puff), described in the README as a beloved local
          delicacy, alongside temples and natural attractions in central
          Thailand.
        </p>
        <ul className='grid grid-cols-3 gap-4 pt-2'>
          {STATS.map((stat) => (
            <li
              key={stat.label}
              className='border-l-2 border-amber-300 pl-3 dark:border-amber-800'>
              <p className='text-4xl font-bold tabular-nums text-amber-600 dark:text-amber-400'>
                {stat.value}
              </p>
              <p className='mt-1 text-xs leading-snug text-neutral-600 dark:text-neutral-400'>
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title='What it does'>
        <ul className='grid gap-x-8 gap-y-6 sm:grid-cols-2'>
          {FEATURES.map((feature) => (
            <li key={feature.title} className='flex gap-3'>
              <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'>
                {feature.icon}
              </span>
              <div className='min-w-0'>
                <p className='font-semibold text-neutral-900 dark:text-neutral-50'>
                  {feature.title}
                </p>
                <p className='mt-0.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                  {feature.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title='How it is organized'>
        <div>
          <p className='font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-50'>
            saraburi-souvenir/
          </p>
          <ul className='ml-2 mt-2 space-y-3 border-l-2 border-amber-300 pl-4 dark:border-amber-800'>
            {TREE.map((item) => (
              <li key={item.path} className='min-w-0'>
                <code className='break-all rounded-md bg-amber-100 px-2 py-0.5 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200'>
                  {item.path}
                </code>
                <p className='mt-1 text-sm text-neutral-600 dark:text-neutral-400'>
                  {item.note}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title='Stack'>
        <dl className='divide-y divide-dashed divide-amber-200 border-y border-dashed border-amber-200 dark:divide-amber-900/50 dark:border-amber-900/50'>
          {STACK.map((item) => (
            <div
              key={item.category}
              className='flex items-baseline justify-between gap-4 py-2.5'>
              <dt className='text-xs font-semibold tracking-wide text-neutral-500 dark:text-neutral-400'>
                {item.category}
              </dt>
              <dd className='font-semibold text-neutral-900 dark:text-neutral-50'>
                {item.name}
              </dd>
            </div>
          ))}
        </dl>
        <p className='text-sm text-neutral-600 dark:text-neutral-400'>
          Open source under the MIT License.
        </p>
      </Section>

      <Section title='Take a look'>
        <ul className='flex flex-wrap gap-3'>
          {LINKS.map((link) => (
            <li key={link.kind}>
              <a
                href={link.href}
                target='_blank'
                rel='noopener noreferrer'
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border border-amber-700 bg-amber-700 px-4 py-2 text-sm font-medium text-white hover:bg-amber-800',
                  FOCUS
                )}>
                {link.kind === 'demo' ? (
                  <ExternalLink aria-hidden='true' className='h-4 w-4' />
                ) : (
                  <Code aria-hidden='true' className='h-4 w-4' />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}
