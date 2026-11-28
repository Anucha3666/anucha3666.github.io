'use client'

import dynamic from 'next/dynamic'

// กราฟสามมิติ (reagraph + three.js ประมาณ 1.9MB) แยกออกเป็นคนละชั้นโค้ด
// เพื่อไม่ให้ก้อนหลักต้องแบกไว้ตั้งแต่โหลดหน้าแรก
// - ssr: false เพราะ WebGL canvas เรนเดอร์ได้ฝั่งไคลเอนต์เท่านั้น (พฤติกรรมเดิม)
// - ตัวโหลดสำรองใช้คลาสเดียวกับกรอบจริง (w-screen h-[98vh]) พื้นที่จึงถูกจองไว้เท่าเดิม
const SkillsGraphCanvas = dynamic(() => import('./skills-graph-canvas'), {
  ssr: false,
  loading: () => (
    <div className=' w-screen h-[98vh] overflow-hidden flex justify-start rounded- -2xl  relative' />
  )
})

export default function Graph() {
  return <SkillsGraphCanvas />
}
