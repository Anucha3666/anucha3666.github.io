'use client'

import { NavItems } from '@/components/ui/resizable-navbar'
import { cloudinaryImage } from '@/lib/cloudinary'
import { cn } from '@/lib/utils'
import { FileText, Menu, Monitor, Moon, Sun, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { PhotoProvider, PhotoView } from 'react-photo-view'

type Theme = 'light' | 'dark'

type NavItem = {
  label: string
  id: string
}

type DocumentItem = {
  label: string
  image: string
  iconClassName: string
  hoverClassName: string
}

const navItems: NavItem[] = [
  {
    label: 'About',
    id: 'about'
  },
  {
    label: 'Projects',
    id: 'projects'
  },
  {
    label: 'Experience',
    id: 'experience'
  },
  {
    label: 'Certifications',
    id: 'certifications'
  },
  {
    label: 'Contact',
    id: 'contact'
  }
]

const documents: DocumentItem[] = [
  // {
  //   label: 'Resume',
  //   image:
  //     'https://res.cloudinary.com/dqj0esw62/image/upload/v1757298454/Resume_rjjbme.png',
  //   iconClassName: 'text-orange-500',
  //   hoverClassName:
  //     'hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700 dark:hover:border-orange-400/40 dark:hover:bg-orange-400/10 dark:hover:text-orange-300'
  // },
  {
    label: 'C.V.',
    image:
      'https://res.cloudinary.com/dqj0esw62/image/upload/v1757298440/CV_k474fe.png',
    iconClassName: 'text-blue-500',
    hoverClassName:
      'hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:hover:border-blue-400/40 dark:hover:bg-blue-400/10 dark:hover:text-blue-300'
  }
]

const applyTheme = (theme: Theme) => {
  const root = document.documentElement

  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme

  localStorage.setItem('portfolio-theme', theme)
}

const ThemeToggle = ({
  theme,
  mounted,
  onToggle
}: {
  theme: Theme
  mounted: boolean
  onToggle: () => void
}) => {
  return (
    <button
      type='button'
      onClick={onToggle}
      aria-label={
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      }
      title={
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      }
      className={cn(
        'group relative flex h-10 w-10 shrink-0',
        'items-center justify-center overflow-hidden',
        'rounded-xl border border-zinc-200/80',
        'bg-white/70 text-zinc-700 shadow-sm',
        'backdrop-blur-xl transition-all duration-300',
        'hover:-translate-y-0.5 hover:border-violet-300',
        'hover:bg-violet-50 hover:text-violet-600',
        'hover:shadow-lg active:translate-y-0 active:scale-95',
        'dark:border-white/10 dark:bg-white/5 dark:text-zinc-300',
        'dark:hover:border-violet-400/40',
        'dark:hover:bg-violet-400/10 dark:hover:text-violet-300'
      )}>
      <span className='absolute inset-0 bg-gradient-to-br from-cyan-400/0 via-violet-500/0 to-pink-500/0 transition-all duration-300 group-hover:from-cyan-400/10 group-hover:via-violet-500/10 group-hover:to-pink-500/10' />

      {!mounted ? (
        <Monitor className='relative z-10 h-4.5 w-4.5' />
      ) : theme === 'dark' ? (
        <Sun className='relative z-10 h-4.5 w-4.5 transition-transform duration-500 group-hover:rotate-45' />
      ) : (
        <Moon className='relative z-10 h-4.5 w-4.5 transition-transform duration-500 group-hover:-rotate-12' />
      )}
    </button>
  )
}

const DocumentButton = ({
  document,
  mobile = false,
  onClick
}: {
  document: DocumentItem
  mobile?: boolean
  onClick?: () => void
}) => {
  return (
    <PhotoView src={document.image}>
      <button
        type='button'
        onClick={onClick}
        aria-label={`View ${document.label}`}
        className={cn(
          'group relative inline-flex items-center justify-center',
          'overflow-hidden rounded-xl border border-zinc-200/80',
          'bg-white/70 font-bold text-zinc-700 shadow-sm',
          'backdrop-blur-xl transition-all duration-300',
          'hover:-translate-y-0.5 hover:shadow-lg',
          'active:translate-y-0 active:scale-95',
          'dark:border-white/10 dark:bg-white/5 dark:text-zinc-300',
          document.hoverClassName,
          mobile
            ? 'h-12 w-full gap-3 px-4 text-sm'
            : 'h-10 min-w-10 gap-2 px-3 text-xs xl:min-w-[6.5rem] xl:text-sm'
        )}>
        <FileText
          className={cn(
            'relative z-10 h-4 w-4 shrink-0',
            document.iconClassName
          )}
        />

        <span className={cn('relative z-10', !mobile && 'hidden xl:inline')}>
          {document.label}
        </span>
      </button>
    </PhotoView>
  )
}

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') as Theme | null

    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches

    const initialTheme: Theme = savedTheme ?? (prefersDark ? 'dark' : 'light')

    applyTheme(initialTheme)
    setTheme(initialTheme)
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    if (!isMobileMenuOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMobileMenuOpen])

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'

    applyTheme(nextTheme)
    setTheme(nextTheme)
  }

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false)

    const element = document.getElementById(sectionId)

    if (!element) return

    const navbarHeight = 64
    const elementPosition = element.getBoundingClientRect().top + window.scrollY

    window.scrollTo({
      top: elementPosition - navbarHeight,
      behavior: 'smooth'
    })
  }

  return (
    <PhotoProvider>
      <header
        className={cn(
          'sticky top-0 z-50 w-full',
          'h-16 supports-[height:100dvh]:h-[calc(4rem+env(safe-area-inset-top))]',
          'supports-[height:100dvh]:pt-[env(safe-area-inset-top)]',
          'border-b border-zinc-200/70',
          'bg-white/75 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.35)]',
          'backdrop-blur-2xl',
          'supports-[backdrop-filter]:bg-white/65',
          'dark:border-white/10 dark:bg-[#07090f]/75',
          'dark:supports-[backdrop-filter]:bg-[#07090f]/65'
        )}>
        {/* Decorative gradient line */}
        <div className='absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/70 to-transparent' />

        <div className='mx-auto flex h-full w-full max-w-[96rem] items-center justify-between gap-3 px-3 sm:px-5 lg:px-8'>
          {/* Logo */}
          <button
            type='button'
            onClick={() => scrollToSection('home')}
            aria-label='Go to home section'
            className={cn(
              'group flex min-w-0 shrink-0 items-center gap-2.5',
              'rounded-xl py-1 pr-2',
              'transition-all duration-300',
              'hover:bg-zinc-100/70',
              'dark:hover:bg-white/5'
            )}>
            <div
              className={cn(
                'relative flex h-10 w-10 shrink-0',
                'items-center justify-center overflow-hidden',
                'rounded-xl border border-zinc-200/80',
                'bg-white shadow-sm',
                'transition-all duration-300',
                'group-hover:rotate-3 group-hover:scale-105',
                'dark:border-white/10 dark:bg-white/90'
              )}>
              <Image
                src={cloudinaryImage(
                  'https://res.cloudinary.com/dqj0esw62/image/upload/v1782204364/AR_htyuyz.png',
                  96
                )}
                width={80}
                height={80}
                alt='Anucha Rampeungnit logo'
                className='h-full w-full object-contain'
                priority
              />
            </div>

            <div className='min-w-0 text-left'>
              <span className='block truncate text-2xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-base'>
                <span className='sm:hidden'>Anucha</span>

                <span className='hidden sm:inline'>Anucha Rampeungnit</span>
              </span>

              <span className='hidden truncate text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400 min-[450px]:block'>
                Engineering & Technology
              </span>
            </div>
          </button>

          {/* Desktop navigation */}
          <nav className='hidden min-w-0 flex-1 justify-center lg:flex'>
            <div className='rounded-2xl border border-zinc-200/70 bg-white/55 px-1.5 py-1 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]'>
              <NavItems items={navItems.map((item) => item.label)} />
            </div>
          </nav>

          {/* Desktop actions */}
          <div className='hidden shrink-0 items-center justify-end gap-2 lg:flex'>
            {documents.map((document) => (
              <DocumentButton key={document.label} document={document} />
            ))}

            <div className='mx-1 h-7 w-px bg-zinc-200 dark:bg-white/10' />

            <ThemeToggle
              theme={theme}
              mounted={mounted}
              onToggle={toggleTheme}
            />
          </div>

          {/* Mobile actions */}
          <div className='flex shrink-0 items-center gap-2 lg:hidden'>
            <ThemeToggle
              theme={theme}
              mounted={mounted}
              onToggle={toggleTheme}
            />

            <button
              type='button'
              onClick={() => setIsMobileMenuOpen((current) => !current)}
              aria-label={
                isMobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={isMobileMenuOpen}
              className={cn(
                'relative flex h-10 w-10 items-center justify-center',
                'rounded-xl border border-zinc-200/80',
                'bg-white/70 text-zinc-700 shadow-sm',
                'backdrop-blur-xl transition-all duration-300',
                'hover:border-violet-300 hover:bg-violet-50',
                'hover:text-violet-600 active:scale-95',
                'dark:border-white/10 dark:bg-white/5',
                'dark:text-zinc-300 dark:hover:border-violet-400/40',
                'dark:hover:bg-violet-400/10 dark:hover:text-violet-300'
              )}>
              {isMobileMenuOpen ? (
                <X className='h-5 w-5' />
              ) : (
                <Menu className='h-5 w-5' />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <div
          className={cn(
            'fixed inset-x-0 top-16 z-50 lg:hidden',
            'supports-[height:100dvh]:top-[calc(4rem+env(safe-area-inset-top))]',
            'transition-all duration-300 ease-out',
            isMobileMenuOpen
              ? 'pointer-events-auto visible opacity-100'
              : 'pointer-events-none invisible opacity-0'
          )}>
          {/* Overlay */}
          <button
            type='button'
            aria-label='Close navigation menu'
            onClick={() => setIsMobileMenuOpen(false)}
            className={cn(
              'fixed inset-0 top-16 bg-zinc-950/45',
              'supports-[height:100dvh]:top-[calc(4rem+env(safe-area-inset-top))]',
              'backdrop-blur-sm transition-opacity duration-300',
              isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
            )}
          />

          {/* Menu panel */}
          <div
            className={cn(
              'relative mx-3 mt-3 overflow-hidden',
              'rounded-[1.75rem] border border-zinc-200/80',
              'bg-white/95 p-3',
              'shadow-[0_30px_100px_-25px_rgba(0,0,0,0.45)]',
              'backdrop-blur-2xl',
              'transition-all duration-300',
              'dark:border-white/10 dark:bg-[#0b0d13]/95',
              isMobileMenuOpen
                ? 'translate-y-0 scale-100'
                : '-translate-y-4 scale-[0.98]'
            )}>
            {/* Mobile nav links */}
            <nav className='grid gap-1'>
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  type='button'
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    'group flex w-full items-center justify-between',
                    'rounded-xl px-4 py-3.5 text-left',
                    'text-sm font-bold text-zinc-700',
                    'transition-all duration-200',
                    'hover:bg-zinc-100 hover:text-violet-600',
                    'active:scale-[0.98]',
                    'dark:text-zinc-300 dark:hover:bg-white/5',
                    'dark:hover:text-violet-300'
                  )}>
                  <span>{item.label}</span>

                  <span
                    className={cn(
                      'flex h-6 w-6 items-center justify-center',
                      'rounded-full bg-zinc-100',
                      'text-xs font-black text-zinc-400',
                      'transition-all duration-200',
                      'group-hover:bg-violet-500',
                      'group-hover:text-white',
                      'dark:bg-white/5'
                    )}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </nav>

            <div className='my-3 h-px bg-zinc-200/80 dark:bg-white/10' />

            {/* Mobile documents */}
            <div className='grid grid-cols-2 gap-2'>
              {documents.map((document) => (
                <DocumentButton
                  key={document.label}
                  document={document}
                  mobile
                  onClick={() => setIsMobileMenuOpen(false)}
                />
              ))}
            </div>

            {/* Mobile theme status */}
            <div className='mt-3 flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-4 py-3 dark:border-white/10 dark:bg-white/[0.035]'>
              <div>
                <p className='text-xs font-bold text-zinc-700 dark:text-zinc-300'>
                  Appearance
                </p>

                <p className='mt-0.5 text-xs text-zinc-400'>
                  Current theme: {theme === 'dark' ? 'Dark' : 'Light'}
                </p>
              </div>

              <button
                type='button'
                onClick={toggleTheme}
                className={cn(
                  'flex items-center gap-2 rounded-lg',
                  'bg-zinc-950 px-3 py-2',
                  'text-xs font-bold text-white',
                  'transition-all hover:scale-105 active:scale-95',
                  'dark:bg-white dark:text-zinc-950'
                )}>
                {theme === 'dark' ? (
                  <>
                    <Sun className='h-3.5 w-3.5' />
                    Light
                  </>
                ) : (
                  <>
                    <Moon className='h-3.5 w-3.5' />
                    Dark
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>
    </PhotoProvider>
  )
}
