import { WarelitContent } from '@/components/projects'

export const WarelitProject = {
  category: 'Warehouse Management SaaS',
  title: 'Warelit',
  src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797043264/home_mxplzv.webp',
  description:
    'A lightweight warehouse and inventory management platform for small teams, with approval-based stock movements, QR code workflows, and role-based access.',
  demoUrl: 'https://warelit.vercel.app/',
  overview: {
    status: 'completed',
    role: 'Designed and built the product end to end as an independent developer: UI/UX, frontend, data model, authentication and permissions, and deployment.',
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'React Query',
      'Supabase (Auth, Postgres, RLS, Storage)'
    ],
    highlights: [
      'Approval workflow: stock in/out requests are reviewed before inventory changes',
      'Multi-warehouse management with Owner / Admin / Staff roles',
      'QR code generation, printing and camera scanning',
      'Live on Vercel with pricing plans and usage limits'
    ]
  },
  content: <WarelitContent />
}
