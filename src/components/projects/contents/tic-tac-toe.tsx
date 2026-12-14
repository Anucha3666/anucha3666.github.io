'use client'

/**
 * TTT | Tic Tac Toe  (project modal content)
 *
 * Facts come only from the project README. Anything the README does not state
 * (year, client, your role, live URL, repo URL, how Easy / Normal AI pick moves)
 * is left out or marked TODO.
 *
 * Images required (put in public/images/projects/ttt/):
 * - cover.jpg    project cover (used in ttt-project.tsx; reuse lobby.jpg if you like)
 * - lobby.jpg    Lobby page (README: docs/screenshots/lobby.jpg)
 * - game.jpg     Board at the end of a round (README: docs/screenshots/game.jpg)
 * - profile.jpg  Stats and progress page (README: docs/screenshots/profile.jpg)
 *
 * The hero board is a small re-implementation written for this page. It is not
 * the game's own code, and it only models the Hard level (Minimax).
 */

import { cn } from '@/lib/utils'
import {
  ArrowRight,
  Bot,
  Code,
  ExternalLink,
  RotateCcw,
  Users,
  Wifi
} from 'lucide-react'
import Image from 'next/image'
import { useState, type ReactNode } from 'react'
import { SectionTitle } from '../section-title'

// TODO: add the live demo and repo URLs (README gives neither). Empty = link hidden.
const DEMO_URL =
  'https://res.cloudinary.com/dqj0esw62/image/upload/v1797098146/Tic_Tac_Toe_rwlkfi.webp'

// TODO: add the year / who it was built for / your role (README does not say).

const TTT_CSS = `
@media (prefers-reduced-motion: no-preference) {
  .ttt-pop { animation: ttt-pop 0.22s ease-out; }
  @keyframes ttt-pop {
    0% { transform: scale(0.4); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
  }
}
`

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950'

// ---------------------------------------------------------------------------
// Hero: a playable board against a Minimax opponent
// ---------------------------------------------------------------------------

type Mark = 'X' | 'O'
type Cell = Mark | null
type Board = readonly Cell[]
type Line = readonly [number, number, number]

const LINES: readonly Line[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

const EMPTY_BOARD: Board = [
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null
]

const winnerOf = (board: Board): { mark: Mark; line: Line } | null => {
  for (const line of LINES) {
    const [a, b, c] = line
    const mark = board[a]
    if (mark !== null && mark === board[b] && mark === board[c]) {
      return { mark, line }
    }
  }
  return null
}

const place = (board: Board, index: number, mark: Mark): Board =>
  board.map((cell, i) => (i === index ? mark : cell))

const minimax = (board: Board, turn: Mark, ai: Mark, depth: number): number => {
  const win = winnerOf(board)
  if (win) return win.mark === ai ? 10 - depth : depth - 10
  if (board.every((cell) => cell !== null)) return 0

  const next: Mark = turn === 'X' ? 'O' : 'X'
  let best = turn === ai ? -Infinity : Infinity
  board.forEach((cell, i) => {
    if (cell !== null) return
    const score = minimax(place(board, i, turn), next, ai, depth + 1)
    best = turn === ai ? Math.max(best, score) : Math.min(best, score)
  })
  return best
}

const bestMove = (board: Board, ai: Mark): number => {
  const human: Mark = ai === 'X' ? 'O' : 'X'
  let move = -1
  let top = -Infinity
  board.forEach((cell, i) => {
    if (cell !== null) return
    const score = minimax(place(board, i, ai), human, ai, 1)
    if (score > top) {
      top = score
      move = i
    }
  })
  return move
}

type Tally = { wins: number; draws: number; losses: number }

const MarkGlyph = ({ mark }: { mark: Mark }) => (
  <svg
    viewBox='0 0 40 40'
    className='ttt-pop h-10 w-10'
    aria-hidden='true'
    focusable='false'>
    {mark === 'X' ? (
      <path
        d='M8 8 L32 32 M32 8 L8 32'
        stroke='#059669'
        strokeWidth='5'
        strokeLinecap='round'
        fill='none'
      />
    ) : (
      <circle
        cx='20'
        cy='20'
        r='12'
        stroke='#0284c7'
        strokeWidth='5'
        fill='none'
      />
    )}
  </svg>
)

const PlayableBoard = () => {
  const [aiFirst, setAiFirst] = useState(false)
  const [board, setBoard] = useState<Board>(EMPTY_BOARD)
  const [tally, setTally] = useState<Tally>({ wins: 0, draws: 0, losses: 0 })

  const ai: Mark = aiFirst ? 'X' : 'O'
  const human: Mark = aiFirst ? 'O' : 'X'

  const result = winnerOf(board)
  const full = board.every((cell) => cell !== null)
  const over = result !== null || full

  const startGame = (first: boolean) => {
    setAiFirst(first)
    setBoard(
      first ? place(EMPTY_BOARD, bestMove(EMPTY_BOARD, 'X'), 'X') : EMPTY_BOARD
    )
  }

  const record = (b: Board): boolean => {
    const win = winnerOf(b)
    const isFull = b.every((cell) => cell !== null)
    if (!win && !isFull) return false
    setTally((prev) => {
      if (!win) return { ...prev, draws: prev.draws + 1 }
      return win.mark === human
        ? { ...prev, wins: prev.wins + 1 }
        : { ...prev, losses: prev.losses + 1 }
    })
    return true
  }

  const play = (index: number) => {
    if (over || board[index] !== null) return
    let next = place(board, index, human)
    if (!record(next)) {
      next = place(next, bestMove(next, ai), ai)
      record(next)
    }
    setBoard(next)
  }

  let status = `Your turn. You are ${human}.`
  if (result) {
    status = result.mark === human ? 'You won.' : 'The computer won.'
  } else if (full) {
    status = 'It is a draw.'
  }

  const toggleBase =
    'flex-1 rounded-full border px-3 py-2 text-sm font-medium transition-colors motion-reduce:transition-none'
  const toggleOn = 'border-emerald-600 bg-emerald-600 text-white'
  const toggleOff =
    'border-transparent text-neutral-700 hover:bg-emerald-100 dark:text-neutral-300 dark:hover:bg-emerald-950'

  return (
    <div className='rounded-3xl border border-emerald-200 bg-[linear-gradient(155deg,#ecfdf5_0%,#d1fae5_55%,#e0f2fe_100%)] p-4 dark:border-emerald-900/60 dark:bg-[linear-gradient(155deg,#04201a_0%,#06271f_55%,#0c0a09_100%)] sm:p-6'>
      <div className='grid gap-6 md:grid-cols-2 md:items-center'>
        <div className='min-w-0 space-y-4'>
          <p className='text-xs font-semibold tracking-widest text-emerald-700 dark:text-emerald-300'>
            TRY THE HARD LEVEL
          </p>
          <h3 className='text-2xl font-bold text-neutral-900 dark:text-neutral-50'>
            Play against a Minimax opponent
          </h3>
          <p className='text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
            The real game&apos;s Hard AI plays with Minimax, the best possible
            play. This board does the same, so the best you can get is a draw.
          </p>

          <div
            role='group'
            aria-label='Who moves first'
            className='flex w-full gap-1 rounded-full border border-emerald-200 bg-white/60 p-1 dark:border-emerald-900/60 dark:bg-black/30'>
            <button
              type='button'
              aria-pressed={!aiFirst}
              onClick={() => startGame(false)}
              className={cn(toggleBase, FOCUS, aiFirst ? toggleOff : toggleOn)}>
              You go first (X)
            </button>
            <button
              type='button'
              aria-pressed={aiFirst}
              onClick={() => startGame(true)}
              className={cn(toggleBase, FOCUS, aiFirst ? toggleOn : toggleOff)}>
              Computer first
            </button>
          </div>

          <p className='text-xs leading-relaxed text-neutral-600 dark:text-neutral-400'>
            A small demo written for this page, not the game&apos;s own code. It
            models only the Hard level. Nothing is saved and no XP is given.
          </p>
        </div>

        <div className='min-w-0'>
          <div className='mx-auto grid w-full max-w-[16rem] grid-cols-3 gap-2'>
            {board.map((cell, i) => {
              const inLine = result?.line.includes(i) ?? false
              const row = Math.floor(i / 3) + 1
              const col = (i % 3) + 1
              return (
                <button
                  key={i}
                  type='button'
                  aria-label={`Row ${row}, column ${col}, ${cell ?? 'empty'}`}
                  disabled={over || cell !== null}
                  onClick={() => play(i)}
                  className={cn(
                    'flex aspect-square items-center justify-center rounded-xl border bg-white transition-colors enabled:hover:bg-emerald-50 disabled:cursor-not-allowed motion-reduce:transition-none dark:bg-neutral-950 dark:enabled:hover:bg-emerald-950/40',
                    inLine
                      ? 'border-emerald-500 bg-emerald-100 dark:border-emerald-500 dark:bg-emerald-900/50'
                      : 'border-emerald-200 dark:border-emerald-900/60',
                    FOCUS
                  )}>
                  {cell !== null && <MarkGlyph mark={cell} />}
                </button>
              )
            })}
          </div>

          <div className='mx-auto mt-4 max-w-[16rem] space-y-2'>
            <p
              role='status'
              aria-live='polite'
              className='text-center text-sm font-semibold text-neutral-900 dark:text-neutral-50'>
              {status}
            </p>
            <p className='text-center text-xs text-neutral-600 dark:text-neutral-400'>
              This session: {tally.wins} won · {tally.draws} draw
              {tally.draws === 1 ? '' : 's'} · {tally.losses} lost
            </p>
            <button
              type='button'
              onClick={() => startGame(aiFirst)}
              className={cn(
                'mx-auto flex items-center gap-2 rounded-full border border-emerald-600 px-4 py-2 text-sm font-medium text-emerald-800 hover:bg-emerald-100 dark:text-emerald-200 dark:hover:bg-emerald-950',
                FOCUS
              )}>
              <RotateCcw aria-hidden='true' className='h-4 w-4' />
              New game
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Data (every figure traces to the README)
// ---------------------------------------------------------------------------

// README: "3 play modes", "3 AI levels", 7 ranks listed, 4-character room code
const STATS = [
  { value: '3', label: 'Play modes' },
  { value: '3', label: 'AI levels: Easy, Normal, Hard' },
  { value: '7', label: 'Player ranks' },
  { value: '4', label: 'Characters in a room code' }
] as const

const MODES: ReadonlyArray<{
  icon: ReactNode
  title: string
  text: string
}> = [
  {
    icon: <Bot className='h-5 w-5' aria-hidden='true' />,
    title: 'vs Computer',
    text: 'Pick Easy, Normal or Hard and play as X. Hard uses Minimax, so it plays as well as it possibly can.'
  },
  {
    icon: <Users className='h-5 w-5' aria-hidden='true' />,
    title: 'Pass & play',
    text: 'Two players take turns on one screen.'
  },
  {
    icon: <Wifi className='h-5 w-5' aria-hidden='true' />,
    title: 'Online room',
    text: 'Create a private or open room and share its 4-character code. Includes in-room chat, multi-round scoring and rematch. Friends can send room invites.'
  }
]

// README: XP table (win / draw / loss)
const XP_ROWS = [
  { mode: 'vs Computer', win: '30', draw: '12', loss: '4' },
  { mode: 'Pass & play', win: '5', draw: '3', loss: '3' },
  { mode: 'Online room', win: '40', draw: '15', loss: '6' }
] as const

// README: Rookie (1) ... Legend of the Grid (25)
const RANKS = [
  { name: 'Rookie', level: 1 },
  { name: 'Contender', level: 3 },
  { name: 'Strategist', level: 5 },
  { name: 'Trickster', level: 8 },
  { name: 'Line Breaker', level: 12 },
  { name: 'Grid Master', level: 18 },
  { name: 'Legend of the Grid', level: 25 }
] as const

// README formula: XP to go from level L to L+1 is 100 + (L - 1) * 75
const xpToNext = (level: number): number => 100 + (level - 1) * 75
const LEVEL_EXAMPLES = [1, 2, 3, 4] as const

const FLOW = [
  {
    title: 'Browser',
    note: 'REST calls, plus an SSE stream for live room updates'
  },
  {
    title: 'Next.js API routes',
    note: 'Rooms, auth, friends, invites, leaderboard, profile'
  },
  {
    title: 'Room store + MongoDB',
    note: 'Room state lives in a Map on globalThis and is written through to MongoDB on every change'
  }
] as const

const DECISIONS = [
  {
    problem:
      'Online rooms must feel instant, but should survive a server restart.',
    solution:
      'Room state is kept in a Map on globalThis for speed and written to MongoDB on every change, so rooms can be restored after a restart.'
  },
  {
    problem: 'A live stream can drop mid-game.',
    solution:
      'The client opens Server-Sent Events at /api/rooms/[code]/stream. If the stream breaks, it falls back to polling every 2 seconds automatically.'
  },
  {
    problem:
      'A client must not be able to fake online results or see other players’ sessions.',
    solution:
      "Online XP is computed on the server from the real round result. Other players' session data is stripped from responses, leaving only isYou and isHost flags."
  },
  {
    problem: 'People should be able to play before signing up.',
    solution:
      'New players get a local profile in localStorage. Their progress can be moved into an account later, once.'
  }
] as const

const SECURITY = [
  'Passwords are hashed with bcrypt and never sent back to the client',
  'Sessions are a 30-day JWT in an httpOnly, sameSite=lax cookie, secure in production',
  'Online scores and XP are decided by the server only'
] as const

const STACK = [
  { part: 'Framework', tech: 'Next.js 14 (App Router), React 18, TypeScript' },
  {
    part: 'Styling',
    tech: 'Tailwind CSS, SCSS, Outfit and Space Grotesk fonts'
  },
  { part: 'Animation', tech: 'Framer Motion' },
  { part: 'Database', tech: 'MongoDB (database name ttt)' },
  { part: 'Auth', tech: 'JWT in an httpOnly cookie, bcrypt' },
  { part: 'Realtime', tech: 'Server-Sent Events with polling fallback' },
  { part: 'Forms', tech: 'react-hook-form, zod, react-toastify' }
] as const

const SCREENSHOTS = [
  {
    file: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797098146/Tic_Tac_Toe_rwlkfi.webp',
    caption: 'Lobby',
    alt: 'The TTT lobby page where a player picks a mode and creates or joins a room'
  },
  {
    file: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797098819/game_pwj6jv.webp',
    caption: 'Board, end of a round',
    alt: 'The game board at the end of a round'
  },
  {
    file: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797098819/profile_oexn8x.webp',
    caption: 'Stats and progress',
    alt: 'The profile page showing stats and progress'
  }
] as const

const LINKS = [
  { label: 'Play the live game', href: DEMO_URL, kind: 'demo' }
].filter((link) => link.href !== '')

const Section = ({
  title,
  children
}: {
  title: string
  children: ReactNode
}) => (
  <section className='space-y-4'>
    <SectionTitle>{title}</SectionTitle>
    {children}
  </section>
)

export const TicTacToeContent = () => {
  return (
    <div className='space-y-12 text-neutral-800 dark:text-neutral-100'>
      <style>{TTT_CSS}</style>

      <PlayableBoard />

      <Section title='Overview'>
        <p className='leading-7 text-neutral-700 dark:text-neutral-300'>
          A browser Tic Tac Toe game. Play the computer, share one screen, or
          open an online room with a friend, with XP, levels, a leaderboard and
          a friends list on top.
        </p>
        <ul className='grid grid-cols-2 gap-x-4 gap-y-6 pt-2 sm:grid-cols-4'>
          {STATS.map((stat) => (
            <li
              key={stat.label}
              className='border-l-2 border-emerald-300 pl-3 dark:border-emerald-800'>
              <p className='text-4xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400'>
                {stat.value}
              </p>
              <p className='mt-1 text-xs leading-snug text-neutral-600 dark:text-neutral-400'>
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title='Three ways to play'>
        <ul className='divide-y divide-emerald-100 border-y border-emerald-200 dark:divide-emerald-900/50 dark:border-emerald-900/60'>
          {MODES.map((mode) => (
            <li key={mode.title} className='flex gap-4 py-4'>
              <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'>
                {mode.icon}
              </span>
              <div className='min-w-0'>
                <p className='font-semibold text-neutral-900 dark:text-neutral-50'>
                  {mode.title}
                </p>
                <p className='mt-0.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                  {mode.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
          Also in the game: friends added by username, online status, a
          leaderboard sorted by XP, a responsive layout, focus rings on buttons
          and results announced with aria-live. Idle rooms are cleared
          automatically within 2 hours. Without a MongoDB connection, vs
          Computer and Pass &amp; play still work, but online rooms, accounts
          and the leaderboard do not.
        </p>
      </Section>

      <Section title='XP and levels'>
        <div className='overflow-x-auto rounded-xl border border-emerald-200 dark:border-emerald-900/60'>
          <table className='w-full min-w-[18rem] text-left text-sm'>
            <caption className='sr-only'>
              XP earned per result in each mode
            </caption>
            <thead className='bg-emerald-50 text-xs text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'>
              <tr>
                <th scope='col' className='px-4 py-2 font-semibold'>
                  Mode
                </th>
                <th scope='col' className='px-4 py-2 font-semibold'>
                  Win
                </th>
                <th scope='col' className='px-4 py-2 font-semibold'>
                  Draw
                </th>
                <th scope='col' className='px-4 py-2 font-semibold'>
                  Loss
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-emerald-100 dark:divide-emerald-900/50'>
              {XP_ROWS.map((row) => (
                <tr key={row.mode}>
                  <th scope='row' className='px-4 py-2 font-medium'>
                    {row.mode}
                  </th>
                  <td className='px-4 py-2 tabular-nums'>{row.win}</td>
                  <td className='px-4 py-2 tabular-nums'>{row.draw}</td>
                  <td className='px-4 py-2 tabular-nums'>{row.loss}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
          A vs Computer win adjusts by level: Easy −10, Normal +5, Hard +20.
          Consecutive wins earn a streak bonus of +5 XP, up to a maximum of +25.
        </p>

        <p className='pt-2 text-sm font-semibold text-neutral-900 dark:text-neutral-50'>
          XP needed to level up: 100 + (L − 1) × 75
        </p>
        <ul className='flex flex-wrap gap-2'>
          {LEVEL_EXAMPLES.map((level) => (
            <li
              key={level}
              className='rounded-full border border-emerald-200 px-3 py-1 text-sm tabular-nums dark:border-emerald-900/60'>
              Level {level}{' '}
              <ArrowRight
                aria-hidden='true'
                className='mx-0.5 inline h-3.5 w-3.5 text-emerald-500'
              />{' '}
              {level + 1}:{' '}
              <span className='font-semibold'>{xpToNext(level)} XP</span>
            </li>
          ))}
        </ul>

        <p className='pt-2 text-sm font-semibold text-neutral-900 dark:text-neutral-50'>
          Ranks, by the level where each starts
        </p>
        <ol className='flex flex-wrap items-center gap-x-2 gap-y-2 text-sm'>
          {RANKS.map((rank, index) => (
            <li key={rank.name} className='flex items-center gap-2'>
              <span className='rounded-md bg-emerald-100 px-2 py-1 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'>
                {rank.name}{' '}
                <span className='text-xs tabular-nums text-emerald-700 dark:text-emerald-400'>
                  Lv {rank.level}
                </span>
              </span>
              {index < RANKS.length - 1 && (
                <ArrowRight
                  aria-hidden='true'
                  className='h-3.5 w-3.5 shrink-0 text-emerald-400'
                />
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section title='How the pieces connect'>
        <ol className='grid gap-3 md:grid-cols-3'>
          {FLOW.map((step, index) => (
            <li
              key={step.title}
              className='relative min-w-0 rounded-xl border border-emerald-200 p-4 dark:border-emerald-900/60'>
              <p className='text-xs font-semibold tracking-wide text-emerald-600 dark:text-emerald-400'>
                {index + 1}
              </p>
              <p className='mt-1 font-semibold text-neutral-900 dark:text-neutral-50'>
                {step.title}
              </p>
              <p className='mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                {step.note}
              </p>
            </li>
          ))}
        </ol>
        <p className='text-sm text-neutral-600 dark:text-neutral-400'>
          Users, friendships and invites also live in MongoDB. Room updates flow
          back to the browser over the SSE stream.
        </p>
      </Section>

      <Section title='Technical decisions'>
        <ul className='divide-y divide-emerald-200 border-y border-emerald-200 dark:divide-emerald-900/60 dark:border-emerald-900/60'>
          {DECISIONS.map((item) => (
            <li
              key={item.problem}
              className='grid gap-3 py-5 md:grid-cols-[1fr_auto_1.3fr] md:items-start md:gap-5'>
              <div className='min-w-0'>
                <p className='text-xs font-semibold tracking-wide text-emerald-600 dark:text-emerald-400'>
                  Problem
                </p>
                <p className='mt-1 text-sm leading-relaxed'>{item.problem}</p>
              </div>
              <ArrowRight
                aria-hidden='true'
                className='h-5 w-5 shrink-0 rotate-90 text-emerald-400 md:mt-6 md:rotate-0'
              />
              <div className='min-w-0'>
                <p className='text-xs font-semibold tracking-wide text-emerald-600 dark:text-emerald-400'>
                  Solution
                </p>
                <p className='mt-1 text-sm leading-relaxed'>{item.solution}</p>
              </div>
            </li>
          ))}
        </ul>
        <ul className='list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
          {SECURITY.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </Section>

      <Section title='Stack'>
        <dl className='divide-y divide-dashed divide-emerald-200 border-y border-dashed border-emerald-200 dark:divide-emerald-900/50 dark:border-emerald-900/50'>
          {STACK.map((item) => (
            <div
              key={item.part}
              className='grid gap-1 py-2.5 sm:grid-cols-[8rem_1fr] sm:gap-4'>
              <dt className='text-xs font-semibold tracking-wide text-neutral-500 dark:text-neutral-400'>
                {item.part}
              </dt>
              <dd className='min-w-0 text-sm font-semibold text-neutral-900 dark:text-neutral-50'>
                {item.tech}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title='Screenshots'>
        <ul className='grid grid-cols-2 gap-3 sm:grid-cols-3'>
          {SCREENSHOTS.map((shot) => (
            <li
              key={shot.file}
              className='min-w-0 last:col-span-2 sm:last:col-span-1'>
              <div className='relative aspect-[4/3] overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-900/60 dark:bg-emerald-950/30'>
                <Image
                  src={shot.file}
                  alt={shot.alt}
                  fill
                  sizes='(min-width: 640px) 33vw, 50vw'
                  className='object-cover object-top'
                />
              </div>
              <p className='mt-1.5 text-xs text-neutral-600 dark:text-neutral-400'>
                {shot.caption}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {LINKS.length > 0 && (
        <Section title='Take a look'>
          <ul className='flex flex-wrap gap-3'>
            {LINKS.map((link) => (
              <li key={link.kind}>
                <a
                  href={link.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border border-emerald-700 bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800',
                    FOCUS
                  )}>
                  {link.kind === 'demo' ? (
                    <ExternalLink aria-hidden='true' className='h-4 w-4' />
                  ) : (
                    <Code aria-hidden='true' className='h-4 w-4' />
                  )}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  )
}
