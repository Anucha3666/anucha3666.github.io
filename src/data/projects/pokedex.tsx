import { PokedexContent } from '@/components/projects/contents/pokedex'

export const PokedexProject = {
  category: 'Web App · AI Companion',
  title: 'Pokédex',
  src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797047527/home_ha5bmx.webp',
  description:
    'A type-themed Pokédex for all 1000+ Pokémon with a built-in AI companion. Ask about matchups, moves or teams and get answers with live data cards rendered straight from PokéAPI.',
  demoUrl: 'https://36pokedex.vercel.app/',
  overview: {
    status: 'completed',
    role: 'Designed and built end to end as a personal project: UI, type-theme system, data layer, streaming AI client and the parser that turns model output into live components.',
    techStack: [
      'React 18',
      'TypeScript',
      'Vite 6',
      'Tailwind CSS 4',
      'TanStack Query',
      'Jotai',
      'React Router 7',
      'rsuite',
      'PokéAPI',
      'SSE streaming'
    ],
    highlights: [
      'AI chat that answers with live components: type charts, stat bars, movesets and Pokémon cards',
      'The model only supplies references, so every number on screen is fetched and computed from PokéAPI',
      'One type-theme system drives the colours of every card, pill and chart',
      'Streaming with retry, timeout and stall guard, in an accessible, responsive, code-split UI'
    ]
  },
  content: <PokedexContent />
}
