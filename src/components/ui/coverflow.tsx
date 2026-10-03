'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'

export type CoverflowItem = {
  src: string
  alt?: string
  title?: string
}

export type CoverflowProps = {
  items: CoverflowItem[]
  /** index ที่ให้อยู่ตรงกลางตอนเริ่ม */
  initialIndex?: number
  /** ขนาดรูปตรงกลาง (px) */
  itemWidth?: number
  itemHeight?: number
  /** ระยะห่างระหว่างรูปด้านข้าง (px) */
  spacing?: number
  /** ระยะห่างระหว่างรูปกลางกับรูปข้างๆ (px) */
  centerGap?: number
  /** องศาที่รูปด้านข้างเอียง */
  angle?: number
  /** ระยะที่รูปด้านข้างถอยไปด้านหลัง (px) */
  depth?: number
  /** จำนวนรูปที่แสดงในแต่ละฝั่ง */
  visibleRange?: number
  reflection?: boolean
  showTitle?: boolean
  onIndexChange?: (index: number) => void
  className?: string
}

export function Coverflow({
  items,
  initialIndex = 0,
  itemWidth = 720 / 1.5,
  itemHeight = 600 / 1.5,
  spacing = 56,
  centerGap = 150,
  angle = 55,
  depth = 160,
  visibleRange = 4,
  reflection = true,
  onIndexChange,
  className
}: CoverflowProps) {
  const count = items.length
  const clampIndex = React.useCallback(
    (n: number) => Math.min(Math.max(n, 0), Math.max(count - 1, 0)),
    [count]
  )

  // position เป็นเลขทศนิยมได้ เพื่อให้ลากแล้วเลื่อนต่อเนื่อง
  const [position, setPosition] = React.useState(() =>
    Math.min(Math.max(initialIndex, 0), Math.max(count - 1, 0))
  )
  const [dragging, setDragging] = React.useState(false)

  const rootRef = React.useRef<HTMLDivElement>(null)
  const wheelLock = React.useRef(0)
  const drag = React.useRef({
    active: false,
    moved: false,
    startX: 0,
    startPos: 0,
    lastX: 0,
    lastT: 0,
    velocity: 0
  })

  const active = clampIndex(Math.round(position))

  const onChangeRef = React.useRef(onIndexChange)
  onChangeRef.current = onIndexChange
  React.useEffect(() => {
    onChangeRef.current?.(active)
  }, [active])

  // เลื่อนด้วยทัชแพด/เมาส์แนวนอน (ไม่แย่งสกอลล์แนวตั้งของหน้าเว็บ)
  React.useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      if (Math.abs(e.deltaX) < 4) return
      const now = performance.now()
      if (now - wheelLock.current < 180) return
      wheelLock.current = now
      setPosition((p) =>
        Math.min(Math.max(Math.round(p) + Math.sign(e.deltaX), 0), count - 1)
      )
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [count])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startPos: position,
      lastX: e.clientX,
      lastT: performance.now(),
      velocity: 0
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d.active) return
    const dx = e.clientX - d.startX
    if (!d.moved) {
      if (Math.abs(dx) < 6) return
      d.moved = true
      setDragging(true)
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    const now = performance.now()
    const dt = now - d.lastT
    if (dt > 0) d.velocity = (e.clientX - d.lastX) / dt // px/ms
    d.lastX = e.clientX
    d.lastT = now

    const next = d.startPos - dx / spacing
    setPosition(Math.min(Math.max(next, -0.25), count - 1 + 0.25))
  }

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d.active) return
    d.active = false
    if (!d.moved) return
    setDragging(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    // ใส่โมเมนตัมจากความเร็วตอนปล่อยนิ้ว (จำกัดไม่เกิน 3 รูป)
    const flick = Math.max(Math.min((-d.velocity * 200) / spacing, 3), -3)
    setPosition(clampIndex(Math.round(position + flick)))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault()
        setPosition(clampIndex(active - 1))
        break
      case 'ArrowRight':
        e.preventDefault()
        setPosition(clampIndex(active + 1))
        break
      case 'Home':
        e.preventDefault()
        setPosition(0)
        break
      case 'End':
        e.preventDefault()
        setPosition(clampIndex(count - 1))
        break
    }
  }

  if (count === 0) return null

  const topOffset = itemHeight * 0.1
  const containerHeight = itemHeight * (reflection ? 1.7 : 1.25)
  const mask =
    'linear-gradient(to bottom, transparent 55%, rgba(0,0,0,0.6) 100%)'

  return (
    <div className={cn('w-full', className)}>
      <div
        ref={rootRef}
        role='region'
        aria-roledescription='carousel'
        aria-label='Cover flow'
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={cn(
          'relative mx-auto w-full touch-pan-y select-none overflow-hidden outline-none',
          'cursor-grab active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-ring'
        )}
        style={{ height: containerHeight, perspective: 1100 }}>
        {items.map((item, i) => {
          const d = i - position
          const abs = Math.abs(d)
          const sign = Math.sign(d)
          const near = Math.min(abs, 1)
          const far = Math.max(abs - 1, 0)

          const x = sign * (near * centerGap + far * spacing)
          const rotate = -sign * near * angle
          const z = -near * depth - far * 20
          const hidden = abs > visibleRange

          return (
            <div
              key={i}
              role='group'
              aria-roledescription='slide'
              aria-label={`${i + 1} / ${count}`}
              onClick={() => {
                if (drag.current.moved) return
                setPosition(i)
              }}
              className='absolute left-1/2 motion-reduce:transition-none'
              style={{
                width: itemWidth,
                height: itemHeight,
                marginLeft: -itemWidth / 2,
                top: topOffset,
                zIndex: 100 - Math.round(abs * 10),
                opacity: hidden ? 0 : 1,
                pointerEvents: hidden ? 'none' : 'auto',
                transform: `translate3d(${x}px, 0, ${z}px) rotateY(${rotate}deg)`,
                transition: dragging
                  ? 'none'
                  : 'transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 300ms',
                willChange: 'transform'
              }}>
              <img
                src={item.src}
                alt={item.alt ?? item.title ?? ''}
                draggable={false}
                className='h-full w-full rounded-lg object-cover shadow-2xl'
              />
              {reflection && (
                <img
                  src={item.src}
                  alt=''
                  aria-hidden
                  draggable={false}
                  className='pointer-events-none absolute left-0 w-full rounded-lg object-cover'
                  style={{
                    top: '100%',
                    marginTop: 2,
                    height: '100%',
                    opacity: 0.45,
                    transform: 'scaleY(-1)',
                    WebkitMaskImage: mask,
                    maskImage: mask
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
