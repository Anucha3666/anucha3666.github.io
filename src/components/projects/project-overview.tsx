import { cn } from '@/lib/utils'
import { TProjectOverview, TProjectStatus } from '@/types'
import { IconBrandGithub } from '@tabler/icons-react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import type { ReactNode } from 'react'

const statusLabel: Record<TProjectStatus, string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  archived: 'Archived'
}

const statusStyle: Record<TProjectStatus, string> = {
  completed:
    'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300',
  'in-progress':
    'bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300',
  archived: 'bg-zinc-100 text-zinc-600 dark:bg-white/5 dark:text-zinc-400'
}

const Label = ({ children }: { children: ReactNode }) => (
  <h4 className='mb-2 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400'>
    {children}
  </h4>
)

export const ProjectOverviewCard = ({
  overview,
  demoUrl
}: {
  overview: TProjectOverview
  demoUrl?: string
}) => {
  const { status, role, techStack, highlights, githubUrl } = overview

  return (
    <section
      aria-label='Project overview'
      className='mb-8 grid gap-6 rounded-2xl border border-zinc-200/80 p-6 dark:border-white/10 md:grid-cols-[1fr_1.2fr]'>
      {/* Left: status, role, links */}
      <div className='space-y-5'>
        <div>
          <Label>Status</Label>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold',
              statusStyle[status]
            )}>
            <CheckCircle2 className='h-3.5 w-3.5' />
            {statusLabel[status]}
          </span>
        </div>

        <div>
          <Label>My role</Label>
          <p className='text-sm leading-6 text-zinc-700 dark:text-zinc-300'>
            {role}
          </p>
        </div>

        {(demoUrl || githubUrl) && (
          <div>
            <Label>Links</Label>
            <div className='flex flex-wrap gap-3 text-sm font-semibold'>
              {demoUrl && (
                <a
                  href={demoUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center gap-1 text-violet-600 hover:underline dark:text-violet-300'>
                  Live demo
                  <ArrowUpRight className='h-4 w-4' />
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center gap-1 text-zinc-700 hover:underline dark:text-zinc-300'>
                  <IconBrandGithub className='h-4 w-4' />
                  Source
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Right: highlights, tech stack */}
      <div className='space-y-5'>
        <div>
          <Label>Highlights</Label>
          <ul className='space-y-2'>
            {highlights.map((item) => (
              <li
                key={item}
                className='flex gap-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300'>
                <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500' />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Label>Tech stack</Label>
          <div className='flex flex-wrap gap-2'>
            {techStack.map((tech) => (
              <span
                key={tech}
                className='rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300'>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
