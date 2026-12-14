'use client'

import { cn } from '@/lib/utils'
import { Check, Copy, Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'

const EMAIL = 'anucha.ram3666@gmail.com'

const cardClassName = cn(
  'rounded-[1.6rem] border border-zinc-200/80 bg-white/75 backdrop-blur-xl',
  'shadow-[0_18px_55px_-30px_rgba(0,0,0,0.35)]',
  'dark:border-white/10 dark:bg-white/[0.045]'
)

const inputClassName = cn(
  'w-full rounded-xl border border-zinc-200 bg-white/70 px-4 py-3 text-sm',
  'outline-none transition-all placeholder:text-zinc-400',
  'focus:border-violet-400 focus:ring-4 focus:ring-violet-500/15',
  'dark:border-white/10 dark:bg-white/5'
)

export const SectionContact = () => {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const data = new FormData(event.currentTarget)
    const name = String(data.get('name'))
    const email = String(data.get('email'))
    const subject = String(data.get('subject'))
    const message = String(data.get('message'))
    const body = `${message}\n\nFrom: ${name} (${email})`

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <section
      id='contact'
      className='relative isolate w-full px-4 py-16 text-zinc-950 dark:text-white sm:px-6 lg:px-8'>
      <div className='mx-auto w-full max-w-7xl'>
        {/* Header */}
        <div className='mx-auto max-w-3xl pb-9 text-center'>
          <h2 className='text-balance text-4xl font-black tracking-tight'>
            Get In{' '}
            <span className='bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 bg-clip-text text-transparent'>
              Touch
            </span>
          </h2>
          <p className='mx-auto mt-2 max-w-2xl text-pretty text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
            Have a project, an opportunity or just want to say hi? Send me a
            message.
          </p>
        </div>

        <div className='mx-auto grid max-w-3xl gap-4'>
          {/* Email */}
          <div>
            <div className={cn(cardClassName, 'p-5')}>
              <div className='flex items-center gap-3'>
                <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/20 dark:text-violet-400'>
                  <Mail className='h-5 w-5' aria-hidden='true' />
                </div>
                <div className='min-w-0 flex-1'>
                  <p className='text-xs font-bold uppercase tracking-[0.18em] text-zinc-400'>
                    Email
                  </p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className='block break-all text-sm font-bold hover:text-violet-600 dark:hover:text-violet-300'>
                    {EMAIL}
                  </a>
                </div>
                <button
                  type='button'
                  onClick={copyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email'}
                  className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 transition-all hover:scale-105 hover:border-violet-400 active:scale-95 dark:border-white/10'>
                  {copied ? (
                    <Check className='h-4 w-4 text-emerald-500' />
                  ) : (
                    <Copy className='h-4 w-4' />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className={cn(
              cardClassName,
              'grid gap-4 p-5 sm:grid-cols-2 sm:p-8'
            )}>
            <label className='grid gap-1.5 text-xs font-bold'>
              Name
              <input
                name='name'
                required
                autoComplete='name'
                placeholder='Your name'
                className={inputClassName}
              />
            </label>

            <label className='grid gap-1.5 text-xs font-bold'>
              Email
              <input
                name='email'
                type='email'
                required
                autoComplete='email'
                placeholder='you@example.com'
                className={inputClassName}
              />
            </label>

            <label className='grid gap-1.5 text-xs font-bold sm:col-span-2'>
              Subject
              <input
                name='subject'
                required
                placeholder='What is this about?'
                className={inputClassName}
              />
            </label>

            <label className='grid gap-1.5 text-xs font-bold sm:col-span-2'>
              Message
              <textarea
                name='message'
                required
                rows={6}
                placeholder='Tell me about your idea...'
                className={cn(inputClassName, 'resize-none')}
              />
            </label>

            <button
              type='submit'
              className={cn(
                'inline-flex items-center justify-center gap-2 rounded-xl sm:col-span-2',
                'bg-zinc-950 px-5 py-3 text-sm font-bold text-white',
                'transition-all duration-200 hover:-translate-y-1',
                'hover:shadow-[5px_5px_0_0_rgba(124,58,237,0.7)]',
                'active:translate-y-0 active:scale-95',
                'dark:bg-white dark:text-zinc-950'
              )}>
              <Send className='h-4 w-4' aria-hidden='true' />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
