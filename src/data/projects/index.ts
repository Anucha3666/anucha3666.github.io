import { TProject } from '@/types'
import { ColorGuessingGameProject } from './color-guessing-game'
import { KeyCodesProject } from './key-codes'
import { SaraburiSouvenirsProject } from './saraburi-souvenirs'
import { WarelitProject } from './warelit'

export const PROJECT_LIST: TProject[] = [
  WarelitProject as TProject,
  {
    category: 'AI Personality Assessment',
    title: 'iEnnea AI',
    src: '/images/projects/iennea-ai/home.jpg',
    description:
      'An AI-powered personality assessment experience presented through a clean and accessible interface.'
  },
  SaraburiSouvenirsProject as TProject,
  {
    category: 'Management System',
    title: 'PTMS | Part Tag Management System',
    src: '/images/projects/ptms/login.png',
    description:
      'A management system focused on organizing and tracking part-tag information.'
  },
  {
    category: 'Logistics Management System',
    title: 'SDE | Speed Drone Express',
    src: '/images/projects/sde/login.png',
    description:
      'A logistics management interface designed to support delivery and operational workflows.'
  },
  ColorGuessingGameProject as TProject,
  KeyCodesProject as TProject,

  {
    category: 'Game',
    title: 'TTT | Tic Tac Toe',
    src: '/images/projects/ttt/home.png',
    description:
      'A modern browser-based version of the classic Tic Tac Toe game.'
  },
  {
    category: 'Web Application',
    title: 'WPD | Pokedex',
    src: '/images/projects/pokedex/home.png',
    description:
      'A web-based Pokédex for browsing and exploring Pokémon information.'
  },
  {
    category: 'Food Ordering Platform',
    title: 'OFO | Online Food Ordering System',
    src: '/images/projects/ofo/home.png',
    description:
      'An online food ordering interface designed around a simple customer journey.'
  }
]
