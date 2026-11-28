import { SaraburiSouvenirsContent } from '@/components/projects'

export const SaraburiSouvenirsProject = {
  category: 'E-Commerce Platform',
  title: 'SS | Saraburi Souvenirs',
  src: '/images/projects/ss/home.webp',
  description:
    'A multilingual storefront for Saraburi souvenirs, built around the local curry puff and tourism promotion.',
  demoUrl: 'https://saraburi-souvenir.vercel.app/th',
  overview: {
    status: 'in-progress', // TODO: ยืนยัน (หน้าเว็บแสดง v1.0.2)
    role: 'Developed the website.', // TODO: ระบุให้ชัดว่าทำส่วนไหนบ้าง
    techStack: ['Next.js', 'Vercel', 'Cloudinary'], // TODO: เติม TypeScript / Tailwind ถ้าใช้จริง
    highlights: [
      'Thai, English and Chinese language support',
      'Image delivery through Cloudinary',
      'Open Graph, Twitter card and JSON-LD metadata',
      'Deployed on Vercel'
    ]
  },
  content: <SaraburiSouvenirsContent />
}
