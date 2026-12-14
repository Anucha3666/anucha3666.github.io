'use client'

import {
  ArrowUpRight,
  Cable,
  Check,
  ChevronRight,
  Cpu,
  Gauge,
  HardHat,
  Router,
  Server,
  ShieldCheck,
  Wrench
} from 'lucide-react'

const workAreas = [
  {
    number: '01',
    icon: Server,
    title: 'Server room & infrastructure',
    description:
      'Keeping back-end systems ready to run, from organizing server racks and inspecting equipment to resolving network infrastructure issues.',
    tags: ['Rack setup', 'Network care', 'Maintenance']
  },
  {
    number: '02',
    icon: Cable,
    title: 'Fiber optic & cabling',
    description:
      'Installing, routing and repairing fiber optic and signal cable systems, keeping them tidy and performing at full capacity.',
    tags: ['Fiber optic', 'Signal cable', 'Installation']
  },
  {
    number: '03',
    icon: Router,
    title: 'On-site network service',
    description:
      'Working on site to set up routers, troubleshoot internet connections and get customers back online quickly.',
    tags: ['Router setup', 'Troubleshooting', 'On-site']
  }
]

const capabilities = [
  'Install and upgrade cabling systems and communication equipment',
  'Inspect and maintain networks and telecommunication equipment',
  'Provide on-site customer service with systematic diagnosis and problem solving',
  'Prepare maintenance reports and technical summaries for relevant teams',
  'Share knowledge and train students on telecommunication systems'
]

export function MaintenanceTechnicianWork() {
  return (
    <section
      className='relative isolate overflow-hidden p-4 text-foreground '
      aria-labelledby='maintenance-heading'>
      <div className='pointer-events-none absolute inset-0 -z-10' />
      <div className='mx-auto max-w-6xl '>
        <div className='grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-end'>
          <div>
            <div className='mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-sm'>
              <span
                className='size-1.5 rounded-full bg-primary'
                aria-hidden='true'
              />
              What I do
            </div>
            <h2
              id='maintenance-heading'
              className='max-w-xl text-4xl font-semibold tracking-tight sm:text-6xl'>
              From the server room{' '}
              <span className='text-muted-foreground'>to the field.</span>
            </h2>
          </div>
          <div className='lg:pb-2'>
            <p className='max-w-xl text-base leading-8 text-muted-foreground sm:text-lg'>
              My work isn&apos;t limited to one place. It covers everything from
              maintaining back-end systems to going into the field and solving
              problems so customers can get on with their work.
            </p>
            <div className='mt-7 flex flex-wrap gap-3 text-sm text-muted-foreground'>
              <span className='inline-flex items-center gap-2'>
                <Wrench className='size-4 text-foreground' /> Hands-on problem
                solving
              </span>
              <span className='inline-flex items-center gap-2'>
                <ShieldCheck className='size-4 text-foreground' /> Reliable
                maintenance
              </span>
            </div>
          </div>
        </div>

        <div className='mt-14 grid gap-4 md:grid-cols-3'>
          {workAreas.map(({ number, icon: Icon, title, description, tags }) => (
            <article
              key={number}
              className='group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-2xl hover:shadow-foreground/5'>
              <div className='mb-16 flex items-start justify-between'>
                <div className='flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/10'>
                  <Icon className='size-5' aria-hidden='true' />
                </div>
                <span className='font-mono text-xs text-muted-foreground'>
                  / {number}
                </span>
              </div>
              <h3 className='text-xl font-semibold tracking-tight'>{title}</h3>
              <p className='mt-3 min-h-20 text-sm leading-7 text-muted-foreground'>
                {description}
              </p>
              <div className='mt-6 flex flex-wrap gap-2'>
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className='rounded-full border border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground'>
                    {tag}
                  </span>
                ))}
              </div>
              <ArrowUpRight
                className='absolute bottom-6 right-6 size-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground'
                aria-hidden='true'
              />
            </article>
          ))}
        </div>

        <div className='mt-4 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]'>
          <div className='relative min-h-[360px] overflow-hidden rounded-2xl border border-border bg-muted p-8 sm:p-10'>
            <div className='absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_7%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_7%,transparent)_1px,transparent_1px)] bg-[size:40px_40px]' />
            <div className='relative flex h-full flex-col justify-between'>
              <div className='flex items-center justify-between'>
                <span className='font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground'>
                  Field notes / 24
                </span>
                <Gauge
                  className='size-5 text-muted-foreground'
                  aria-hidden='true'
                />
              </div>
              <div>
                <p className='font-mono text-sm text-muted-foreground'>
                  CORE SKILLS
                </p>
                <h3 className='mt-3 max-w-md text-3xl font-semibold tracking-tight sm:text-4xl'>
                  Real work, real solutions and a structured handover.
                </h3>
                <div className='mt-8 flex items-center gap-3 text-sm text-muted-foreground'>
                  <Cpu className='size-4' /> Technical support across every
                  layer
                </div>
              </div>
            </div>
          </div>

          <div className='rounded-2xl border border-border bg-card p-8 sm:p-10'>
            <div className='flex items-center gap-3'>
              <div className='flex size-10 items-center justify-center rounded-full border border-border bg-muted'>
                <HardHat className='size-4' aria-hidden='true' />
              </div>
              <div>
                <p className='text-sm font-medium'>A complete toolkit</p>
                <p className='text-xs text-muted-foreground'>
                  Skills I use every day
                </p>
              </div>
            </div>
            <ul className='mt-8 flex flex-col gap-5'>
              {capabilities.map((capability) => (
                <li
                  key={capability}
                  className='flex gap-3 text-sm leading-6 text-muted-foreground'>
                  <span className='mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground'>
                    <Check
                      className='size-2.5'
                      strokeWidth={3}
                      aria-hidden='true'
                    />
                  </span>
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
            <div className='mt-8 border-t border-border pt-6'>
              <span className='inline-flex items-center gap-1 text-sm font-medium'>
                Ready for the next challenge{' '}
                <ChevronRight className='size-4' aria-hidden='true' />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
