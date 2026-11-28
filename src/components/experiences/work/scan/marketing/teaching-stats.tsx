'use client'

import { useEffect, useRef, useState } from 'react'

type Stat = {
  value: number
  unit: string
  label: string
}

// ข้อมูลจริงตามที่ระบุ: สอนไปแล้ว 5 รุ่น ผู้เรียนรวม 50 คน
const STATS: Stat[] = [
  { value: 5, unit: 'รุ่น', label: 'สอนไปแล้วจำนวน' },
  { value: 50, unit: 'คน', label: 'จำนวนผู้เรียนรวม' }
]

/** ตรวจว่า element เข้ามาในหน้าจอแล้วหรือยัง (ทำงานครั้งเดียว) */
function useInView<T extends Element>(threshold = 0.4) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return

    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, inView])

  return { ref, inView }
}

/** นับเลขจาก 0 ไปถึง target แบบ ease-out, เคารพ prefers-reduced-motion */
function useCountUp(target: number, start: boolean, duration = 1500): number {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (reduceMotion) {
      setValue(target)
      return
    }

    let frame = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic
      setValue(Math.round(eased * target))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, start, duration])

  return value
}

function StatCard({
  stat,
  start,
  duration
}: {
  stat: Stat
  start: boolean
  duration: number
}) {
  const current = useCountUp(stat.value, start, duration)

  return (
    <div aria-hidden='true' className='flex items-baseline gap-2'>
      <p
        aria-hidden='true'
        className='mt-2 text-sm text-slate-600 dark:text-slate-300'>
        {stat.label}
      </p>
      <span className='bg-gradient-to-br from-indigo-600 to-sky-500 bg-clip-text !text-2xl font-bold tabular-nums tracking-tight text-transparent   dark:from-indigo-400 dark:to-sky-300'>
        {current}
      </span>
      <span className='text-md font-medium text-slate-500 dark:text-slate-400'>
        {stat.unit}
      </span>
    </div>
  )
}

export default function TeachingStats() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section
      ref={ref}
      aria-labelledby='teaching-stats-heading'
      className='flex w-full items-center justify-center'>
      <div className='relative px-4 py-2 w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white   shadow-sm   dark:border-slate-800 dark:bg-slate-900'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl'
        />

        <p className='text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400'>
          Teaching (ประสบการณ์การสอน)
        </p>

        <div className='relative grid gap-4  grid-cols-2'>
          {STATS.map((stat, i) => (
            <StatCard
              key={stat.label}
              stat={stat}
              start={inView}
              duration={1200 + i * 400}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
