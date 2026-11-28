import { ColorGuessingGameContent } from '@/components/projects/contents/color-guessing-game'

export const ColorGuessingGameProject = {
  category: 'Game',
  title: 'CGG | Color Guessing Game',
  src: '/images/projects/ccg/home.webp',
  description:
    'A browser game where players spot the odd-shade tile: nine rounds, ten seconds each.',
  demoUrl: 'https://cgg-color-guessing-game.vercel.app/',
  overview: {
    status: 'completed', // TODO: ยืนยัน
    role: 'Designed and developed the game.', // TODO: ระบุให้ตรงกับที่ทำจริง
    techStack: ['Vercel'], // TODO: เติม framework / styling ที่ใช้จริง
    highlights: [
      'Nine timed rounds of ten seconds each',
      'Streak tracking and per-round results',
      'Responsive on desktop and mobile',
      'Open Graph and Twitter card previews for sharing'
    ]
  },
  content: <ColorGuessingGameContent />
}
