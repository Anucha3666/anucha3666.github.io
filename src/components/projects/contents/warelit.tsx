import { cn } from '@/lib/utils'
import {
  Gauge,
  History,
  LayoutDashboard,
  QrCode,
  ShieldCheck,
  Users,
  Warehouse,
  type LucideIcon
} from 'lucide-react'
import { SectionTitle } from '../section-title'

/**
 * Detailed content for the Warelit project modal.
 *
 * Status, role, tech stack, highlights and links live in the project's
 * `overview` (see ProjectOverview), so they are not repeated here.
 * Facts come from the live site (warelit.vercel.app) and the project PDF.
 * Do not add metrics (users, % improvements) unless they are verified.
 */

const features: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Warehouse,
    title: 'Multi-warehouse management',
    description:
      'Handle several warehouses, each with its own members, roles and inventory, inside one organization.'
  },
  {
    icon: ShieldCheck,
    title: 'Approval before stock changes',
    description:
      'Stock in / stock out requests are queued and must be approved or rejected before inventory is updated.'
  },
  {
    icon: QrCode,
    title: 'QR code workflow',
    description:
      'Generate and print product QR codes, then scan them with the camera to open product details quickly.'
  },
  {
    icon: LayoutDashboard,
    title: 'Operational dashboard',
    description:
      'Daily stock totals, pending approvals, out-of-stock and low-stock alerts, and a 7-day movement trend.'
  },
  {
    icon: Users,
    title: 'Role-based access',
    description:
      'Owner, Admin and Staff roles with a clear permission matrix for products, approvals and members.'
  },
  {
    icon: Gauge,
    title: 'Plan & usage limits',
    description:
      'Free, Pro and Business plans with usage limits that stop a team from exceeding its plan capacity.'
  }
]

const inventoryFlow = [
  'Create / edit product',
  'Request stock in / out',
  'Pending approval',
  'Approve or reject',
  'Inventory updated',
  'History recorded'
]

const roles = [
  {
    name: 'Owner',
    description: 'Full access, including organization and warehouse settings.'
  },
  {
    name: 'Admin',
    description:
      'Manages products, approvals, movement history and team members.'
  },
  {
    name: 'Staff',
    description:
      'Views products, requests stock movements, prints QR codes and views usage.'
  }
]

export const WarelitContent = () => {
  return (
    <div className='space-y-12'>
      {/* Problem */}
      <section className='rounded-2xl border border-zinc-200/80 p-6 dark:border-white/10'>
        <SectionTitle>The problem</SectionTitle>
        <p className='leading-7 text-zinc-600 dark:text-zinc-400'>
          Small teams often track stock in spreadsheets or adopt heavy
          enterprise systems. Warelit offers a simpler middle ground: one place
          for products, stock movements, approvals and team access, with a
          controlled workflow that reduces mistakes.
        </p>
      </section>

      {/* Features */}
      <section>
        <SectionTitle>Features</SectionTitle>
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className={cn(
                'rounded-2xl border border-zinc-200/80 p-5',
                'transition-all duration-300 hover:-translate-y-1 hover:shadow-lg',
                'dark:border-white/10 dark:bg-white/[0.02]'
              )}>
              <div className='mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-400/10 dark:text-violet-300'>
                <Icon className='h-5 w-5' />
              </div>
              <h5 className='font-bold text-zinc-950 dark:text-white'>
                {title}
              </h5>
              <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Inventory flow */}
      <section>
        <SectionTitle>Inventory flow</SectionTitle>
        <ol className='flex flex-col gap-3 lg:flex-row lg:items-stretch'>
          {inventoryFlow.map((step, index) => (
            <li
              key={step}
              className='flex flex-1 items-center gap-3 rounded-xl border border-zinc-200/80 px-4 py-3 text-sm font-semibold dark:border-white/10 lg:flex-col lg:justify-center lg:text-center'>
              <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-xs font-bold text-white dark:bg-white dark:text-zinc-950'>
                {index + 1}
              </span>
              <span className='text-zinc-800 dark:text-zinc-200'>{step}</span>
            </li>
          ))}
        </ol>
        <p className='mt-3 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400'>
          <History className='h-4 w-4' />
          If a request is rejected, it can be resubmitted.
        </p>
      </section>

      {/* Roles */}
      <section>
        <SectionTitle>Roles & permissions</SectionTitle>
        <div className='grid gap-4 md:grid-cols-3'>
          {roles.map((role) => (
            <div
              key={role.name}
              className='rounded-2xl border border-zinc-200/80 p-5 dark:border-white/10'>
              <h5 className='font-bold text-zinc-950 dark:text-white'>
                {role.name}
              </h5>
              <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                {role.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TODO: add "Challenges & learnings" once confirmed with real experience. */}
    </div>
  )
}
