import { TicTacToeContent } from '@/components/projects/contents/tic-tac-toe'

export const TicTacToeProject = {
  category: 'Web Game',
  title: 'TTT | Tic Tac Toe',
  src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797098146/Tic_Tac_Toe_rwlkfi.webp',
  description:
    'A browser Tic Tac Toe game: play the computer, share one screen, or open an online room with a friend, with XP, levels, a leaderboard and friends.',
  demoUrl: 'https://tic-tac-toe-mocha-eta-26.vercel.app/',
  overview: {
    status: 'completed',
    role: 'Developed the website.',
    techStack: [
      'Next.js 14',
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'MongoDB'
    ],
    highlights: [
      'Three play modes: vs Computer, Pass & play and online rooms',
      'Hard AI plays with Minimax',
      'Realtime rooms over Server-Sent Events with polling fallback',
      'XP, levels, ranks, leaderboard and friends'
    ]
  },
  content: <TicTacToeContent />
}
