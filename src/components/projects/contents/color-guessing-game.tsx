import { cn } from '@/lib/utils'
import { SectionTitle } from '../section-title'

/**
 * Detailed content for the Color Guessing Game (CGG) project modal.
 *
 * Only facts visible on https://cgg-color-guessing-game.vercel.app/ are used:
 * nine rounds, ten seconds each, one odd-shade tile, streaks, per-round
 * tracking, desktop and mobile support.
 * Scoring, difficulty, themes and sound are NOT confirmed yet; see the TODOs.
 */

const howToPlay = [
  {
    title: 'Start a game',
    description: 'A game is made of nine rounds.'
  },
  {
    title: 'Find the odd tile',
    description:
      'In each round, one tile has a slightly different shade from the rest.'
  },
  {
    title: 'Beat the clock',
    description: 'Each round lasts ten seconds.'
  },
  {
    title: 'Build a streak',
    description: 'Correct answers in a row build a streak across rounds.'
  }
]

export const ColorGuessingGameContent = () => {
  return (
    <div className='space-y-12'>
      {/* Concept */}
      <section className='rounded-2xl border border-zinc-200/80 p-6 dark:border-white/10'>
        <SectionTitle>The concept</SectionTitle>
        <p className='leading-7 text-zinc-600 dark:text-zinc-400'>
          A free browser game that tests observation. Players look at a grid of
          tiles and pick the one whose shade differs from the others, before the
          round timer runs out.
        </p>
      </section>

      {/* How it plays */}
      <section>
        <SectionTitle>How it plays</SectionTitle>
        <ol className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {howToPlay.map((step, index) => (
            <li
              key={step.title}
              className={cn(
                'rounded-2xl border border-zinc-200/80 p-5',
                'transition-all duration-300 hover:-translate-y-1 hover:shadow-lg',
                'dark:border-white/10 dark:bg-white/[0.02]'
              )}>
              <span className='mb-3 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-950 text-xs font-bold text-white dark:bg-white dark:text-zinc-950'>
                {index + 1}
              </span>
              <h5 className='font-bold text-zinc-950 dark:text-white'>
                {step.title}
              </h5>
              <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* TODO: confirm and add real mechanics (scoring, difficulty scaling,
          how the color difference changes per round, saved best score). */}

      {/* TODO: add "Challenges & learnings" from real experience, e.g.
          generating similar shades, round timer, state handling. */}
    </div>
  )
}
