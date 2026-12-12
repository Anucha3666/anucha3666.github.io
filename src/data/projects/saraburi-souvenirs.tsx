import { SaraburiSouvenirsContent } from '@/components/projects'

// Cover is remote (Cloudinary). No local image files are needed for this project.
export const SaraburiSouvenirsProject = {
  category: 'Tourism Website',
  title: 'SS | Saraburi Souvenirs',
  src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797042942/home_eazvzp.webp',
  description:
    'A trilingual website (Thai, English, Chinese) promoting Saraburi souvenirs and tourism, centered on the local curry puff.',
  demoUrl: 'https://saraburi-souvenir.vercel.app/th',
  overview: {
    status: 'completed',
    role: 'Developed the website.',
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Cloudinary',
      'Vercel'
    ],
    highlights: [
      'Thai, English and Chinese language support',
      'Reported #1 Google ranking for the keyword saraburi souvenirs',
      'Image delivery through Cloudinary',
      'Deployed on Vercel'
    ]
  },
  content: <SaraburiSouvenirsContent />
}
