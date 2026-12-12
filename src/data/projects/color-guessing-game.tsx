import { ColorGuessingGameContent } from '@/components/projects/contents/color-guessing-game'

export const ColorGuessingGameProject = {
  category: 'Game',
  title: 'CGG | Color Guessing Game',
  src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797042988/home_z4gcm9.webp',
  description:
    'A browser game where players spot the odd-shade tile: nine rounds, ten seconds each.',
  demoUrl: 'https://cgg-color-guessing-game.vercel.app/',
  overview: {
    status: 'completed',
    role: 'Designed and developed the game.',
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
