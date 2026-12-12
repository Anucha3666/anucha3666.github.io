import type { GraphEdge, GraphNode } from 'reagraph'
const NODE_SIZES: number[] = [160, 140, 120, 100, 90]

// ! -------------------- Nodes --------------------
const HOBBIE_SPORTS_NODES: GraphNode[] = [
  {
    id: 'group-sports',
    label: 'Sports',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370251/group-sports_ahl0p4.png'
  },
  // * ---------- Sup ----------
  {
    id: 'golf',
    label: 'Golf',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796983315/golf_inedu4.png'
  },
  {
    id: 'ping-pong',
    label: 'Ping Pong',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796983319/ping-pong_hjhvvf.png'
  },
  {
    id: 'basketball',
    label: 'Basketball',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796983307/basketball_q0xt56.png'
  },
  {
    id: 'snooker',
    label: 'Snooker',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796983326/snooker_agjx9u.png'
  },
  {
    id: 'swimming',
    label: 'Swimming',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796983328/swimming_jgvzw1.png'
  },
  {
    id: 'sepak-takraw',
    label: 'Sepak Takraw',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796983327/sepak-takraw_j1ezfi.png'
  },
  {
    id: 'football',
    label: 'Football',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796983311/football_rfetlj.png'
  },
  {
    id: 'futsal',
    label: 'Futsal',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796983313/futsal_tfpciv.png'
  },
  {
    id: 'pétanque',
    label: 'Pétanque',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796983318/pe%CC%81tanque_oersv2.png'
  },
  {
    id: 'run',
    label: 'Run',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796983323/run_qxedd5.png'
  },
  {
    id: 'archery',
    label: 'Archery',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796983304/archery_dwnk2x.png'
  }
]
const HOBBIE_MIND_SPORTS_NODES: GraphNode[] = [
  {
    id: 'group-mind-sports',
    label: 'Mind Sports',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982011/group-mind-sports_dpesoe.png'
  },
  // * ---------- Sup ----------
  {
    id: 'rubiuk',
    label: 'Rubiuk',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982978/rubiuk_qhypjb.png'
  },
  {
    id: 'chess-game',
    label: 'Chess Game',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982973/chess-game_mzkjwo.png'
  },
  {
    id: 'chinese-go',
    label: 'Chinese Go',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982975/chinese-go_frdoiw.png'
  },
  {
    id: 'checkers',
    label: 'Checkers',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982969/checkers_mvzmgx.png'
  },
  {
    id: 'sudoku',
    label: 'Sudoku',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982979/sudoku_k39vvs.png'
  },
  {
    id: 'blackjack',
    label: 'Black Jack',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982968/blackjack_rutqwv.png'
  },
  {
    id: 'poker',
    label: 'Poker',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982975/poker_x4axda.png'
  }
]
const HOBBIE_MUSIC_NODES: GraphNode[] = [
  {
    id: 'group-music',
    label: 'Music',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370140/group-music_u0jpop.png'
  },
  // * ---------- Sup ----------
  {
    id: 'acoustic-guitar',
    label: 'acoustic-guitar',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982793/acoustic-guitar_emuh9l.png'
  },
  {
    id: 'sing',
    label: 'sing',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982795/sing_bqsktr.png'
  }
]
const HOBBIE_OUTDOOR_NODES: GraphNode[] = [
  {
    id: 'group-outdoor',
    label: 'Outdoor',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370229/group-outdoor_zb4fpw.png'
  },
  // * ---------- Sup ----------
  {
    id: 'fishing',
    label: 'Fishing',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982543/fishing_nhcru7.png'
  },
  {
    id: 'camping',
    label: 'Camping',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982480/camping_hiwsak.png'
  },
  {
    id: 'kayaking',
    label: 'Kayaking',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982546/kayaking_ma6304.png'
  },
  {
    id: 'hiking',
    label: 'Hiking',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982544/hiking_ehanr9.png'
  }
]
const HOBBIE_COOKING_NODES: GraphNode[] = [
  {
    id: 'group-cooking',
    label: 'Cooking',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982003/group-cooking_k7cy1t.png'
  },
  // * ---------- Sup ----------
  {
    id: 'thai-food',
    label: 'Thai Food',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982258/thai-food_g7zuvv.png'
  },
  {
    id: 'chinese-food',
    label: 'Chinese Food',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982255/chinese-food_jsllvw.png'
  },
  {
    id: 'italian-food',
    label: 'Italian Food',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982349/italian-food_m83xdn.png'
  },
  {
    id: 'fusion-cuisine',
    label: 'Fusion Cuisine',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796982351/fusion-cuisine_ttpibr.png'
  }
]

// ! -------------------- Edges --------------------
const HOBBIE_SPORTS_EDGES: GraphEdge[] = [
  {
    id: 'root-sports',
    source: 'root-hobbies',
    target: 'group-sports',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-golf',
    source: 'group-sports',
    target: 'golf',
    interpolation: 'curved'
  },
  {
    id: 'root-ping-pong',
    source: 'group-sports',
    target: 'ping-pong',
    interpolation: 'curved'
  },
  {
    id: 'root-basketball',
    source: 'group-sports',
    target: 'basketball',
    interpolation: 'curved'
  },
  {
    id: 'root-snooker',
    source: 'group-sports',
    target: 'snooker',
    interpolation: 'curved'
  },
  {
    id: 'root-swimming',
    source: 'group-sports',
    target: 'swimming',
    interpolation: 'curved'
  },
  {
    id: 'root-sepak-takraw',
    source: 'group-sports',
    target: 'sepak-takraw',
    interpolation: 'curved'
  },
  {
    id: 'root-football',
    source: 'group-sports',
    target: 'football',
    interpolation: 'curved'
  },
  {
    id: 'root-futsal',
    source: 'group-sports',
    target: 'futsal',
    interpolation: 'curved'
  },
  {
    id: 'root-pétanque',
    source: 'group-sports',
    target: 'pétanque',
    interpolation: 'curved'
  },
  {
    id: 'root-run',
    source: 'group-sports',
    target: 'run',
    interpolation: 'curved'
  },
  {
    id: 'root-archery',
    source: 'group-sports',
    target: 'archery',
    interpolation: 'curved'
  }
]
const HOBBIE_MIND_SPORTS_EDGES: GraphEdge[] = [
  {
    id: 'root-mind-sports',
    source: 'root-hobbies',
    target: 'group-mind-sports',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-rubiuk',
    source: 'group-mind-sports',
    target: 'rubiuk',
    interpolation: 'curved'
  },
  {
    id: 'root-chess-game',
    source: 'group-mind-sports',
    target: 'chess-game',
    interpolation: 'curved'
  },
  {
    id: 'root-chinese-go',
    source: 'group-mind-sports',
    target: 'chinese-go',
    interpolation: 'curved'
  },
  {
    id: 'root-checkers',
    source: 'group-mind-sports',
    target: 'checkers',
    interpolation: 'curved'
  },
  {
    id: 'root-sudoku',
    source: 'group-mind-sports',
    target: 'sudoku',
    interpolation: 'curved'
  },
  {
    id: 'root-blackjack',
    source: 'group-mind-sports',
    target: 'blackjack',
    interpolation: 'curved'
  },
  {
    id: 'root-poker',
    source: 'group-mind-sports',
    target: 'poker',
    interpolation: 'curved'
  }
]
const HOBBIE_MUSIC_EDGES: GraphEdge[] = [
  {
    id: 'root-music',
    source: 'root-hobbies',
    target: 'group-music',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-acoustic-guitar',
    source: 'group-music',
    target: 'acoustic-guitar',
    interpolation: 'curved'
  },
  {
    id: 'root-sing',
    source: 'group-music',
    target: 'sing',
    interpolation: 'curved'
  }
]
const HOBBIE_OUTDOOR_EDGES: GraphEdge[] = [
  {
    id: 'root-outdoor',
    source: 'root-hobbies',
    target: 'group-outdoor',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-fishing',
    source: 'group-outdoor',
    target: 'fishing',
    interpolation: 'curved'
  },
  {
    id: 'root-camping',
    source: 'group-outdoor',
    target: 'camping',
    interpolation: 'curved'
  },
  {
    id: 'root-kayaking',
    source: 'group-outdoor',
    target: 'kayaking',
    interpolation: 'curved'
  },
  {
    id: 'root-hiking',
    source: 'group-outdoor',
    target: 'hiking',
    interpolation: 'curved'
  }
]
const HOBBIE_COOKING_EDGES: GraphEdge[] = [
  {
    id: 'root-cooking',
    source: 'root-hobbies',
    target: 'group-cooking',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-thai-food',
    source: 'group-cooking',
    target: 'thai-food',
    interpolation: 'curved'
  },
  {
    id: 'root-chinese-food',
    source: 'group-cooking',
    target: 'chinese-food',
    interpolation: 'curved'
  },
  {
    id: 'root-italian-food',
    source: 'group-cooking',
    target: 'italian-food',
    interpolation: 'curved'
  },
  {
    id: 'root-fusion-cuisine',
    source: 'group-cooking',
    target: 'fusion-cuisine',
    interpolation: 'curved'
  }
]

// ! -------------------- Export --------------------
export const HOBBIE_NODES: GraphNode[] = [
  {
    id: 'root-hobbies',
    label: 'Hobbies',
    size: NODE_SIZES[0],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370067/group-hobbies_nxyqor.png'
  },
  ...HOBBIE_SPORTS_NODES,
  ...HOBBIE_MIND_SPORTS_NODES,
  ...HOBBIE_MUSIC_NODES,
  ...HOBBIE_OUTDOOR_NODES,
  ...HOBBIE_COOKING_NODES
]

export const HOBBIE_EDGES: GraphEdge[] = [
  ...HOBBIE_SPORTS_EDGES,
  ...HOBBIE_MIND_SPORTS_EDGES,
  ...HOBBIE_MUSIC_EDGES,
  ...HOBBIE_OUTDOOR_EDGES,
  ...HOBBIE_COOKING_EDGES
]
