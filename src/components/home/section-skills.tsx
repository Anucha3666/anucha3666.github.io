'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

// คลาสของกรอบกราฟต้องเหมือนต้นฉบับทุกตัวอักษร ขนาดที่จองไว้จึงเท่าเดิม
const GRAPH_FRAME =
  ' w-screen h-[98vh] overflow-hidden flex justify-start rounded- -2xl  relative'

// กราฟสามมิติ (reagraph + three.js ประมาณ 1.3MB) แยกเป็นคนละชั้นโค้ด
// และจะเริ่มดาวน์โหลดเมื่อกรอบกราฟเข้าใกล้จอเท่านั้น (rootMargin ล่วงหน้า 400px)
const SkillsGraphCanvas = dynamic(() => import('./skills-graph-canvas'), {
  ssr: false,
  loading: () => null
})

export default function Graph() {
  const frameRef = useRef<HTMLDivElement | null>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    if (shouldLoad) return

    const element = frameRef.current

    if (!element) return

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true)

      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [shouldLoad])

  return (
    <div ref={frameRef} className={GRAPH_FRAME}>
      {shouldLoad ? <SkillsGraphCanvas /> : null}
    </div>
  )
}
