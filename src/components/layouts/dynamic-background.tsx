'use client'

import { motion } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// ใช้ layout effect ฝั่งไคลเอนต์ เพื่อให้วงแสงได้ขนาดจริงก่อนเฟรมแรก
// (ถ้าใช้ useEffect วงแสงจะโผล่หลังวาดครั้งแรกและกลายเป็น layout shift)
const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect

type GlowColor = 'cyan' | 'violet' | 'blue' | 'pink' | 'emerald' | 'indigo'

type Glow = {
  x: number
  y: number
  size: number
  color: GlowColor
  moveX: number
  moveY: number
  scale: number
  opacity: number
  duration: number
  delay: number
}

const colors: GlowColor[] = [
  'cyan',
  'violet',
  'blue',
  'pink',
  'emerald',
  'indigo'
]

function random(min: number, max: number) {
  return Math.random() * (max - min) + min
}

function distance(a: Glow, b: Glow) {
  const dx = a.x - b.x
  const dy = a.y - b.y

  return Math.sqrt(dx * dx + dy * dy)
}

function generateGlows(width: number, height: number): Glow[] {
  const count = Math.max(4, Math.ceil(height / 400))

  const glows: Glow[] = []

  const minDistance = Math.min(width, 700) * 0.55

  let attempts = 0

  while (glows.length < count && attempts < count * 100) {
    attempts++

    const glow: Glow = {
      x: random(-150, width + 150),
      y: random(100, Math.max(100, height - 100)),

      size: random(300, 500),

      color: colors[Math.floor(Math.random() * colors.length)],

      // ขยับมากกว่าเดิม
      moveX: random(40, 100),
      moveY: random(30, 90),

      // scale นิดเดียว ให้ดูเหมือนแสงกำลังหายใจ
      scale: random(1.04, 1.1),

      // ความสว่าง
      opacity: random(0.08, 0.14),

      // แต่ละลูกใช้เวลาไม่เท่ากัน
      duration: random(12, 22),

      // ไม่ให้ทุกลูกเริ่ม animation พร้อมกัน
      delay: random(0, -15)
    }

    const isFarEnough = glows.every(
      (existing) => distance(glow, existing) > minDistance
    )

    if (isFarEnough) {
      glows.push(glow)
    }
  }

  return glows
}

function getColorClass(color: GlowColor) {
  switch (color) {
    case 'cyan':
      return 'bg-cyan-400'

    case 'violet':
      return 'bg-violet-500'

    case 'blue':
      return 'bg-blue-400'

    case 'pink':
      return 'bg-pink-400'

    case 'emerald':
      return 'bg-emerald-400'

    case 'indigo':
      return 'bg-indigo-400'
  }
}

export default function DynamicBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lastSize = useRef<{ width: number; height: number } | null>(null)

  const [glows, setGlows] = useState<Glow[]>([])

  useIsomorphicLayoutEffect(() => {
    const element = containerRef.current

    if (!element) return

    const update = () => {
      const { width, height } = element.getBoundingClientRect()
      const previous = lastSize.current

      // ResizeObserver ยิงซ้ำด้วยขนาดเดิมทันทีหลัง mount
      // ถ้าสุ่มวงแสงใหม่ทุกรอบ วงแสงจะกระโดดและกลายเป็น layout shift
      if (
        previous &&
        Math.abs(previous.width - width) < 1 &&
        Math.abs(previous.height - height) < 1
      ) {
        return
      }

      lastSize.current = { width, height }
      setGlows(generateGlows(width, height))
    }

    update()

    const observer = new ResizeObserver(update)

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden='true'
      className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
      {glows.map((glow, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full blur-3xl ${getColorClass(
            glow.color
          )}`}
          style={{
            width: glow.size,
            height: glow.size,
            left: glow.x,
            top: glow.y
          }}
          initial={{
            opacity: glow.opacity
          }}
          animate={{
            x: [0, glow.moveX, -glow.moveX * 0.7, glow.moveX * 0.4, 0],

            y: [0, -glow.moveY, glow.moveY * 0.6, -glow.moveY * 0.3, 0],

            scale: [1, glow.scale, 0.98, glow.scale * 0.98, 1],

            opacity: [
              glow.opacity,
              glow.opacity * 1.25,
              glow.opacity * 0.8,
              glow.opacity * 1.15,
              glow.opacity
            ]
          }}
          transition={{
            duration: glow.duration,
            delay: glow.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}

      {/* Dot pattern */}
      <div
        className='absolute inset-0 opacity-[0.025] dark:opacity-[0.05]'
        style={{
          backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />
    </div>
  )
}
