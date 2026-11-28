import { cn } from '@/lib/utils'
import { TDeviceMode, TProject } from '@/types'
import {
  ArrowUpRight,
  Expand,
  Laptop,
  MonitorSmartphone,
  Smartphone,
  Sparkles
} from 'lucide-react'
import { useState } from 'react'
import { DeviceProjectPreview } from './device-project-preview'
import { ProjectOverviewCard } from './project-overview'

export const ProjectContent = ({ project }: { project: TProject }) => {
  const [deviceMode, setDeviceMode] = useState<TDeviceMode>('desktop')

  return (
    <div className='w-full '>
      {/* Project header */}
      <div className='mb-8 flex flex-col gap-5 border-b border-zinc-200/80 pb-8 dark:border-white/10 md:flex-row md:items-end md:justify-between'>
        <div>
          <div className='mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-violet-600 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300'>
            <Sparkles className='h-3.5 w-3.5' />
            {project.category}
          </div>

          <h3 className='text-3xl font-black tracking-tight text-zinc-950 dark:text-white md:text-5xl'>
            {project.title}
          </h3>

          {project.description && (
            <p className='mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400 md:text-lg'>
              {project.description}
            </p>
          )}
        </div>

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target='_blank'
            rel='noreferrer'
            className={cn(
              'group inline-flex shrink-0 items-center justify-center gap-2',
              'rounded-full bg-zinc-950 px-5 py-3',
              'text-sm font-bold text-white',
              'transition-all duration-300',
              'hover:-translate-y-1 hover:shadow-xl',
              'dark:bg-white dark:text-zinc-950'
            )}>
            View live project
            <ArrowUpRight className='h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
          </a>
        )}
      </div>

      {project.overview && (
        <ProjectOverviewCard
          overview={project.overview}
          demoUrl={project.demoUrl}
        />
      )}

      {/* Preview card */}
      <div
        className={cn(
          'relative overflow-hidden rounded-[2rem]',
          'border border-zinc-200/80 bg-zinc-100/80',
          'shadow-[0_30px_100px_-45px_rgba(0,0,0,0.5)]',
          'dark:border-white/10 dark:bg-[#0d1018]'
        )}>
        {/* Preview background */}
        <div className='pointer-events-none absolute inset-0'>
          <div className='absolute -left-32 -top-32 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl' />

          <div className='absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl' />

          <div
            className='absolute inset-0 opacity-[0.04] dark:opacity-[0.08]'
            style={{
              backgroundImage:
                'radial-gradient(currentColor 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />
        </div>

        {/* Toolbar */}
        <div className='relative z-20 flex flex-col gap-4 border-b border-zinc-200/70 bg-white/60 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-black/20 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex gap-1.5'>
              <span className='h-3 w-3 rounded-full bg-red-400' />
              <span className='h-3 w-3 rounded-full bg-amber-400' />
              <span className='h-3 w-3 rounded-full bg-emerald-400' />
            </div>

            <div className='hidden h-7 w-px bg-zinc-200 dark:bg-white/10 sm:block' />

            <div className='flex items-center gap-2 text-sm font-semibold text-zinc-600 dark:text-zinc-300'>
              <MonitorSmartphone className='h-4 w-4' />
              Responsive preview
            </div>
          </div>

          {/* Device switch */}
          <div className='grid grid-cols-2 rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-white/10 dark:bg-white/5'>
            <button
              type='button'
              onClick={() => setDeviceMode('mobile')}
              className={cn(
                'flex items-center justify-center gap-2 rounded-lg px-4 py-2',
                'text-sm font-semibold transition-all duration-200',
                deviceMode === 'mobile'
                  ? 'bg-white text-zinc-950 shadow-sm dark:bg-white dark:text-zinc-950'
                  : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              )}>
              <Smartphone className='h-4 w-4' />
              Mobile
            </button>

            <button
              type='button'
              onClick={() => setDeviceMode('desktop')}
              className={cn(
                'flex items-center justify-center gap-2 rounded-lg px-4 py-2',
                'text-sm font-semibold transition-all duration-200',
                deviceMode === 'desktop'
                  ? 'bg-white text-zinc-950 shadow-sm dark:bg-white dark:text-zinc-950'
                  : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              )}>
              <Laptop className='h-4 w-4' />
              Desktop
            </button>
          </div>
        </div>

        {/* Device */}
        <div className='relative z-10'>
          <DeviceProjectPreview project={project} mode={deviceMode} />
        </div>

        {/* Bottom status */}
        <div className='relative z-20 flex flex-col gap-3 border-t border-zinc-200/70 bg-white/60 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-black/20 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400'>
            <span className='relative flex h-2.5 w-2.5'>
              <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50' />
              <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500' />
            </span>

            {project.demoUrl
              ? 'Interactive live preview'
              : 'Project interface preview'}
          </div>

          <div className='flex items-center gap-2 text-sm font-medium text-zinc-500 dark:text-zinc-400'>
            <Expand className='h-4 w-4' />

            {deviceMode === 'mobile'
              ? 'iPhone X viewport'
              : 'MacBook Pro viewport'}
          </div>
        </div>
      </div>

      {project.content && (
        <div className='mt-12'>
          <h3 className='mb-6 text-2xl font-black tracking-tight'>Details</h3>
          {project.content}
        </div>
      )}
    </div>
  )
}
