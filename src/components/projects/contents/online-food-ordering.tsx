'use client'

import { cn } from '@/lib/utils'
import {
  ArrowRight,
  Code,
  ExternalLink,
  Info,
  Minus,
  Plus,
  ShoppingCart
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { SectionTitle } from '../section-title'

// ---------------------------------------------------------------------------
// ข้อมูล (ทุกตัวเลขมีที่มาจาก README ตามคอมเมนต์กำกับ)
// ---------------------------------------------------------------------------

// TODO: ใส่ลิงก์เดโมและ repo (ถ้าเว้นว่างไว้ ส่วนลิงก์จะไม่แสดง)
const DEMO_URL = 'https://ofo.vercel.app/'

// TODO: ใส่ปีที่ทำ / ทำให้ใคร และบทบาทของคุณ (README ไม่ได้ระบุ จึงไม่เขียนในหน้านี้)
// TODO: ถ้าแบรนด์ "โมจิ โมจิ" ไม่ใช่ของคุณเอง ให้เพิ่มบรรทัดท้ายหน้าว่าเป็นโปรเจคที่ไม่เป็นทางการ

const OFO_CSS = `
@media (prefers-reduced-motion: no-preference) {
  .ofo-bob { transform-origin: 50% 100%; animation: ofo-bob 3.2s ease-in-out infinite; }
  @keyframes ofo-bob {
    0%, 100% { transform: translateY(0) scaleY(1); }
    50% { transform: translateY(-6px) scaleY(1.04); }
  }
}
`

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950'
// Category names from README: Rice / Sandwich / Snacks / Drinks (used as sample rows in the simulator, not actual menu items)
const SAMPLE_LINES = [
  { id: 'rice', label: 'Rice' },
  { id: 'sandwich', label: 'Sandwich' },
  { id: 'snack', label: 'Snacks' },
  { id: 'drink', label: 'Drinks' }
] as const

type LineId = (typeof SAMPLE_LINES)[number]['id']
type Qty = Record<LineId, number>

const EMPTY_QTY: Qty = { rice: 0, sandwich: 0, snack: 0, drink: 0 }
const MAX_QTY = 99

const MSG_CLOSED =
  'Store is currently closed (default: false). You can add items to the cart, but cannot place orders.'
const MSG_OPEN = 'Store is now open for orders. Try placing an order.'

// From README "Features" and "Data Storage" sections
const STATS = [
  { value: 8, label: 'Menu items' },
  { value: 4, label: 'Categories' },
  { value: 3, label: 'localStorage keys' },
  { value: 0, label: 'backend / database / API' }
] as const

const STEPS = [
  {
    title: 'Browse Menu',
    detail:
      'All 8 menu items with photos and prices, searchable by name and filterable by category.'
  },
  {
    title: 'Add to Cart',
    detail:
      'Increase, decrease, or remove items while viewing item counts and totals in real time.'
  },
  {
    title: 'Identify Yourself',
    detail:
      'Enter a nickname and phone number before checkout—no password required.'
  },
  {
    title: 'Order Summary',
    detail: 'Review your items one last time before confirming.'
  },
  {
    title: 'Place Order',
    detail:
      'Cash on Delivery (COD) only. If the store is closed, a notice appears and the order is not saved.'
  },
  {
    title: 'View History',
    detail:
      'Review past orders on the Order History page, and edit personal details or log out on the User page.'
  }
] as const

const DECISIONS = [
  {
    problem:
      'No backend, database, or API, yet customers still need to manage a cart and view order history.',
    solution:
      "Store everything in 3 browser localStorage keys. The trade-off is that data doesn't sync across devices, isn't encrypted, and is lost if site data is cleared."
  },
  {
    problem: 'Need to toggle order acceptance on/off without modifying code.',
    solution:
      'Use the NEXT_PUBLIC_SERVICE_OPEN environment variable (default: false). When closed, a red banner appears across all customer pages and a modal warns at checkout, while keeping the cart usable. Since the value is read at build time, a rebuild or redeploy is required after changes.'
  },
  {
    problem: 'No account system, yet we need to know who placed the order.',
    solution:
      'Identify users with a nickname (2–30 characters) and phone number (10 digits starting with 0) with format validation. Users can edit details or log out on the User page.'
  },
  {
    problem:
      'The UI should never look blank when errors or empty states occur.',
    solution:
      'Added a localized Thai 404 page, two-tier error boundaries (app-level and customer-zone), and Thai empty states across every page.'
  }
] as const

const STORAGE = [
  {
    key: 'OFO_ACCOUNT',
    what: 'Nickname and phone number',
    shape: '{ "username": string, "phone": string }'
  },
  {
    key: 'OFO_BASKET',
    what: 'Items in the cart',
    shape: '[{ "id": string, "order": number }]'
  },
  {
    key: 'OFO_ORDERS',
    what: 'Order history',
    shape: '[{ id, createdAt, items, total, paymentMethod, status, customer }]'
  }
] as const

const TECH = [
  { name: 'Next.js (App Router)', version: '14.2' },
  { name: 'React', version: '18' },
  { name: 'TypeScript', version: '5' },
  { name: 'Tailwind CSS', version: '3.4' },
  { name: 'framer-motion', version: '11' },
  { name: '@lottiefiles/react-lottie-player', version: '3.5' },
  { name: 'sharp', version: 'latest (dev)' }
] as const

// From README "Known Limitations & Future Improvements" section
const LIMITS = [
  'No backend: Orders do not reach the store, and data does not sync across devices.',
  'No online payment system: Supports Cash on Delivery (COD) only.',
  'No merchant admin dashboard and no real-time order status tracking.',
  'No account system or passwords: Users are identified solely by nickname and phone number.'
] as const

const NEXT_STEPS = [
  'Add an API and database (e.g., PostgreSQL) to process real orders.',
  'Build an admin dashboard for the store to view orders and update statuses.',
  'Integrate online payments (e.g., PromptPay or a payment gateway).',
  'Add OTP verification instead of manual phone number entry.'
] as const

const LINKS = [
  { label: 'View Live Demo', href: DEMO_URL, kind: 'demo' }
].filter((link) => link.href !== '')

// ---------------------------------------------------------------------------
// ส่วนประกอบย่อย
// ---------------------------------------------------------------------------

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className='space-y-4'>
      <SectionTitle>{title}</SectionTitle>
      {children}
    </section>
  )
}

function MochiMark() {
  return (
    <svg
      className='ofo-bob h-16 w-20'
      viewBox='0 0 120 90'
      aria-hidden='true'
      focusable='false'>
      <defs>
        <radialGradient id='ofo-mochi-body' cx='40%' cy='30%' r='80%'>
          <stop offset='0%' stopColor='#ffffff' />
          <stop offset='100%' stopColor='#ffd9e0' />
        </radialGradient>
      </defs>
      <ellipse cx='60' cy='81' rx='38' ry='6' fill='#f43f5e' opacity='0.15' />
      <path
        d='M20 62 C20 30 40 14 60 14 C80 14 100 30 100 62 C100 76 84 80 60 80 C36 80 20 76 20 62 Z'
        fill='url(#ofo-mochi-body)'
        stroke='#fda4af'
        strokeWidth='2'
      />
      <circle cx='47' cy='52' r='3.2' fill='#4a1d2a' />
      <circle cx='73' cy='52' r='3.2' fill='#4a1d2a' />
      <ellipse cx='38' cy='60' rx='6' ry='3.5' fill='#fb7185' opacity='0.45' />
      <ellipse cx='82' cy='60' rx='6' ry='3.5' fill='#fb7185' opacity='0.45' />
      <path
        d='M55 58 Q60 63 65 58'
        stroke='#4a1d2a'
        strokeWidth='2'
        fill='none'
        strokeLinecap='round'
      />
    </svg>
  )
}

/** ของเด่น: ตัวจำลองสวิตช์ NEXT_PUBLIC_SERVICE_OPEN (จำลองแบบย่อ ไม่เก็บข้อมูลจริง) */
function ServiceSimulator() {
  const [serviceOpen, setServiceOpen] = useState(false)
  const [qty, setQty] = useState<Qty>(EMPTY_QTY)
  const [savedCount, setSavedCount] = useState(0)
  const [showClosedNotice, setShowClosedNotice] = useState(false)
  const [status, setStatus] = useState(MSG_CLOSED)

  const pieces = SAMPLE_LINES.reduce((sum, line) => sum + qty[line.id], 0)
  const kinds = SAMPLE_LINES.filter((line) => qty[line.id] > 0).length

  const changeQty = (id: LineId, delta: number) => {
    setQty((prev) => ({
      ...prev,
      [id]: Math.min(MAX_QTY, Math.max(0, prev[id] + delta))
    }))
  }

  const switchMode = (open: boolean) => {
    setServiceOpen(open)
    setShowClosedNotice(false)
    setStatus(open ? MSG_OPEN : MSG_CLOSED)
  }

  const submit = () => {
    if (pieces === 0) return
    if (!serviceOpen) {
      setShowClosedNotice(true)
      setStatus(
        'Store is closed. The order was not saved, and your cart remains intact.'
      )
      return
    }
    setSavedCount((count) => count + 1)
    setQty(EMPTY_QTY)
    setShowClosedNotice(false)
    setStatus(
      'Order submitted (simulated). In the live app, orders are saved to OFO_ORDERS in your browser.'
    )
  }

  const toggleBase =
    'flex-1 rounded-full border px-3 py-2 text-sm font-medium transition-colors motion-reduce:transition-none'
  const toggleOn = 'border-rose-600 bg-rose-600 text-white'
  const toggleOff =
    'border-transparent text-neutral-700 hover:bg-rose-100 dark:text-neutral-300 dark:hover:bg-rose-950'

  return (
    <div className='rounded-3xl border border-rose-200 bg-[linear-gradient(160deg,#fff1f2_0%,#ffe4e6_55%,#fef3c7_100%)] p-4 dark:border-rose-900/60 dark:bg-[linear-gradient(160deg,#2a0f17_0%,#1f0b11_60%,#0c0a09_100%)] sm:p-6'>
      <div className='grid gap-6 md:grid-cols-2 md:items-center'>
        <div className='min-w-0 space-y-4'>
          <MochiMark />
          <h3 className='text-xl font-bold text-neutral-900 dark:text-neutral-50'>
            Try Toggling Store Status
          </h3>
          <p className='text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
            OFO&apos;s cart is always accessible, but placing an order depends
            on the{' '}
            <code className='break-words rounded-md bg-white/70 px-1.5 py-0.5 text-xs text-rose-800 dark:bg-black/40 dark:text-rose-200'>
              NEXT_PUBLIC_SERVICE_OPEN
            </code>{' '}
            variable.
          </p>

          <div
            role='group'
            aria-label='Value of NEXT_PUBLIC_SERVICE_OPEN'
            className='flex w-full gap-1 rounded-full border border-rose-200 bg-white/60 p-1 dark:border-rose-900/60 dark:bg-black/30'>
            <button
              type='button'
              aria-pressed={!serviceOpen}
              onClick={() => switchMode(false)}
              className={cn(
                toggleBase,
                FOCUS,
                serviceOpen ? toggleOff : toggleOn
              )}>
              Closed (false)
            </button>
            <button
              type='button'
              aria-pressed={serviceOpen}
              onClick={() => switchMode(true)}
              className={cn(
                toggleBase,
                FOCUS,
                serviceOpen ? toggleOn : toggleOff
              )}>
              Open (true)
            </button>
          </div>

          <p className='text-xs leading-relaxed text-neutral-600 dark:text-neutral-400'>
            This is a simplified simulator to demonstrate behavior. Row items
            represent categories rather than actual dishes or prices, and no
            data is persisted. In production, a rebuild or redeploy is required
            after changing this value.
          </p>
        </div>

        <div className='min-w-0'>
          <div className='mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-rose-200 bg-white shadow-[0_12px_32px_-16px_rgba(244,63,94,0.45)] dark:border-rose-900/60 dark:bg-neutral-950'>
            {!serviceOpen && (
              <div className='bg-red-600 px-4 py-2 text-center text-sm font-medium text-white'>
                Currently Closed
              </div>
            )}

            <div className='flex items-center gap-2 border-b border-rose-100 px-4 py-3 dark:border-rose-900/50'>
              <ShoppingCart
                aria-hidden='true'
                className='h-4 w-4 text-rose-600 dark:text-rose-400'
              />
              <span className='text-sm font-semibold text-neutral-900 dark:text-neutral-100'>
                Cart (Simulator)
              </span>
            </div>

            <ul className='divide-y divide-rose-100 px-4 dark:divide-rose-900/50'>
              {SAMPLE_LINES.map((line) => (
                <li
                  key={line.id}
                  className='flex items-center justify-between gap-3 py-2'>
                  <span className='min-w-0 truncate text-sm text-neutral-800 dark:text-neutral-200'>
                    {line.label}
                  </span>
                  <span className='flex items-center gap-1'>
                    <button
                      type='button'
                      aria-label={`Decrease ${line.label}`}
                      disabled={qty[line.id] === 0}
                      onClick={() => changeQty(line.id, -1)}
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-full border border-rose-200 text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-rose-900/60 dark:text-rose-300 dark:hover:bg-rose-950',
                        FOCUS
                      )}>
                      <Minus aria-hidden='true' className='h-4 w-4' />
                    </button>
                    <span className='w-8 text-center text-sm font-semibold tabular-nums text-neutral-900 dark:text-neutral-100'>
                      {qty[line.id]}
                    </span>
                    <button
                      type='button'
                      aria-label={`Increase ${line.label}`}
                      disabled={qty[line.id] >= MAX_QTY}
                      onClick={() => changeQty(line.id, 1)}
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-full border border-rose-200 text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-rose-900/60 dark:text-rose-300 dark:hover:bg-rose-950',
                        FOCUS
                      )}>
                      <Plus aria-hidden='true' className='h-4 w-4' />
                    </button>
                  </span>
                </li>
              ))}
            </ul>

            <div className='space-y-3 border-t border-rose-100 px-4 py-3 dark:border-rose-900/50'>
              <p
                aria-live='polite'
                className='text-sm text-neutral-700 dark:text-neutral-300'>
                Total: {pieces} {pieces === 1 ? 'item' : 'items'} · {kinds}{' '}
                {kinds === 1 ? 'category' : 'categories'}
              </p>

              {showClosedNotice && (
                <div className='rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200'>
                  <p>
                    Store is currently closed. Order was not saved (displays as
                    a modal in the live app).
                  </p>
                  <button
                    type='button'
                    onClick={() => setShowClosedNotice(false)}
                    className={cn(
                      'mt-2 rounded-md border border-red-300 px-3 py-1 text-xs font-medium hover:bg-red-100 dark:border-red-900/60 dark:hover:bg-red-950',
                      FOCUS
                    )}>
                    Dismiss
                  </button>
                </div>
              )}

              <button
                type='button'
                onClick={submit}
                disabled={pieces === 0}
                className={cn(
                  'w-full rounded-xl border border-rose-600 bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none',
                  FOCUS
                )}>
                Place Order
              </button>
            </div>
          </div>

          <div className='mx-auto mt-3 max-w-sm space-y-1 text-xs text-neutral-600 dark:text-neutral-400'>
            <p role='status' aria-live='polite' className='leading-relaxed'>
              {status}
            </p>
            <p className='break-words'>
              <code>NEXT_PUBLIC_SERVICE_OPEN={String(serviceOpen)}</code>
              {' · '}Simulated orders placed: {savedCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Component หลัก
// ---------------------------------------------------------------------------

export function OnlineFoodOrderingContent() {
  return (
    <div className='space-y-12 text-neutral-800 dark:text-neutral-100'>
      <style>{OFO_CSS}</style>

      <ServiceSimulator />

      <div
        role='note'
        className='flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-100'>
        <Info aria-hidden='true' className='mt-0.5 h-4 w-4 shrink-0' />
        <div className='min-w-0 space-y-1.5'>
          <p className='font-semibold'>Good to Know Before Exploring</p>
          <ul className='list-disc space-y-1 pl-4 leading-relaxed'>
            <li>
              This is a frontend-only project with no backend, database, or API.
              All data is stored in the browser&apos;s localStorage.
            </li>
            <li>
              Mochi Mochi is permanently closed. This project is preserved as a
              prototype and portfolio piece, so ordering is disabled by default
              and orders are not saved.
            </li>
            <li>Orders are not actually sent to any physical store.</li>
          </ul>
        </div>
      </div>

      <Section title='The Goal'>
        <p className='leading-relaxed text-neutral-700 dark:text-neutral-300'>
          A customer-facing web application for Mochi Mochi to browse the menu,
          add items to the cart, and place Cash on Delivery (COD) orders.
        </p>
        <ul className='grid grid-cols-2 gap-x-4 gap-y-6 pt-2 sm:grid-cols-4'>
          {STATS.map((stat) => (
            <li
              key={stat.label}
              className='border-l-2 border-rose-300 pl-3 dark:border-rose-800'>
              <p className='text-4xl font-bold tabular-nums text-rose-600 dark:text-rose-400'>
                {stat.value}
              </p>
              <p className='mt-1 text-xs leading-snug text-neutral-600 dark:text-neutral-400'>
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title='User Flow'>
        <ol>
          {STEPS.map((step, index) => {
            const isLast = index === STEPS.length - 1
            return (
              <li key={step.title} className='flex gap-4'>
                <div className='flex flex-col items-center'>
                  <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-rose-300 bg-rose-50 text-sm font-semibold text-rose-700 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-200'>
                    {index + 1}
                  </span>
                  <span
                    aria-hidden='true'
                    className={cn(
                      'mt-1 w-0.5 flex-1 bg-rose-200 dark:bg-rose-900/60',
                      isLast && 'bg-transparent dark:bg-transparent'
                    )}
                  />
                </div>
                <div className='min-w-0 pb-6'>
                  <p className='font-semibold text-neutral-900 dark:text-neutral-50'>
                    {step.title}
                  </p>
                  <p className='mt-0.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                    {step.detail}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
        <p className='text-sm text-neutral-600 dark:text-neutral-400'>
          Responsive across mobile, tablet, and desktop devices.
        </p>
      </Section>

      <Section title='Technical Decisions'>
        <ul className='divide-y divide-rose-200 border-y border-rose-200 dark:divide-rose-900/60 dark:border-rose-900/60'>
          {DECISIONS.map((item) => (
            <li
              key={item.problem}
              className='grid gap-3 py-5 md:grid-cols-[1fr_auto_1.3fr] md:items-start md:gap-5'>
              <div className='min-w-0'>
                <p className='text-xs font-semibold tracking-wide text-rose-600 dark:text-rose-400'>
                  Problem
                </p>
                <p className='mt-1 text-sm leading-relaxed'>{item.problem}</p>
              </div>
              <ArrowRight
                aria-hidden='true'
                className='h-5 w-5 shrink-0 rotate-90 text-rose-400 md:mt-6 md:rotate-0'
              />
              <div className='min-w-0'>
                <p className='text-xs font-semibold tracking-wide text-rose-600 dark:text-rose-400'>
                  Solution
                </p>
                <p className='mt-1 text-sm leading-relaxed'>{item.solution}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title='Where Data Lives'>
        <dl className='divide-y divide-rose-100 rounded-xl border border-rose-200 px-4 dark:divide-rose-900/50 dark:border-rose-900/60'>
          {STORAGE.map((item) => (
            <div
              key={item.key}
              className='grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4'>
              <dt>
                <code className='rounded-md bg-rose-100 px-2 py-0.5 text-sm text-rose-800 dark:bg-rose-950 dark:text-rose-200'>
                  {item.key}
                </code>
              </dt>
              <dd className='min-w-0 text-sm'>
                {item.what}
                <span className='mt-1 block break-words font-mono text-xs text-neutral-500 dark:text-neutral-400'>
                  {item.shape}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <p className='text-sm text-neutral-600 dark:text-neutral-400'>
          Stored as plain, unencrypted JSON. Data will be lost if you switch
          browsers, clear site data, or use Incognito/Private mode.
        </p>
      </Section>

      <Section title='Tech Stack'>
        <ul className='flex flex-wrap gap-2'>
          {TECH.map((tech) => (
            <li
              key={tech.name}
              className='max-w-full break-all rounded-full border border-rose-200 px-3 py-1 text-sm dark:border-rose-900/60'>
              {tech.name}
              <span className='ml-1.5 text-neutral-500 dark:text-neutral-400'>
                {tech.version}
              </span>
            </li>
          ))}
        </ul>
        <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
          framer-motion powers bottom navigation animations, Lottie handles
          vector animations, and sharp optimizes images at build time. Requires
          Node.js 18.17 or higher in production (developed and tested on Node.js
          20).
        </p>
      </Section>

      <Section title='Limitations & Future Improvements'>
        <div className='grid gap-6 rounded-xl border border-rose-200 p-4 dark:border-rose-900/60 md:grid-cols-2'>
          <div className='min-w-0'>
            <p className='text-sm font-semibold text-neutral-900 dark:text-neutral-50'>
              Known Limitations
            </p>
            <ul className='mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
              {LIMITS.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
          <div className='min-w-0'>
            <p className='text-sm font-semibold text-neutral-900 dark:text-neutral-50'>
              Future Improvements (Not Implemented)
            </p>
            <ul className='mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
              {NEXT_STEPS.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {LINKS.length > 0 && (
        <div className='flex flex-wrap gap-3 pt-2'>
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target='_blank'
              rel='noopener noreferrer'
              className={cn(
                'inline-flex items-center gap-2 rounded-lg border border-rose-300 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-200 dark:hover:bg-rose-900',
                FOCUS
              )}>
              {link.kind === 'demo' ? (
                <ExternalLink aria-hidden='true' className='h-4 w-4' />
              ) : (
                <Code aria-hidden='true' className='h-4 w-4' />
              )}
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
