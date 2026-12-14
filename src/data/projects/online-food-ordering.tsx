import { OnlineFoodOrderingContent } from '@/components/projects/contents/online-food-ordering'

export const OnlineFoodOrderingProject = {
  category: 'Web Application',
  title: 'OFO | Mochi Mochi Online Food Ordering',
  src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797050376/home_evtfvm.webp',
  description:
    'A customer-facing food ordering web application for Mochi Mochi. Users can browse the menu, add items to the cart, and place Cash on Delivery (COD) orders. Built as a frontend-only project storing data in localStorage. Preserved as a prototype since the store has closed.',
  demoUrl: 'https://ofo.vercel.app/',
  overview: {
    status: 'completed',
    role: 'Designed and developed the web application.',
    techStack: [
      'Next.js 14.2 (App Router)',
      'React 18',
      'TypeScript 5',
      'Tailwind CSS 3.4',
      'Framer Motion 11',
      'Lottie'
    ],
    highlights: [
      'Frontend-only architecture with no backend; data persisted via localStorage',
      'Menu search and category filtering, shopping cart, and order history',
      'Toggle store ordering status via environment variables',
      'Cash on Delivery (COD) payment method only'
    ]
  },
  content: <OnlineFoodOrderingContent />
}
