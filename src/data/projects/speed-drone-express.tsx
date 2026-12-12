import { SpeedDroneExpressContent } from '@/components/projects/contents/speed-drone-express'

export const SpeedDroneExpressProject = {
  category: 'Drone Delivery · 3D Simulation',
  title: 'Speed Drone Express',
  src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797042196/login_khwhda.webp',
  description:
    'A drone parcel service you can actually click through: book a delivery, pay with a test card, then follow your drone in live 3D over a generated city. Every flow works, and all data is simulated in the browser.',
  // Change to the real deployed URL once the Vercel deploy succeeds.
  // Also update DEMO_URL at the top of sde-content.tsx.
  demoUrl: 'https://speed-drone-express.vercel.app/track/SDE-DEMO01',
  overview: {
    status: 'completed',
    role: 'Freelance developer. Commissioned in 2024 for a business-school capstone and responsible for the whole front end: UI, simulated data layer, state management, 3D tracking and end-to-end tests.',
    techStack: [
      'Next.js 14',
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Three.js',
      'React Three Fiber',
      'Redux Toolkit',
      'Leaflet',
      'Framer Motion',
      'Playwright'
    ],
    highlights: [
      'Live 3D drone tracking over a code-generated city, with four camera modes, a HUD and a synced mini map',
      'Complete customer-to-admin flow with simulated data: book, pay, track, cancel and manage',
      'Flights are computed from stored time, so a page refresh resumes the drone mid-air',
      'Three.js loads only on tracking pages, with a 2D map fallback when WebGL is unavailable'
    ]
  },
  content: <SpeedDroneExpressContent />
}
