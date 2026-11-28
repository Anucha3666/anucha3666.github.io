import { cn } from '@/lib/utils'
import { SectionTitle } from '../section-title'

/**
 * Detailed content for the Key Codes (KC) project modal.
 *
 * Every fact below comes from the saved pages of https://36key-codes.vercel.app/
 * (Tester, Reference, Guides, Examples and FAQ tabs). The numbers (99 keys,
 * 8 categories, 6 guides, 8 examples, 32 questions) are shown on those pages.
 */

const tabs = [
  {
    name: 'Tester',
    description:
      'Press any key to see Key, Code, KeyCode, Which, Location and Timestamp, plus live Ctrl / Shift / Alt / Meta indicators and an on-screen keyboard visualizer.'
  },
  {
    name: 'Reference',
    description:
      'A table of 99 keys in 8 categories (letters, digits, function, modifiers, navigation, editing, symbols, numpad) with event.key, event.code and keyCode values.'
  },
  {
    name: 'Guides',
    description:
      'Six short tutorials, from keyboard events basics to shortcut system design, key vs code, accessibility and preventDefault.'
  },
  {
    name: 'Examples',
    description:
      'Eight interactive, copy-paste examples with a live demo and the source code next to each one.'
  },
  {
    name: 'FAQ',
    description:
      '32 questions in 8 categories, including event.key vs event.code, deprecated properties, React and browser quirks.'
  }
]

const examples = [
  'Command palette opened with Cmd/Ctrl+K',
  'WASD and arrow-key movement using event.code',
  'Typing test that measures WPM and accuracy',
  'Konami Code sequence detector',
  'Keys mapped to sound with the Web Audio API',
  'Vim-inspired Normal / Insert mode switching',
  'Undo / redo with a history stack',
  'Accessible tabs following WAI-ARIA patterns'
]

const techStack = ['React', 'TypeScript', 'Chakra UI', 'Cloudinary', 'Vercel']

export const KeyCodesContent = () => {
  return (
    <div className='space-y-12'>
      {/* Concept */}
      <section className='rounded-2xl border border-zinc-200/80 p-6 dark:border-white/10'>
        <SectionTitle>The concept</SectionTitle>
        <p className='leading-7 text-zinc-600 dark:text-zinc-400'>
          A small keyboard interaction lab. It started as a real-time keyboard
          event visualizer and grew into a learning resource: a tester, a
          reference table, short guides, runnable examples and an FAQ for
          developers working with keyboard events in JavaScript.
        </p>
      </section>

      {/* Five areas */}
      <section>
        <SectionTitle>What&apos;s inside</SectionTitle>
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {tabs.map((tab) => (
            <div
              key={tab.name}
              className={cn(
                'rounded-2xl border border-zinc-200/80 p-5',
                'transition-all duration-300 hover:-translate-y-1 hover:shadow-lg',
                'dark:border-white/10 dark:bg-white/[0.02]'
              )}>
              <h5 className='font-bold text-zinc-950 dark:text-white'>
                {tab.name}
              </h5>
              <p className='mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400'>
                {tab.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Examples */}
      <section>
        <SectionTitle>Interactive examples</SectionTitle>
        <ul className='grid gap-3 sm:grid-cols-2'>
          {examples.map((item) => (
            <li
              key={item}
              className='flex gap-3 rounded-xl border border-zinc-200/80 px-4 py-3 text-sm text-zinc-700 dark:border-white/10 dark:text-zinc-300'>
              <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500' />
              {item}
            </li>
          ))}
        </ul>
        <p className='mt-3 text-sm text-zinc-500 dark:text-zinc-400'>
          Each example has a live demo, a code view and a copy button.
        </p>
      </section>

      {/* Tech */}
      <section>
        <SectionTitle>Built with</SectionTitle>
        <div className='flex flex-wrap gap-2'>
          {techStack.map((tech) => (
            <span
              key={tech}
              className='rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300'>
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* TODO: add "Challenges & learnings" from real experience. */}
    </div>
  )
}
