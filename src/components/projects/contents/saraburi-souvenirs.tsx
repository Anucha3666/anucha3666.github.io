import { cn } from '@/lib/utils'
import { Globe, Image as ImageIcon, Languages, Search } from 'lucide-react'
import type { ReactNode } from 'react'
import { SectionTitle } from '../section-title'

/**
 * Detailed content for the Saraburi Souvenirs (SS) project modal.
 *
 * Only facts visible on https://saraburi-souvenir.vercel.app/th are included
 * (language switch, Next.js, Vercel, Cloudinary images, SEO metadata, v1.0.2).
 * Sections marked TODO need real details from the developer before publishing.
 * Do not add metrics or features that cannot be verified.
 */

const InfoCard = ({
  icon,
  title,
  children
}: {
  icon: ReactNode
  title: string
  children: ReactNode
}) => (
  <div
    className={cn(
      'rounded-2xl border border-zinc-200/80 p-5',
      'transition-all duration-300 hover:-translate-y-1 hover:shadow-lg',
      'dark:border-white/10 dark:bg-white/[0.02]'
    )}>
    <div className='mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-400/10 dark:text-violet-300'>
      {icon}
    </div>
    <h5 className='font-bold text-zinc-950 dark:text-white'>{title}</h5>
    <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
      {children}
    </p>
  </div>
)

export const SaraburiSouvenirsContent = () => {
  return (
    <div className='space-y-12'>
      {/* Concept */}
      <section className='rounded-2xl border border-zinc-200/80 p-6 dark:border-white/10'>
        <SectionTitle>The concept</SectionTitle>
        <p className='leading-7 text-zinc-600 dark:text-zinc-400'>
          A storefront for Saraburi souvenirs, built around the local curry puff
          (kariphuppang) and positioned as a tourism-promotion product of the
          province. The site is designed to be read by Thai, English and Chinese
          speaking visitors.
        </p>
      </section>

      {/* What's on the site */}
      <section>
        <SectionTitle>What it includes</SectionTitle>
        <div className='grid gap-4 sm:grid-cols-2'>
          <InfoCard
            icon={<Languages className='h-5 w-5' />}
            title='Three languages'>
            Language switch for Thai, English and Chinese, with a dedicated
            locale route (for example /th).
          </InfoCard>
          <InfoCard
            icon={<Globe className='h-5 w-5' />}
            title='Tourism storytelling'>
            A Saraburi travel section that connects the product to the
            province&apos;s attractions.
          </InfoCard>
          <InfoCard
            icon={<ImageIcon className='h-5 w-5' />}
            title='Optimized images'>
            Product and hero imagery delivered through Cloudinary and the
            Next.js image pipeline.
          </InfoCard>
          <InfoCard
            icon={<Search className='h-5 w-5' />}
            title='Search-ready metadata'>
            Open Graph and Twitter card tags plus JSON-LD structured data for
            better sharing and search previews.
          </InfoCard>
        </div>
      </section>

      {/* TODO: confirm and add real shop features, e.g. product catalog,
          ordering flow, cart, payment, contact. Do not guess. */}

      {/* TODO: add "Challenges & learnings" from real experience. */}
    </div>
  )
}
