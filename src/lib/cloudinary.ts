const CLOUDINARY_PREFIX = 'https://res.cloudinary.com/dqj0esw62/image/upload/'

/**
 * เติมพารามิเตอร์แปลงภาพให้ URL ของ Cloudinary โดยไม่แตะไฟล์ต้นฉบับ
 * - f_auto: ส่งรูปแบบที่เบาที่สุดที่เบราว์เซอร์รองรับ (avif/webp)
 * - q_auto: คุณภาพที่ Cloudinary เลือกให้ตามเนื้อภาพ (หน้าตาใกล้ต้นฉบับ)
 * - w_: ความกว้างที่ต้องการ (ใส่เผื่อ 2x สำหรับจอ Retina)
 * URL ที่ไม่ใช่ Cloudinary หรือที่แปลงไว้แล้วจะถูกคืนค่าเดิม
 */
export function cloudinaryImage(src: string, width: number): string {
  if (!src || !src.startsWith(CLOUDINARY_PREFIX)) return src
  if (/\/upload\/[^/]*w_\d+/.test(src)) return src

  const rest = src.slice(CLOUDINARY_PREFIX.length)

  return `${CLOUDINARY_PREFIX}f_auto,q_auto,w_${width}/${rest}`
}
