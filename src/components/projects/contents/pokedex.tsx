'use client'

import { cn } from '@/lib/utils'
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code,
  Database,
  Gauge,
  Layers,
  MessageSquareText,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
  type LucideIcon
} from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { SectionTitle } from '../section-title'

/**
 * Detailed content for the Pokédex project modal.
 *
 * Status, role, tech stack and highlights live in the project's `overview`.
 * Facts come from the project README. Do not add metrics (users, speed-ups)
 * unless they are verified.
 *
 * To do before publishing:
 * - Put screenshots in public/images/projects/pokedex/ (see `screens`).
 *
 * This is an unofficial fan project. Pokémon names are trademarks of their
 * owners; no artwork is drawn or copied here.
 */

const LIVE_URL = 'https://36pokedex.vercel.app'
const REPO_URL = 'https://github.com/Anucha3666/Pokedex'

const card = 'rounded-2xl border border-zinc-200/80 dark:border-white/10'
const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400'

/* ------------------------------------------------------------------ */
/* Type Lab data                                                       */
/* ------------------------------------------------------------------ */

type TypeName =
  | 'normal'
  | 'fire'
  | 'water'
  | 'electric'
  | 'grass'
  | 'ice'
  | 'fighting'
  | 'poison'
  | 'ground'
  | 'flying'
  | 'psychic'
  | 'bug'
  | 'rock'
  | 'ghost'
  | 'dragon'
  | 'dark'
  | 'steel'
  | 'fairy'

const TYPES: { name: TypeName; color: string }[] = [
  { name: 'normal', color: '#A8A77A' },
  { name: 'fire', color: '#EE8130' },
  { name: 'water', color: '#6390F0' },
  { name: 'electric', color: '#F7D02C' },
  { name: 'grass', color: '#7AC74C' },
  { name: 'ice', color: '#96D9D6' },
  { name: 'fighting', color: '#C22E28' },
  { name: 'poison', color: '#A33EA1' },
  { name: 'ground', color: '#E2BF65' },
  { name: 'flying', color: '#A98FF3' },
  { name: 'psychic', color: '#F95587' },
  { name: 'bug', color: '#A6B91A' },
  { name: 'rock', color: '#B6A136' },
  { name: 'ghost', color: '#735797' },
  { name: 'dragon', color: '#6F35FC' },
  { name: 'dark', color: '#705746' },
  { name: 'steel', color: '#B7B7CE' },
  { name: 'fairy', color: '#D685AD' }
]

const COLORS = Object.fromEntries(
  TYPES.map((t) => [t.name, t.color])
) as Record<TypeName, string>

const ALL_TYPES = TYPES.map((t) => t.name)

// Defensive chart: what each type takes from every attacking type.
const CHART: Record<
  TypeName,
  { weak: TypeName[]; resist: TypeName[]; immune: TypeName[] }
> = {
  normal: { weak: ['fighting'], resist: [], immune: ['ghost'] },
  fire: {
    weak: ['water', 'ground', 'rock'],
    resist: ['fire', 'grass', 'ice', 'bug', 'steel', 'fairy'],
    immune: []
  },
  water: {
    weak: ['electric', 'grass'],
    resist: ['fire', 'water', 'ice', 'steel'],
    immune: []
  },
  electric: {
    weak: ['ground'],
    resist: ['electric', 'flying', 'steel'],
    immune: []
  },
  grass: {
    weak: ['fire', 'ice', 'poison', 'flying', 'bug'],
    resist: ['water', 'electric', 'grass', 'ground'],
    immune: []
  },
  ice: {
    weak: ['fire', 'fighting', 'rock', 'steel'],
    resist: ['ice'],
    immune: []
  },
  fighting: {
    weak: ['flying', 'psychic', 'fairy'],
    resist: ['bug', 'rock', 'dark'],
    immune: []
  },
  poison: {
    weak: ['ground', 'psychic'],
    resist: ['grass', 'fighting', 'poison', 'bug', 'fairy'],
    immune: []
  },
  ground: {
    weak: ['water', 'grass', 'ice'],
    resist: ['poison', 'rock'],
    immune: ['electric']
  },
  flying: {
    weak: ['electric', 'ice', 'rock'],
    resist: ['grass', 'fighting', 'bug'],
    immune: ['ground']
  },
  psychic: {
    weak: ['bug', 'ghost', 'dark'],
    resist: ['fighting', 'psychic'],
    immune: []
  },
  bug: {
    weak: ['fire', 'flying', 'rock'],
    resist: ['grass', 'fighting', 'ground'],
    immune: []
  },
  rock: {
    weak: ['water', 'grass', 'fighting', 'ground', 'steel'],
    resist: ['normal', 'fire', 'poison', 'flying'],
    immune: []
  },
  ghost: {
    weak: ['ghost', 'dark'],
    resist: ['poison', 'bug'],
    immune: ['normal', 'fighting']
  },
  dragon: {
    weak: ['ice', 'dragon', 'fairy'],
    resist: ['fire', 'water', 'electric', 'grass'],
    immune: []
  },
  dark: {
    weak: ['fighting', 'bug', 'fairy'],
    resist: ['ghost', 'dark'],
    immune: ['psychic']
  },
  steel: {
    weak: ['fire', 'fighting', 'ground'],
    resist: [
      'normal',
      'grass',
      'ice',
      'flying',
      'psychic',
      'bug',
      'rock',
      'dragon',
      'steel',
      'fairy'
    ],
    immune: ['poison']
  },
  fairy: {
    weak: ['poison', 'steel'],
    resist: ['fighting', 'bug', 'dark'],
    immune: ['dragon']
  }
}

const GROUPS = [
  { value: 4, label: '4×', tone: 'bg-rose-600 text-white' },
  { value: 2, label: '2×', tone: 'bg-orange-500 text-white' },
  { value: 0.5, label: '½×', tone: 'bg-emerald-600 text-white' },
  { value: 0.25, label: '¼×', tone: 'bg-teal-700 text-white' },
  { value: 0, label: '0×', tone: 'bg-zinc-700 text-white' }
]

const multiplierFor = (attacker: TypeName, defenders: TypeName[]) =>
  defenders.reduce((total, defender) => {
    const entry = CHART[defender]
    if (entry.immune.includes(attacker)) return 0
    if (entry.weak.includes(attacker)) return total * 2
    if (entry.resist.includes(attacker)) return total * 0.5
    return total
  }, 1)

const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  const r = n >> 16
  const g = (n >> 8) & 255
  const b = n & 255
  return (r * 299 + g * 587 + b * 114) / 1000 > 150
}

const inkFor = (hex: string) => (isLight(hex) ? '#18181b' : '#ffffff')

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1)

/* ------------------------------------------------------------------ */
/* Other data                                                          */
/* ------------------------------------------------------------------ */

const specs = [
  ['Dataset', '1000+ Pokémon'],
  ['Chat blocks', '4 kinds'],
  ['Routes', '4'],
  ['Stream retries', '3, with backoff'],
  ['Request timeout', '45 s'],
  ['Stall guard', '30 s'],
  ['Query stale time', '24 h'],
  ['Lottie (~285 kB)', 'loaded on demand']
]

const featureTabs: {
  id: string
  label: string
  icon: LucideIcon
  items: string[]
}[] = [
  {
    id: 'browse',
    label: 'Browse',
    icon: Search,
    items: [
      'Infinite-scroll national Pokédex with a staged loading animation',
      'Search by name or number, including alternate forms, with a dedicated empty state',
      'Sort by dex number (ascending or descending) or by name (A–Z or Z–A)',
      'Every card, pill and gradient is driven by one type-theme system'
    ]
  },
  {
    id: 'details',
    label: 'Details',
    icon: Layers,
    items: [
      'Official artwork with a shiny toggle, a sprite-mode switch and a playable cry',
      'Abilities including the hidden one, a base-stat chart and level-up moves with real types and learn levels',
      'An evolution chain you can click through, stage by stage',
      'Pokédex text and genus from species data, plus previous / next by dex number'
    ]
  },
  {
    id: 'chat',
    label: 'AI Chat',
    icon: Sparkles,
    items: [
      'Free streaming endpoint with no sign-up, plus Stop and one-click Retry when a provider rate-limits',
      'Replies embed live blocks: Pokémon cards, stat bars, type charts and movesets',
      'Context-aware: opening the chat from a Pokémon page hands that Pokémon over',
      'Answers in the language you write in',
      "Optional bring-your-own key (OpenAI, Gemini, Groq or any compatible endpoint) for image understanding, stored only in this browser's localStorage"
    ]
  }
]

const pipeline: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: MessageSquareText,
    title: 'Composer',
    description: 'You ask about matchups, moves or teams.'
  },
  {
    icon: Zap,
    title: 'streamChat()',
    description:
      'Server-sent events, token by token. Three retries with backoff, a 45 s timeout and a 30 s stall guard.'
  },
  {
    icon: Braces,
    title: 'parseChatContent()',
    description:
      'Splits the stream into text, code and blocks while tokens are still arriving.'
  },
  {
    icon: Database,
    title: 'React blocks',
    description:
      'Each block fetches fresh data from PokéAPI by ID and draws it.'
  }
]

const modelSupplies = [
  'Which Pokémon or move to show, as an ID',
  'Which kind of block fits the question',
  'The explanation, in your language'
]

const appSupplies = [
  'Every stat, type and multiplier',
  'Artwork, links and navigation',
  'Moves, power and learn levels',
  'Loading, empty and error states'
]

const blocks = [
  ['<pokemon-card>', 'Artwork cards that link to the detail page'],
  ['<base-stats>', "Stat bars in the app's own visual language"],
  [
    '<type-chart>',
    'Dual-type matchup table with 4×, 2×, ½, ¼ and 0 multipliers'
  ],
  ['<moves>', 'Level-up moveset with types and power']
]

const decisions: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Palette,
    title: 'One theme function',
    text: 'typeTheme() is the single source of every type\u2019s solid and gradient colours. Cards, pills, chat blocks and detail accents all read from it, so no screen needs hand-tuned colours.'
  },
  {
    icon: Braces,
    title: 'Streaming blocks',
    text: 'The system prompt teaches the model a handful of block tags. The parser emits them segment by segment, so blocks assemble live while the answer is still streaming.'
  },
  {
    icon: Database,
    title: 'Never render stale data',
    text: 'One Axios service class owns all PokéAPI access, with stable query keys, a 24 h stale time and single retries. Species and evolution data are committed only after the whole chain resolves, so one Pokémon can never show another\u2019s payload.'
  },
  {
    icon: Layers,
    title: 'Two styling systems, one page',
    text: 'rsuite rules are unlayered and outrank Tailwind v4 utilities. Intentional overrides use the ! prefix or inline styles instead of !important battles.'
  }
]

const quality: { icon: LucideIcon; title: string; items: string[] }[] = [
  {
    icon: Gauge,
    title: 'Performance',
    items: [
      'Route-level code splitting',
      'Stable vendor chunks',
      'Details fetched on demand',
      'Lazy Lottie animations',
      'Reserved image sizes, no layout shift'
    ]
  },
  {
    icon: Accessibility,
    title: 'Accessibility',
    items: [
      'Skip-to-content link',
      'Keyboard-operable controls',
      'Visible focus rings',
      'Labelled inputs',
      'aria-busy, aria-pressed, aria-label'
    ]
  },
  {
    icon: ShieldCheck,
    title: 'Honest states',
    items: [
      'Loading',
      'Empty',
      '404',
      'Retryable errors',
      'On every data surface, including the AI'
    ]
  }
]

const screens: {
  file: string
  alt: string
  caption: string
  wide?: boolean
}[] = [
  {
    file: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797048057/chat_lqhuib.webp',
    alt: 'AI chat answering with a type-matchup chart and Pokémon cards',
    caption: 'AI chat with live blocks',
    wide: true
  },
  {
    file: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797047527/home_ha5bmx.webp',
    alt: 'Home page with search, sort and the infinite Pokédex list',
    caption: 'Search, sort and infinite dex'
  },
  {
    file: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797048057/details_foilg2.webp',
    alt: 'Pokémon detail page with stats, moves and evolution chain',
    caption: 'Detail page'
  }
]

const links: {
  href: string
  route: string
  title: string
  icon: LucideIcon
}[] = [
  { href: `${LIVE_URL}/`, route: '/', title: 'Browse the dex', icon: Search },
  {
    href: `${LIVE_URL}/6`,
    route: '/6',
    title: 'Open an entry',
    icon: Layers
  },
  {
    href: `${LIVE_URL}/chat`,
    route: '/chat',
    title: 'Ask the AI',
    icon: Sparkles
  },
  { href: REPO_URL, route: 'GitHub', title: 'Read the source', icon: Code }
]

/* ------------------------------------------------------------------ */
/* Type Lab                                                            */
/* ------------------------------------------------------------------ */

const TypeLab = () => {
  const [picked, setPicked] = useState<TypeName[]>(['fire', 'flying'])

  const toggle = (name: TypeName) => {
    setPicked((current) => {
      if (current.includes(name)) {
        return current.length > 1 ? current.filter((t) => t !== name) : current
      }
      return current.length < 2 ? [...current, name] : [current[1], name]
    })
  }

  const first = COLORS[picked[0]]
  const second = picked[1]
    ? COLORS[picked[1]]
    : `color-mix(in srgb, ${first} 55%, black)`
  const title = picked.map(capitalize).join(' / ')

  const rows = GROUPS.map((group) => ({
    ...group,
    types: ALL_TYPES.filter((t) => multiplierFor(t, picked) === group.value)
  })).filter((group) => group.types.length > 0)

  return (
    <div className={cn(card, 'overflow-hidden')}>
      <div
        className='relative px-5 py-6 sm:px-6'
        style={{ background: `linear-gradient(135deg, ${first}, ${second})` }}>
        <div className='absolute inset-0 bg-black/20' />
        <div className='relative [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]'>
          <p className='text-[11px] font-semibold uppercase tracking-widest text-white/85'>
            Type Lab · pick up to two types
          </p>
          <p className='mt-1 text-3xl font-extrabold text-white sm:text-4xl'>
            {title}
          </p>
        </div>
      </div>

      <div
        role='group'
        aria-label='Pick up to two Pokémon types'
        className='flex flex-wrap gap-2 p-5 sm:px-6'>
        {TYPES.map(({ name, color }) => {
          const selected = picked.includes(name)
          return (
            <button
              key={name}
              type='button'
              aria-pressed={selected}
              onClick={() => toggle(name)}
              style={
                selected
                  ? {
                      backgroundColor: color,
                      color: inkFor(color),
                      borderColor: 'transparent'
                    }
                  : undefined
              }
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors',
                selected
                  ? 'shadow-md'
                  : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5',
                focusRing
              )}>
              {!selected && (
                <span
                  className='h-2.5 w-2.5 rounded-full'
                  style={{ backgroundColor: color }}
                />
              )}
              {capitalize(name)}
            </button>
          )
        })}
      </div>

      <div className='space-y-3 border-t border-zinc-200/80 bg-zinc-50/60 p-4 dark:border-white/10 dark:bg-white/[0.02] sm:p-5'>
        <div className='ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-rose-600 px-4 py-2 text-sm text-white'>
          How does {title} hold up defensively?
        </div>

        <div
          aria-live='polite'
          className='rounded-2xl rounded-bl-md border border-zinc-200/80 bg-white p-4 dark:border-white/10 dark:bg-zinc-900'>
          <p className='mb-3 text-sm text-zinc-600 dark:text-zinc-400'>
            Here is the matchup for <strong>{title}</strong>. Anything not
            listed takes normal damage.
          </p>
          <p className='mb-2 font-mono text-[11px] text-zinc-500'>
            {'<type-chart>'}
          </p>
          <div className='space-y-2'>
            {rows.map(({ value, label, tone, types }) => (
              <div key={value} className='flex items-start gap-3'>
                <span
                  className={cn(
                    'mt-0.5 w-10 shrink-0 rounded-md py-0.5 text-center text-xs font-bold',
                    tone
                  )}>
                  {label}
                </span>
                <div className='flex flex-wrap gap-1.5'>
                  {types.map((t) => (
                    <span
                      key={t}
                      className='rounded-md px-2 py-0.5 text-xs font-semibold'
                      style={{
                        backgroundColor: COLORS[t],
                        color: inkFor(COLORS[t])
                      }}>
                      {capitalize(t)}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className='text-xs leading-5 text-zinc-500'>
          A small re-creation of the chat&apos;s type-chart block, using a
          hard-coded chart. In the real app the multipliers are computed from
          PokéAPI data.
        </p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Feature tabs                                                        */
/* ------------------------------------------------------------------ */

const FeatureTabs = () => {
  const [active, setActive] = useState(0)
  const current = featureTabs[active]

  return (
    <div>
      <div
        role='group'
        aria-label='Feature areas'
        className='mb-4 inline-flex rounded-full border border-zinc-200/80 p-1 dark:border-white/10'>
        {featureTabs.map(({ id, label, icon: Icon }, index) => (
          <button
            key={id}
            type='button'
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
              index === active
                ? 'bg-rose-600 text-white'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white',
              focusRing
            )}>
            <Icon className='h-4 w-4' />
            {label}
          </button>
        ))}
      </div>

      <ul className={cn(card, 'space-y-3 p-5 dark:bg-white/[0.02]')}>
        {current.items.map((item) => (
          <li key={item} className='flex gap-3'>
            <span className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600 dark:bg-rose-400/10 dark:text-rose-300'>
              <Check className='h-3 w-3' />
            </span>
            <span className='text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

export const PokedexContent = () => {
  return (
    <div className='space-y-12'>
      <TypeLab />

      {/* Overview */}
      <section className={cn(card, 'p-6')}>
        <SectionTitle>What it is</SectionTitle>
        <p className='leading-7 text-zinc-600 dark:text-zinc-400'>
          A full-featured Pokédex client built on the free PokéAPI. Search and
          sort the national dex, open any entry for stats, moves, evolutions and
          cries, then talk to an AI assistant that renders real, verified
          components inside the conversation instead of just text.
        </p>
        <dl className='mt-5 grid gap-x-8 sm:grid-cols-2'>
          {specs.map(([label, value]) => (
            <div
              key={label}
              className='flex items-baseline justify-between gap-4 border-b border-dashed border-zinc-200 py-2 dark:border-white/10'>
              <dt className='text-sm text-zinc-500 dark:text-zinc-400'>
                {label}
              </dt>
              <dd className='text-sm font-semibold text-zinc-950 dark:text-white'>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Features */}
      <section>
        <SectionTitle>Features</SectionTitle>
        <FeatureTabs />
      </section>

      {/* AI architecture */}
      <section>
        <SectionTitle>How the AI answers</SectionTitle>
        <ol className='grid gap-6 lg:grid-cols-4'>
          {pipeline.map(({ icon: Icon, title, description }, index) => (
            <li
              key={title}
              className={cn(card, 'relative p-5 dark:bg-white/[0.02]')}>
              <div className='mb-3 flex items-center justify-between'>
                <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-400/10 dark:text-rose-300'>
                  <Icon className='h-4 w-4' />
                </div>
                <span className='text-xs font-bold text-zinc-400'>
                  0{index + 1}
                </span>
              </div>
              <h5 className='font-mono text-sm font-bold text-zinc-950 dark:text-white'>
                {title}
              </h5>
              <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                {description}
              </p>
              {index < pipeline.length - 1 && (
                <ArrowRight
                  aria-hidden='true'
                  className='absolute -right-[18px] top-1/2 hidden h-4 w-4 -translate-y-1/2 text-rose-400 lg:block'
                />
              )}
            </li>
          ))}
        </ol>

        <div className='mt-6 grid gap-4 md:grid-cols-2'>
          <div className={cn(card, 'p-5')}>
            <p className='text-xs font-semibold uppercase tracking-widest text-zinc-500'>
              The model supplies
            </p>
            <ul className='mt-3 space-y-2'>
              {modelSupplies.map((item) => (
                <li
                  key={item}
                  className='text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className='rounded-2xl border border-rose-200 bg-rose-50/60 p-5 dark:border-rose-400/30 dark:bg-rose-400/[0.06]'>
            <p className='text-xs font-semibold uppercase tracking-widest text-rose-600 dark:text-rose-300'>
              The app supplies
            </p>
            <ul className='mt-3 space-y-2'>
              {appSupplies.map((item) => (
                <li
                  key={item}
                  className='text-sm leading-6 text-zinc-700 dark:text-zinc-300'>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className='mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
          Because the model only ever points at things, a hallucinated stat
          cannot reach the screen.
        </p>

        <div className='mt-6 grid gap-3 sm:grid-cols-2'>
          {blocks.map(([tag, text]) => (
            <div
              key={tag}
              className='rounded-xl border border-zinc-200/80 px-4 py-3 dark:border-white/10'>
              <p className='font-mono text-sm font-bold text-rose-600 dark:text-rose-300'>
                {tag}
              </p>
              <p className='mt-0.5 text-sm text-zinc-600 dark:text-zinc-400'>
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Under the hood */}
      <section>
        <SectionTitle>Under the hood</SectionTitle>
        <div className='grid gap-4 md:grid-cols-2'>
          {decisions.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className={cn(
                card,
                'p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-white/[0.02]'
              )}>
              <div className='mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-400/10 dark:text-rose-300'>
                <Icon className='h-5 w-5' />
              </div>
              <h5 className='font-bold text-zinc-950 dark:text-white'>
                {title}
              </h5>
              <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Craft */}
      <section>
        <SectionTitle>Craft</SectionTitle>
        <div className='grid gap-4 md:grid-cols-3'>
          {quality.map(({ icon: Icon, title, items }) => (
            <div key={title} className={cn(card, 'p-5')}>
              <div className='mb-3 flex items-center gap-2'>
                <Icon className='h-4 w-4 text-rose-600 dark:text-rose-300' />
                <h5 className='font-bold text-zinc-950 dark:text-white'>
                  {title}
                </h5>
              </div>
              <ul className='space-y-1.5'>
                {items.map((item) => (
                  <li
                    key={item}
                    className='text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Screens */}
      <section>
        <SectionTitle>Screens</SectionTitle>
        <div className='grid gap-4 sm:grid-cols-2'>
          {screens.map(({ file, alt, caption, wide }) => (
            <figure
              key={file}
              className={cn(card, 'overflow-hidden', wide && 'sm:col-span-2')}>
              <Image
                src={file}
                alt={alt}
                width={1440}
                height={900}
                sizes={
                  wide
                    ? '(min-width: 1024px) 900px, 100vw'
                    : '(min-width: 1024px) 440px, 100vw'
                }
                className='h-auto w-full'
              />
              <figcaption className='px-4 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300'>
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Jump in */}
      <section>
        <SectionTitle>Jump in</SectionTitle>
        <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {links.map(({ href, route, title, icon: Icon }) => (
            <a
              key={route}
              href={href}
              target='_blank'
              rel='noopener noreferrer'
              className={cn(
                card,
                'group flex flex-col justify-between gap-6 p-5 transition-colors hover:border-rose-300 hover:bg-rose-50/60 dark:hover:border-rose-400/40 dark:hover:bg-rose-400/[0.06]',
                focusRing
              )}>
              <div className='flex items-center justify-between'>
                <Icon className='h-5 w-5 text-rose-600 dark:text-rose-300' />
                <ArrowUpRight className='h-4 w-4 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
              </div>
              <div>
                <p className='font-mono text-xs text-zinc-500'>{route}</p>
                <p className='font-bold text-zinc-950 dark:text-white'>
                  {title}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <p className='text-center text-xs leading-5 text-zinc-500'>
        Unofficial fan project. Pokémon and Pokémon character names are
        trademarks of Nintendo, Creatures Inc. and GAME FREAK inc. Data from
        PokéAPI. Chat powered by the free LLM7 endpoint.
      </p>
    </div>
  )
}
