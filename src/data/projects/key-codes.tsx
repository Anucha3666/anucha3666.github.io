import { KeyCodesContent } from '@/components/projects'

export const KeyCodesProject = {
  category: 'Developer Tools',
  title: 'KC | Key Codes',
  src: '/images/projects/kc/home.webp',
  description:
    'A keyboard interaction lab: a real-time key event tester, reference table, guides, live examples and FAQ.',
  demoUrl: 'https://36key-codes.vercel.app/',
  overview: {
    status: 'completed', // TODO: ยืนยัน
    role: 'Designed and developed the tool and wrote its reference, guides and examples.', // TODO: ยืนยัน
    techStack: ['React', 'TypeScript', 'Chakra UI', 'Cloudinary', 'Vercel'],
    highlights: [
      'Real-time tester showing key, code, keyCode, which, location and modifiers',
      'On-screen keyboard visualizer',
      'Reference of 99 keys in 8 categories',
      '8 interactive, copy-paste examples (command palette, typing test, Vim-style modes, accessible tabs)',
      '6 guides and a 32-question FAQ'
    ]
  },
  content: <KeyCodesContent />
}
