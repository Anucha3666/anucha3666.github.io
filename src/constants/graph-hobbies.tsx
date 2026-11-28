import type { GraphEdge, GraphNode } from 'reagraph'
const NODE_SIZES: number[] = [160, 140, 120, 100, 90]

// ! -------------------- Nodes --------------------
const HOBBIE_SPORT_NODES: GraphNode[] = [
  {
    id: 'group-sports',
    label: 'Sports',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370251/group-sports_ahl0p4.png'
  }
  // * ---------- Sup ----------
]
const HOBBIE_MUSIC_NODES: GraphNode[] = [
  {
    id: 'group-music',
    label: 'Music',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370140/group-music_u0jpop.png'
  }
  // * ---------- Sup ----------
]
const HOBBIE_OUTDOOR_NODES: GraphNode[] = [
  {
    id: 'group-outdoor',
    label: 'Outdoor',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370229/group-outdoor_zb4fpw.png'
  }
  // * ---------- Sup ----------
]

// ! -------------------- Edges --------------------
const HOBBIE_SPORT_EDGES: GraphEdge[] = [
  {
    id: 'root-sports',
    source: 'root-hobbies',
    target: 'group-sports',
    interpolation: 'curved'
  }
  // * ---------- Sup ----------
]
const HOBBIE_MUSIC_EDGES: GraphEdge[] = [
  {
    id: 'root-music',
    source: 'root-hobbies',
    target: 'group-music',
    interpolation: 'curved'
  }
  // * ---------- Sup ----------
]
const HOBBIE_OUTDOOR_EDGES: GraphEdge[] = [
  {
    id: 'root-outdoor',
    source: 'root-hobbies',
    target: 'group-outdoor',
    interpolation: 'curved'
  }
  // * ---------- Sup ----------
]

// ! -------------------- Export --------------------
export const HOBBIE_NODES: GraphNode[] = [
  {
    id: 'root-hobbies',
    label: 'Hobbies',
    size: NODE_SIZES[0],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370067/group-hobbies_nxyqor.png'
  },
  ...HOBBIE_SPORT_NODES,
  ...HOBBIE_MUSIC_NODES,
  ...HOBBIE_OUTDOOR_NODES
]

export const HOBBIE_EDGES: GraphEdge[] = [
  ...HOBBIE_SPORT_EDGES,
  ...HOBBIE_MUSIC_EDGES,
  ...HOBBIE_OUTDOOR_EDGES
]
