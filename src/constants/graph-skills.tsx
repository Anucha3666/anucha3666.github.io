import type { GraphEdge, GraphNode } from 'reagraph'
const NODE_SIZES: number[] = [160, 140, 120, 100, 90]

// ! -------------------- Nodes --------------------
// * -------------------- AI --------------------
// ? ---------- AI Models
export const SKILL_AI_MODELS_NODES: GraphNode[] = [
  {
    id: 'ai-models',
    label: 'AI Models',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370597/group-ai-models_pjgyff.png'
  },
  // * ---------- Sup Coding ----------
  {
    id: 'ai-mode',
    label: 'AI Mode',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977511/ai-mode_vecwrz.png'
  },
  {
    id: 'claude',
    label: 'Claude',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977511/claude_h0ifso.png'
  },
  {
    id: 'deepseek',
    label: 'DeepSeek',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977361/deepseek_ymdd2q.png'
  },
  {
    id: 'freebuff',
    label: 'Freebuff',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977359/freebuff_zbksul.png'
  },
  {
    id: 'gemini',
    label: 'Gemini',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977360/gemini_ujygpa.png'
  },
  {
    id: 'glm',
    label: 'GLM',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977511/glm_uonbgo.png'
  },
  {
    id: 'gpt',
    label: 'GPT',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977513/gpt_cai19k.png'
  },
  {
    id: 'grok',
    label: 'Grok',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977509/grok_mq6zrn.png'
  },
  {
    id: 'mimo',
    label: 'MiMo',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977510/mimo_sjf6oc.png'
  },
  {
    id: 'kimi',
    label: 'Kimi',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977509/kimi_vv4i8e.png'
  },
  {
    id: 'hermes',
    label: 'Hermes',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977362/hermes_t3okwl.png'
  },
  {
    id: 'ollama',
    label: 'Ollama',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977948/ollama_ycxjfz.png'
  },
  {
    id: 'qwen',
    label: 'Qwen',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796977362/qwen_jutuut.png'
  },
  {
    id: 'v0',
    label: 'v0',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796981274/v0_x0j8na.png'
  }
]
// ? ---------- AI Speech
export const SKILL_AI_SPEECH_NODES: GraphNode[] = [
  {
    id: 'speech',
    label: 'Speech',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370590/group-speech_kqrmp5.png'
  },
  // * ---------- Sup Coding ----------
  {
    id: 'elevenlabs',
    label: 'ElevenLabs',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796978077/elevenlabs_eskmsm.png'
  },
  {
    id: 'vachana',
    label: 'Vachana TTS',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796978082/vachana_zcsbu1.png'
  },
  {
    id: 'py-thai-tts',
    label: 'PyThaiTTS',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796978080/py-thai-tts_eidjym.png'
  },
  {
    id: 'luvvoice',
    label: 'Luvvoice',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796978079/luvvoice_xjbunj.png'
  },
  {
    id: 'google-cloud-tts',
    label: 'Google Cloud TTS',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796978078/google-cloud-tts_iqkiac.png'
  },
  {
    id: 'paxalabs',
    label: 'Paxa Labs',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797175857/paxalabs_bvno7u.webp'
  }
]
// ---------- Main
export const SKILL_AI_NODES: GraphNode[] = [
  {
    id: 'group-ai',
    label: 'AI',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370573/group-ai_lei9ty.png'
  },
  // * ---------- Sup ----------
  ...SKILL_AI_MODELS_NODES,
  ...SKILL_AI_SPEECH_NODES
]
// * -------------------- Software --------------------
// ? ---------- Coding
export const SKILL_SOFTWARE_CODING_NODES: GraphNode[] = [
  {
    id: 'coding',
    label: 'Coding',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789371235/group-coding_j59cpr.png'
  },
  // * ---------- Sup Coding ----------
  {
    id: 'html',
    label: 'HTML',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379314/htlm_fur0ee.png'
  },
  {
    id: 'css',
    label: 'CSS',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379124/css_pmem0b.png'
  },
  {
    id: 'javascript',
    label: 'Javascript',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379319/javascript_eib4y9.png'
  },
  {
    id: 'typescript',
    label: 'Typescript',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379377/typescript_l3cyoq.png'
  },
  {
    id: 'scss',
    label: 'SCSS',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379350/scss_ircszc.png'
  },
  {
    id: 'sql',
    label: 'SQL',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379370/sql_h4e9rs.png'
  },
  {
    id: 'python',
    label: 'Python',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379344/python_jxfyox.png'
  },
  {
    id: 'markdown',
    label: 'MARKDOWN',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379326/markdown_dgvib9.png'
  },
  {
    id: 'php',
    label: 'PHP',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379332/php_ziks3z.png'
  },
  {
    id: 'rust',
    label: 'RUST',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379360/rust_dxsons.png'
  },
  {
    id: 'go',
    label: 'GO',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379208/go_jhiumx.png'
  },
  {
    id: 'c',
    label: 'C',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789379073/c_yrg7er.png'
  }
]
// ? ---------- Front End
// - Framework
export const SKILL_FRAMEWORK_NODES: GraphNode[] = [
  {
    id: 'frameworks',
    label: 'Frameworks',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789444176/group-frontend-frameworks_iz24wr.png'
  },
  // * ---------- Sup ----------
  {
    id: 'react',
    label: 'React',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789444183/react_oq9aru.png'
  },
  {
    id: 'angular',
    label: 'Angular',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789444170/angular_imiefb.png'
  },
  {
    id: 'vue',
    label: 'Vue.js',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789444189/vue.js_l7l3ru.png'
  },
  {
    id: 'meta-framework',
    label: 'Meta Framework',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789444280/group-frontend-meta-frameworks_ncfscs.png'
  },
  // - Sup Meta Framework
  {
    id: 'next',
    label: 'Next.js',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789444239/next.js_fgknl1.png'
  },
  {
    id: 'astro',
    label: 'Astro',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789444216/astro_rwjfmn.png'
  },
  {
    id: 'nuxt',
    label: 'Nuxt.js',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789444246/nuxt.js_ivagrq.png'
  }
]
// - Build Tools
export const SKILL_BUILD_TOOL_NODES: GraphNode[] = [
  {
    id: 'build-tools',
    label: 'Build Tools',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789445186/group-frontend-build-tools_xtthq6.png'
  },
  // * ---------- Sup ----------
  {
    id: 'vite',
    label: 'Vite',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789445225/vite_kjmuzx.png'
  },
  {
    id: 'rsbuild',
    label: 'Rsbuild',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789454479/rebuild_keuome.png'
  }
]
// - Styling
export const SKILL_STYLING_NODES: GraphNode[] = [
  {
    id: 'styling',
    label: 'Styling',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789445754/group-frontend-styling_r0sms1.png'
  },
  // * ---------- Sup ----------
  {
    id: 'tailwind',
    label: 'Tailwind',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789445838/tailwind_i8ihyd.png'
  },
  {
    id: 'bootstrap',
    label: 'Bootstrap',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789445749/bootstrap_w3datf.png'
  }
]
// - UI Framework
export const SKILL_UI_FRAMEWORK_NODES: GraphNode[] = [
  {
    id: 'ui-framework',
    label: 'UI Framework',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789441770/group-frontend-ui_zgrqn7.png'
  },
  // * ---------- Sup ----------
  {
    id: 'ant-d',
    label: 'Ant.D',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789441900/ant.design_mf871n.png'
  },
  {
    id: 'radix',
    label: 'Radix',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442930/radix_felzlu.png'
  },
  {
    id: 'chakra',
    label: 'Chakra',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442206/chakra_pj2vcs.png'
  },
  {
    id: 'primereact',
    label: 'Prime React',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442698/primereact_kiyfrn.png'
  },
  {
    id: 'shadcn',
    label: 'Shadcn',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442986/shadcn_ilnpis.png'
  },
  {
    id: 'aceternity',
    label: 'Aceternity',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789441894/aceternity_ibnff1.png'
  },
  {
    id: 'htmldocs',
    label: 'HTML Docs',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442599/htmldocs_qsjon2.png'
  },
  {
    id: 'animateicons',
    label: 'Animate Icons',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789441906/animateicons_oicrta.png'
  },
  {
    id: 'lucide',
    label: 'Lucide',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442608/lucide_ifaomj.png'
  },
  {
    id: 'simpleicons',
    label: 'Simple Icons',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442967/simpleicons_xmcen9.png'
  },
  {
    id: 'reactbits',
    label: 'React Bits',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442943/reactbits_t5xspl.png'
  },
  {
    id: 'fontawesome',
    label: 'Font Awesome',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442591/fontawesome_boucop.png'
  },
  {
    id: 'starwind',
    label: 'Star Wind',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442978/starwind_b3rlck.png'
  },
  {
    id: 'mui',
    label: 'MUI',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442690/mui_gz1lh1.png'
  },
  {
    id: 'mantine',
    label: 'Mantine',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442684/mantine_cwt4qt.png'
  },
  {
    id: 'rsuite',
    label: 'React Suite',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789442956/rsuite_zmei4x.png'
  }
]
// - State
export const SKILL_STATE_NODES: GraphNode[] = [
  {
    id: 'state',
    label: 'State',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789446061/group-frontend-state_uikdjo.png'
  },
  // * ---------- Sup ----------
  {
    id: 'zustand',
    label: 'Zustand',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789446287/zustand_hcj9rd.png'
  },
  {
    id: 'jotai',
    label: 'Jotai',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789446262/jotai_ahxfu9.png'
  },
  {
    id: 'nanostores',
    label: 'Nano Stores',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789446271/nanostores_dtqwzw.png'
  },
  {
    id: 'redux-toolkit',
    label: 'Redux Toolkit',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789446279/redux-toolkit_ue6sez.png'
  }
]
// - Data
export const SKILL_DATA_NODES: GraphNode[] = [
  {
    id: 'data',
    label: 'Data',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789446458/group-frontend-data_rryjbm.png'
  },
  // * ---------- Sup ----------
  {
    id: 'tanstack',
    label: 'Tan Stack',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789446493/tanstack_oged1b.png'
  }
]
// - Visualization
export const SKILL_VISUALIZATION_NODES: GraphNode[] = [
  {
    id: 'visualization',
    label: 'Visualization',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789446997/group-frontend-visualization_c88wf0.png'
  },
  // * ---------- Sup ----------
  {
    id: 'three.js',
    label: 'Three.js',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789447038/three.js_arkek7.png'
  },
  {
    id: 'apexcharts',
    label: 'Apex Charts',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789446793/apexcharts_ptyv8u.png'
  },
  {
    id: 'react-chartjs-2',
    label: 'React Chart.js 2',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789447006/react-chartjs-2_hzvtbd.png'
  },
  {
    id: 'chartjs',
    label: 'Chart.js',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789446984/chartjs_k0qlz7.png'
  },
  {
    id: 'recharts',
    label: 'Recharts',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789447025/recharts_qveeaj.png'
  },
  {
    id: 'canvasjs',
    label: 'Canvas.js',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789446852/canvasjs_simpwh.png'
  },
  {
    id: 'reagraph',
    label: 'Reagraph',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789447015/reagraph_yxzpdn.png'
  }
]
// - Main
export const SKILL_FRONT_END_NODES: GraphNode[] = [
  {
    id: 'front-end',
    label: 'Front End',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789371261/group-frontend_pd2txq.png'
  },
  ...SKILL_FRAMEWORK_NODES,
  ...SKILL_BUILD_TOOL_NODES,
  ...SKILL_STYLING_NODES,
  ...SKILL_UI_FRAMEWORK_NODES,
  ...SKILL_STATE_NODES,
  ...SKILL_DATA_NODES,
  ...SKILL_VISUALIZATION_NODES
]
// ? ---------- Back End
// - Main
export const SKILL_BACK_END_NODES: GraphNode[] = [
  {
    id: 'back-end',
    label: 'Back End',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789371285/group-backend_eealkv.png'
  },
  // * ---------- Sup ----------
  {
    id: 'nestjs',
    label: 'NestJS',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796980383/nestjs_w8lmo9.png'
  },
  {
    id: 'laraver',
    label: 'Laraver',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796979112/laraver_dwbyhi.png'
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796979117/nodejs_ub7uph.png'
  },
  {
    id: 'expressjs',
    label: 'Express.js',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796978894/expressjs_xxvxya.png'
  },
  {
    id: 'fast-api',
    label: 'Fast API',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796979114/fast-api_dc3bwf.png'
  },
  {
    id: 'codeigniter',
    label: 'CodeIgniter',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796978895/codeIgniter_nhydbt.png'
  },

  {
    id: 'strapi',
    label: 'Strapi',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796979119/strapi_oljitk.png'
  },
  {
    id: 'flask',
    label: 'Flask',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796979112/flask_zg3ptx.png'
  },
  {
    id: 'node-red',
    label: 'Node-RED',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796979115/node-red_eufucs.png'
  }
]
// ? ---------- Database
export const SKILL_DATABASE_NODES: GraphNode[] = [
  {
    id: 'database',
    label: 'Database',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789371308/group-database_rlox7u.png'
  },
  // * ---------- Sup ----------
  {
    id: 'mongodb',
    label: 'MongoDB',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789456661/mongodb_c1vcom.png'
  },
  {
    id: 'supabase',
    label: 'Supabase',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789456651/supabase_ucgu7c.png'
  },
  {
    id: 'firebase',
    label: 'Firebase',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789456511/firebase_kydfib.png'
  },
  {
    id: 'pgadmin',
    label: 'Postgre SQL',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789456681/pgadmin_kmg0cw.png'
  },
  {
    id: 'my-sql',
    label: 'My SQL',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789456671/my-sql_vucczl.png'
  },
  {
    id: 'microsoft-sql',
    label: 'Microsoft SQL',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789456691/microsoft-sql_d5wpio.png'
  }
]
// ? ---------- DevOps
export const SKILL_DEVOPS_NODES: GraphNode[] = [
  {
    id: 'devops',
    label: 'DevOps',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789371331/group-davops_bughhx.png'
  },
  // * ---------- Sup ----------
  {
    id: 'github',
    label: 'GitHub',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796981449/github_msyxcf.png'
  },
  {
    id: 'vercel',
    label: 'Vercel',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796981452/vercel_e5p05c.png'
  },
  {
    id: 'git',
    label: 'Git',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796981448/git_udzziu.png'
  },
  {
    id: 'docker',
    label: 'Docker',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796981357/docker_ja8oid.png'
  },
  {
    id: 'netlify',
    label: 'Netlify',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796981451/netlify_z4srnk.png'
  },
  {
    id: 'linux',
    label: 'Linux',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1796981450/linux_bkijmu.png'
  }
]
// ---------- Main
export const SKILL_SOFTWARE_NODES: GraphNode[] = [
  {
    id: 'group-software',
    label: 'Software',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789371105/group-software_lubucc.png'
  },
  // * ---------- Sup ----------
  ...SKILL_SOFTWARE_CODING_NODES,
  ...SKILL_FRONT_END_NODES,
  ...SKILL_BACK_END_NODES,
  ...SKILL_DATABASE_NODES,
  ...SKILL_DEVOPS_NODES
]
// * -------------------- Hardware --------------------
export const SKILL_HARDWARE_NODES: GraphNode[] = [
  {
    id: 'group-hardware',
    label: 'Hardware',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789373625/group-hardware_s8ba5m.png'
  },
  // * ---------- Sup ----------
  {
    id: 'robotics',
    label: 'Robotics',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789373691/group-robotics_gnrgcy.png'
  },
  // ? ---------- Sup Robotics ----------
  {
    id: 'humanoid',
    label: 'Humanoid',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789373710/group-humanoid_rdmdmh.png'
  },
  // ---------- Sup Humanoid ----------
  {
    id: 'soft-bank',
    label: 'Soft Bank',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789377353/group-soft-bank_wlbi8t.png'
  },
  {
    id: 'pepper',
    label: 'Pepper',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789377329/pepper_gw94sp.png'
  },

  {
    id: 'unitree',
    label: 'Unitree',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789377424/group-unitree_ouxpzz.png'
  },
  {
    id: 'g1',
    label: 'G1',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789377429/g1_cdblbk.png'
  },

  {
    id: 'ub-tech',
    label: 'UBTECH',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789377537/group-ub-tech_neiodf.png'
  },
  {
    id: 'walker-s2',
    label: 'Walker S2',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789377559/walker-s2_yxtezy.png'
  },
  {
    id: 'cruzr-1y',
    label: 'Cruzr 1Y',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789377555/cruzr-1y_kzh7pv.png'
  },

  {
    id: 'x-humanoid',
    label: 'X Humanoid',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789377687/group-x-humanoid_b6imya.png'
  },
  {
    id: 'tien-kung-3.0',
    label: 'Tien Kung 3.0',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789377691/tien-kung-3.0_zakkoc.png'
  },
  // --------------------
  {
    id: 'robot-arm',
    label: 'Robot Arm',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789373728/group-robot-arm_cljx7d.png'
  },
  // ---------- Sup Robot Arm ----------
  {
    id: 'kuka',
    label: 'KUKA',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797176001/kuka_utygvk.webp'
  },
  {
    id: 'abb',
    label: 'ABB',
    size: NODE_SIZES[4],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797176001/abb_wfl0fv.webp'
  },
  // ? --------------------
  {
    id: 'industrial',
    label: 'Industrial',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789373976/group-industrial_mfqysr.png'
  },
  {
    id: 'iiot',
    label: 'IIoT',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789373956/group-iiot_b8iwwf.png'
  }
]
export const SKILL_ENGINEERING_NODES: GraphNode[] = [
  {
    id: 'group-engineering',
    label: 'Engineering',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789374414/group-engineering_ulyth9.png'
  },
  // * ---------- Sup ----------
  {
    id: 'mechanical',
    label: 'Mechanical',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789374450/group-mechanical_qksx8r.png'
  },
  {
    id: 'electrical',
    label: 'Electrical',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789374497/group-electrical_fj5ne5.png'
  },
  {
    id: 'automation',
    label: 'Automation',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789374533/group-automation_jjd6ef.png'
  }
]
export const SKILL_DESIGN_NODES: GraphNode[] = [
  {
    id: 'group-design',
    label: 'Design',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789374858/group-design_dhrsby.png'
  },
  // * ---------- Sup ----------
  {
    id: 'ux-ui',
    label: 'UX / UI',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789374928/group-uiux_jv7utr.png'
  },
  // ---------- Sup UX / UI ----------
  {
    id: 'figma',
    label: 'Figma',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797210455/figma_i38ykk.webp'
  },
  {
    id: 'framer',
    label: 'Framer',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797210458/framer_xpedyb.webp'
  },
  // --------------------
  {
    id: '3d-design',
    label: '3D Design',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789374981/group-3d-design_bb41pm.png'
  },
  // ---------- Sup 3D Design ----------
  {
    id: 'solidworks',
    label: 'SolidWorks',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797212526/solidworks_ifotsz.webp'
  },
  {
    id: 'blender',
    label: 'Blender',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797212525/blender_ix2xzv.webp'
  },
  // --------------------
  {
    id: 'system-design',
    label: 'System Design',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789375046/group-system-design_t281nh.png'
  },
  // ---------- Sup System Design ----------
  {
    id: 'excalidraw',
    label: 'Excalidraw',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797212866/excalidraw_bu3rzl.webp'
  },
  {
    id: 'tldraw',
    label: 'tldraw',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797212866/tldraw_ojxz2t.webp'
  },
  {
    id: 'lucid',
    label: 'Lucid',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797212865/lucid_mdzkor.webp'
  },
  {
    id: 'mermaid',
    label: 'Mermaid',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797212866/mermaid_fvsylq.webp'
  },
  {
    id: 'icepanel',
    label: 'IcePanel',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797212865/icepanel_jx3rcf.webp'
  },
  {
    id: 'dbdiagram',
    label: 'dbdiagram',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797212864/dbdiagram_tsdbyb.webp'
  },
  {
    id: 'chartdb',
    label: 'chartdb',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797212865/chartdb_a6onnp.webp'
  },
  {
    id: 'jetbrains',
    label: 'JetBrains',
    size: NODE_SIZES[3],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797212866/jetbrains_mak6if.webp'
  }
  // --------------------
]
export const SKILL_LANGUAGE_NODES: GraphNode[] = [
  {
    id: 'group-languages',
    label: 'Languages',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789369363/group-languages_eur031.png'
  },
  // * ---------- Sup ----------
  {
    id: 'thai',
    label: 'Thai',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789369363/group-th_lmhc03.png'
  },
  {
    id: 'chinese',
    label: 'Chinese',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789369362/group-cn_jutdh4.png'
  },
  {
    id: 'english',
    label: 'English',
    size: NODE_SIZES[2],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789369362/group-en_zeyoba.png'
  }
]
export const SKILL_TOOL_NODES: GraphNode[] = [
  {
    id: 'group-tools',
    label: 'Tools',
    size: NODE_SIZES[1],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789375281/group-tools_ufpzac.png'
  }
  // * ---------- Sup ----------
]

// ! -------------------- Edges --------------------
// * -------------------- AI --------------------
// ---------- AI Models
export const SKILL_AI_MODELS_EDGES: GraphEdge[] = [
  {
    id: 'root-ai-models',
    source: 'group-ai',
    target: 'ai-models',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-ai-mode',
    source: 'ai-models',
    target: 'ai-mode',
    interpolation: 'curved'
  },
  {
    id: 'root-claude',
    source: 'ai-models',
    target: 'claude',
    interpolation: 'curved'
  },
  {
    id: 'root-deepseek',
    source: 'ai-models',
    target: 'deepseek',
    interpolation: 'curved'
  },
  {
    id: 'root-freebuff',
    source: 'ai-models',
    target: 'freebuff',
    interpolation: 'curved'
  },
  {
    id: 'root-gemini',
    source: 'ai-models',
    target: 'gemini',
    interpolation: 'curved'
  },
  {
    id: 'root-glm',
    source: 'ai-models',
    target: 'glm',
    interpolation: 'curved'
  },
  {
    id: 'root-gpt',
    source: 'ai-models',
    target: 'gpt',
    interpolation: 'curved'
  },
  {
    id: 'root-grok',
    source: 'ai-models',
    target: 'grok',
    interpolation: 'curved'
  },
  {
    id: 'root-mimo',
    source: 'ai-models',
    target: 'mimo',
    interpolation: 'curved'
  },
  {
    id: 'root-kimi',
    source: 'ai-models',
    target: 'kimi',
    interpolation: 'curved'
  },
  {
    id: 'root-hermes',
    source: 'ai-models',
    target: 'hermes',
    interpolation: 'curved'
  },
  {
    id: 'root-ollama',
    source: 'ai-models',
    target: 'ollama',
    interpolation: 'curved'
  },
  {
    id: 'root-qwen',
    source: 'ai-models',
    target: 'qwen',
    interpolation: 'curved'
  },
  {
    id: 'root-v0',
    source: 'ai-models',
    target: 'v0',
    interpolation: 'curved'
  }
]
// ---------- AI Speech
export const SKILL_AI_SPEECH_EDGES: GraphEdge[] = [
  {
    id: 'root-speech',
    source: 'group-ai',
    target: 'speech',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-luvvoice',
    source: 'speech',
    target: 'luvvoice',
    interpolation: 'curved'
  },
  {
    id: 'root-elevenlabs',
    source: 'speech',
    target: 'elevenlabs',
    interpolation: 'curved'
  },
  {
    id: 'root-google-cloud-tts',
    source: 'speech',
    target: 'google-cloud-tts',
    interpolation: 'curved'
  },
  {
    id: 'root-py-thai-tts',
    source: 'speech',
    target: 'py-thai-tts',
    interpolation: 'curved'
  },
  {
    id: 'root-vachana',
    source: 'speech',
    target: 'vachana',
    interpolation: 'curved'
  },
  {
    id: 'root-paxalabs',
    source: 'speech',
    target: 'paxalabs',
    interpolation: 'curved'
  }
]
// ---------- Main
export const SKILL_AI_EDGES: GraphEdge[] = [
  {
    id: 'root-ai',
    source: 'root-skills',
    target: 'group-ai',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  ...SKILL_AI_MODELS_EDGES,
  ...SKILL_AI_SPEECH_EDGES
]
// * -------------------- Software --------------------
// ? ---------- Coding
export const SKILL_CODING_EDGES: GraphEdge[] = [
  {
    id: 'root-coding',
    source: 'group-software',
    target: 'coding',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-html',
    source: 'coding',
    target: 'html',
    interpolation: 'curved'
  },
  {
    id: 'root-css',
    source: 'coding',
    target: 'css',
    interpolation: 'curved'
  },
  {
    id: 'root-javascript',
    source: 'coding',
    target: 'javascript',
    interpolation: 'curved'
  },
  {
    id: 'root-typescript',
    source: 'coding',
    target: 'typescript',
    interpolation: 'curved'
  },
  {
    id: 'root-scss',
    source: 'coding',
    target: 'scss',
    interpolation: 'curved'
  },
  {
    id: 'root-sql',
    source: 'coding',
    target: 'sql',
    interpolation: 'curved'
  },
  {
    id: 'root-python',
    source: 'coding',
    target: 'python',
    interpolation: 'curved'
  },
  {
    id: 'root-markdown',
    source: 'coding',
    target: 'markdown',
    interpolation: 'curved'
  },
  {
    id: 'root-php',
    source: 'coding',
    target: 'php',
    interpolation: 'curved'
  },
  {
    id: 'root-rust',
    source: 'coding',
    target: 'rust',
    interpolation: 'curved'
  },
  {
    id: 'root-go',
    source: 'coding',
    target: 'go',
    interpolation: 'curved'
  },
  {
    id: 'root-c',
    source: 'coding',
    target: 'c',
    interpolation: 'curved'
  }
]
// ? ---------- Front End
// - Frameworks
export const SKILL_FRAMEWORK_EDGES: GraphEdge[] = [
  {
    id: 'root-frameworks',
    source: 'front-end',
    target: 'frameworks',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-react',
    source: 'frameworks',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'root-angular',
    source: 'frameworks',
    target: 'angular',
    interpolation: 'curved'
  },
  {
    id: 'root-vue',
    source: 'frameworks',
    target: 'vue',
    interpolation: 'curved'
  },
  {
    id: 'root-meta-framework',
    source: 'frameworks',
    target: 'meta-framework',
    interpolation: 'curved'
  },
  // - Sup Meta Framework
  {
    id: 'root-next',
    source: 'meta-framework',
    target: 'next',
    interpolation: 'curved'
  },
  {
    id: 'root-astro',
    source: 'meta-framework',
    target: 'astro',
    interpolation: 'curved'
  },
  {
    id: 'root-nuxt',
    source: 'meta-framework',
    target: 'nuxt',
    interpolation: 'curved'
  }
]
// - Build Tools
export const SKILL_BUILD_TOOL_EDGES: GraphEdge[] = [
  {
    id: 'root-build-tools',
    source: 'front-end',
    target: 'build-tools',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-vite',
    source: 'build-tools',
    target: 'vite',
    interpolation: 'curved'
  },
  {
    id: 'root-rsbuild',
    source: 'build-tools',
    target: 'rsbuild',
    interpolation: 'curved'
  }
]
// - Styling
export const SKILL_STYLING_EDGES: GraphEdge[] = [
  {
    id: 'root-styling',
    source: 'front-end',
    target: 'styling',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-tailwind',
    source: 'styling',
    target: 'tailwind',
    interpolation: 'curved'
  },
  {
    id: 'root-bootstrap',
    source: 'styling',
    target: 'bootstrap',
    interpolation: 'curved'
  }
]
// - UI Framework
export const SKILL_UI_FRAMEWORK_EDGES: GraphEdge[] = [
  {
    id: 'root-ui-framework',
    source: 'front-end',
    target: 'ui-framework',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-ant-d',
    source: 'ui-framework',
    target: 'ant-d',
    interpolation: 'curved'
  },
  {
    id: 'root-radix',
    source: 'ui-framework',
    target: 'radix',
    interpolation: 'curved'
  },
  {
    id: 'root-chakra',
    source: 'ui-framework',
    target: 'chakra',
    interpolation: 'curved'
  },
  {
    id: 'root-primereact',
    source: 'ui-framework',
    target: 'primereact',
    interpolation: 'curved'
  },
  {
    id: 'root-shadcn',
    source: 'ui-framework',
    target: 'shadcn',
    interpolation: 'curved'
  },
  {
    id: 'root-aceternity',
    source: 'ui-framework',
    target: 'aceternity',
    interpolation: 'curved'
  },
  {
    id: 'root-htmldocs',
    source: 'ui-framework',
    target: 'htmldocs',
    interpolation: 'curved'
  },
  {
    id: 'root-animateicons',
    source: 'ui-framework',
    target: 'animateicons',
    interpolation: 'curved'
  },
  {
    id: 'root-lucide',
    source: 'ui-framework',
    target: 'lucide',
    interpolation: 'curved'
  },
  {
    id: 'root-simpleicons',
    source: 'ui-framework',
    target: 'simpleicons',
    interpolation: 'curved'
  },
  {
    id: 'root-reactbits',
    source: 'ui-framework',
    target: 'reactbits',
    interpolation: 'curved'
  },
  {
    id: 'root-fontawesome',
    source: 'ui-framework',
    target: 'fontawesome',
    interpolation: 'curved'
  },
  {
    id: 'root-starwind',
    source: 'ui-framework',
    target: 'starwind',
    interpolation: 'curved'
  },
  {
    id: 'root-mui',
    source: 'ui-framework',
    target: 'mui',
    interpolation: 'curved'
  },
  {
    id: 'root-mantine',
    source: 'ui-framework',
    target: 'mantine',
    interpolation: 'curved'
  },
  {
    id: 'root-rsuite',
    source: 'ui-framework',
    target: 'rsuite',
    interpolation: 'curved'
  }
]
// - State
export const SKILL_STATE_EDGES: GraphEdge[] = [
  {
    id: 'root-state',
    source: 'front-end',
    target: 'state',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-zustand',
    source: 'state',
    target: 'zustand',
    interpolation: 'curved'
  },
  {
    id: 'root-jotai',
    source: 'state',
    target: 'jotai',
    interpolation: 'curved'
  },
  {
    id: 'root-nanostores',
    source: 'state',
    target: 'nanostores',
    interpolation: 'curved'
  },
  {
    id: 'root-redux-toolkit',
    source: 'state',
    target: 'redux-toolkit',
    interpolation: 'curved'
  }
]
// - Data
export const SKILL_DATA_EDGES: GraphEdge[] = [
  {
    id: 'root-data',
    source: 'front-end',
    target: 'data',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-tanstack',
    source: 'data',
    target: 'tanstack',
    interpolation: 'curved'
  }
]
// - Visualization
export const SKILL_VISUALIZATION_EDGES: GraphEdge[] = [
  {
    id: 'root-visualization',
    source: 'front-end',
    target: 'visualization',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-three.js',
    source: 'visualization',
    target: 'three.js',
    interpolation: 'curved'
  },
  {
    id: 'root-apexcharts',
    source: 'visualization',
    target: 'apexcharts',
    interpolation: 'curved'
  },
  {
    id: 'root-react-chartjs-2',
    source: 'visualization',
    target: 'react-chartjs-2',
    interpolation: 'curved'
  },
  {
    id: 'root-chartjs',
    source: 'visualization',
    target: 'chartjs',
    interpolation: 'curved'
  },
  {
    id: 'root-recharts',
    source: 'visualization',
    target: 'recharts',
    interpolation: 'curved'
  },
  {
    id: 'root-canvasjs',
    source: 'visualization',
    target: 'canvasjs',
    interpolation: 'curved'
  },
  {
    id: 'root-reagraph',
    source: 'visualization',
    target: 'reagraph',
    interpolation: 'curved'
  }
]
// - Main
export const SKILL_FRONT_END_EDGES: GraphEdge[] = [
  {
    id: 'root-front-end',
    source: 'group-software',
    target: 'front-end',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  ...SKILL_FRAMEWORK_EDGES,
  ...SKILL_BUILD_TOOL_EDGES,
  ...SKILL_STYLING_EDGES,
  ...SKILL_UI_FRAMEWORK_EDGES,
  ...SKILL_STATE_EDGES,
  ...SKILL_DATA_EDGES,
  ...SKILL_VISUALIZATION_EDGES
]
// ? ---------- Back End
export const SKILL_BACK_END_EDGES: GraphEdge[] = [
  {
    id: 'root-back-end',
    source: 'group-software',
    target: 'back-end',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-fast-api',
    source: 'back-end',
    target: 'fast-api',
    interpolation: 'curved'
  },
  {
    id: 'root-laraver',
    source: 'back-end',
    target: 'laraver',
    interpolation: 'curved'
  },
  {
    id: 'root-codeigniter',
    source: 'back-end',
    target: 'codeigniter',
    interpolation: 'curved'
  },
  {
    id: 'root-nodejs',
    source: 'back-end',
    target: 'nodejs',
    interpolation: 'curved'
  },
  {
    id: 'root-expressjs',
    source: 'back-end',
    target: 'expressjs',
    interpolation: 'curved'
  },
  {
    id: 'root-strapi',
    source: 'back-end',
    target: 'strapi',
    interpolation: 'curved'
  },
  {
    id: 'root-flask',
    source: 'back-end',
    target: 'flask',
    interpolation: 'curved'
  },
  {
    id: 'root-node-red',
    source: 'back-end',
    target: 'node-red',
    interpolation: 'curved'
  },
  {
    id: 'root-next-back-end',
    source: 'back-end',
    target: 'next',
    interpolation: 'curved'
  },
  {
    id: 'root-nuxt-back-end',
    source: 'back-end',
    target: 'nuxt',
    interpolation: 'curved'
  },
  {
    id: 'root-nestjs',
    source: 'back-end',
    target: 'nestjs',
    interpolation: 'curved'
  }
]
// ? ---------- Database
export const SKILL_DATABASE_EDGES: GraphEdge[] = [
  {
    id: 'root-database',
    source: 'group-software',
    target: 'database',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-mongodb',
    source: 'database',
    target: 'mongodb',
    interpolation: 'curved'
  },
  {
    id: 'root-supabase',
    source: 'database',
    target: 'supabase',
    interpolation: 'curved'
  },
  {
    id: 'root-firebase',
    source: 'database',
    target: 'firebase',
    interpolation: 'curved'
  },
  {
    id: 'root-pgadmin',
    source: 'database',
    target: 'pgadmin',
    interpolation: 'curved'
  },
  {
    id: 'root-my-sql',
    source: 'database',
    target: 'my-sql',
    interpolation: 'curved'
  },
  {
    id: 'root-microsoft-sql',
    source: 'database',
    target: 'microsoft-sql',
    interpolation: 'curved'
  }
]
// ? ---------- DevOps
export const SKILL_DEVOPS_EDGES: GraphEdge[] = [
  {
    id: 'root-devops',
    source: 'group-software',
    target: 'devops',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-git',
    source: 'devops',
    target: 'git',
    interpolation: 'curved'
  },
  {
    id: 'root-github',
    source: 'devops',
    target: 'github',
    interpolation: 'curved'
  },
  {
    id: 'root-vercel',
    source: 'devops',
    target: 'vercel',
    interpolation: 'curved'
  },
  {
    id: 'root-linux',
    source: 'devops',
    target: 'linux',
    interpolation: 'curved'
  },
  {
    id: 'root-docker',
    source: 'devops',
    target: 'docker',
    interpolation: 'curved'
  },
  {
    id: 'root-netlify',
    source: 'devops',
    target: 'netlify',
    interpolation: 'curved'
  }
]
// ---------- Main
export const SKILL_SOFTWARE_EDGES: GraphEdge[] = [
  {
    id: 'root-software',
    source: 'root-skills',
    target: 'group-software',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  ...SKILL_CODING_EDGES,
  ...SKILL_FRONT_END_EDGES,
  ...SKILL_BACK_END_EDGES,
  ...SKILL_DATABASE_EDGES,
  ...SKILL_DEVOPS_EDGES
]
// * -------------------- Hardware --------------------
export const SKILL_HARDWARE_EDGES: GraphEdge[] = [
  {
    id: 'root-hardware',
    source: 'root-skills',
    target: 'group-hardware',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-robotics',
    source: 'group-hardware',
    target: 'robotics',
    interpolation: 'curved'
  },
  // ? ---------- Sup Robotics ----------
  {
    id: 'root-humanoid',
    source: 'robotics',
    target: 'humanoid',
    interpolation: 'curved'
  },
  // ---------- Sup Humanoid ----------
  {
    id: 'root-soft-bank',
    source: 'humanoid',
    target: 'soft-bank',
    interpolation: 'curved'
  },
  {
    id: 'root-pepper',
    source: 'soft-bank',
    target: 'pepper',
    interpolation: 'curved'
  },
  // ----------
  {
    id: 'root-unitree',
    source: 'humanoid',
    target: 'unitree',
    interpolation: 'curved'
  },
  {
    id: 'root-g1',
    source: 'unitree',
    target: 'g1',
    interpolation: 'curved'
  },
  // ----------
  {
    id: 'root-ub-tech',
    source: 'humanoid',
    target: 'ub-tech',
    interpolation: 'curved'
  },
  {
    id: 'root-walker-s2',
    source: 'ub-tech',
    target: 'walker-s2',
    interpolation: 'curved'
  },
  {
    id: 'root-cruzr-1y',
    source: 'ub-tech',
    target: 'cruzr-1y',
    interpolation: 'curved'
  },
  // ----------
  {
    id: 'root-x-humanoid',
    source: 'humanoid',
    target: 'x-humanoid',
    interpolation: 'curved'
  },
  {
    id: 'root-tien-kung-3.0',
    source: 'x-humanoid',
    target: 'tien-kung-3.0',
    interpolation: 'curved'
  },
  // --------------------
  {
    id: 'root-robot-arm',
    source: 'robotics',
    target: 'robot-arm',
    interpolation: 'curved'
  },
  // ---------- Sup Robot Arm ----------
  {
    id: 'root-abb',
    source: 'robot-arm',
    target: 'abb',
    interpolation: 'curved'
  },
  {
    id: 'root-kuka',
    source: 'robot-arm',
    target: 'kuka',
    interpolation: 'curved'
  },
  // ? --------------------
  {
    id: 'root-industrial',
    source: 'group-hardware',
    target: 'industrial',
    interpolation: 'curved'
  },
  {
    id: 'root-iiot',
    source: 'group-hardware',
    target: 'iiot',
    interpolation: 'curved'
  }
]
export const SKILL_ENGINEERING_EDGES: GraphEdge[] = [
  {
    id: 'root-engineering',
    source: 'root-skills',
    target: 'group-engineering',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-mechanical',
    source: 'group-engineering',
    target: 'mechanical',
    interpolation: 'curved'
  },
  {
    id: 'root-electrical',
    source: 'group-engineering',
    target: 'electrical',
    interpolation: 'curved'
  },
  {
    id: 'root-automation',
    source: 'group-engineering',
    target: 'automation',
    interpolation: 'curved'
  }
]
export const SKILL_DESIGN_EDGES: GraphEdge[] = [
  {
    id: 'root-design',
    source: 'root-skills',
    target: 'group-design',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-ux-ui',
    source: 'group-design',
    target: 'ux-ui',
    interpolation: 'curved'
  },
  // ---------- Sup UX / UI ----------
  {
    id: 'root-figma',
    source: 'ux-ui',
    target: 'figma',
    interpolation: 'curved'
  },
  {
    id: 'root-framer',
    source: 'ux-ui',
    target: 'framer',
    interpolation: 'curved'
  },
  // --------------------
  {
    id: 'root-3d-design',
    source: 'group-design',
    target: '3d-design',
    interpolation: 'curved'
  },
  // ---------- Sup UX / UI ----------
  {
    id: 'root-solidworks',
    source: '3d-design',
    target: 'solidworks',
    interpolation: 'curved'
  },
  {
    id: 'root-blender',
    source: '3d-design',
    target: 'blender',
    interpolation: 'curved'
  },
  // --------------------
  {
    id: 'root-system-design',
    source: 'group-design',
    target: 'system-design',
    interpolation: 'curved'
  },
  // ---------- Sup System Design ----------
  {
    id: 'root-excalidraw',
    source: 'system-design',
    target: 'excalidraw',
    interpolation: 'curved'
  },
  {
    id: 'root-tldraw',
    source: 'system-design',
    target: 'tldraw',
    interpolation: 'curved'
  },
  {
    id: 'root-lucid',
    source: 'system-design',
    target: 'lucid',
    interpolation: 'curved'
  },
  {
    id: 'root-mermaid',
    source: 'system-design',
    target: 'mermaid',
    interpolation: 'curved'
  },
  {
    id: 'root-icepanel',
    source: 'system-design',
    target: 'icepanel',
    interpolation: 'curved'
  },
  {
    id: 'root-dbdiagram',
    source: 'system-design',
    target: 'dbdiagram',
    interpolation: 'curved'
  },
  {
    id: 'root-chartdb',
    source: 'system-design',
    target: 'chartdb',
    interpolation: 'curved'
  },
  {
    id: 'root-jetbrains',
    source: 'system-design',
    target: 'jetbrains',
    interpolation: 'curved'
  }
  // --------------------
]
export const SKILL_LANGUAGE_EDGES: GraphEdge[] = [
  {
    id: 'root-languages',
    source: 'root-skills',
    target: 'group-languages',
    interpolation: 'curved'
  },
  // * ---------- Sup ----------
  {
    id: 'root-th',
    source: 'group-languages',
    target: 'thai',
    interpolation: 'curved'
  },
  {
    id: 'root-chinese',
    source: 'group-languages',
    target: 'chinese',
    interpolation: 'curved'
  },
  {
    id: 'root-english',
    source: 'group-languages',
    target: 'english',
    interpolation: 'curved'
  }
]
export const SKILL_TOOL_EDGES: GraphEdge[] = [
  {
    id: 'root-tools',
    source: 'root-skills',
    target: 'group-tools',
    interpolation: 'curved'
  }
  // * ---------- Sup ----------
]

// ! -------------------- Cross Skill Relations --------------------
export const SKILL_RELATION_EDGES: GraphEdge[] = [
  {
    id: 'relation-html-css',
    source: 'html',
    target: 'css',
    interpolation: 'curved'
  },
  {
    id: 'relation-html-javascript',
    source: 'html',
    target: 'javascript',
    interpolation: 'curved'
  },
  {
    id: 'relation-html-htmldocs',
    source: 'html',
    target: 'htmldocs',
    interpolation: 'curved'
  },
  {
    id: 'relation-css-scss',
    source: 'css',
    target: 'scss',
    interpolation: 'curved'
  },
  {
    id: 'relation-css-tailwind',
    source: 'css',
    target: 'tailwind',
    interpolation: 'curved'
  },
  {
    id: 'relation-css-bootstrap',
    source: 'css',
    target: 'bootstrap',
    interpolation: 'curved'
  },
  {
    id: 'relation-css-chakra',
    source: 'css',
    target: 'chakra',
    interpolation: 'curved'
  },
  {
    id: 'relation-javascript-typescript',
    source: 'javascript',
    target: 'typescript',
    interpolation: 'curved'
  },
  {
    id: 'relation-javascript-react',
    source: 'javascript',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-react',
    source: 'typescript',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-angular',
    source: 'typescript',
    target: 'angular',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-vue',
    source: 'typescript',
    target: 'vue',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-next',
    source: 'typescript',
    target: 'next',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-vite',
    source: 'typescript',
    target: 'vite',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-rsbuild',
    source: 'typescript',
    target: 'rsbuild',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-next',
    source: 'react',
    target: 'next',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-vite',
    source: 'react',
    target: 'vite',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-rsbuild',
    source: 'react',
    target: 'rsbuild',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-chakra',
    source: 'react',
    target: 'chakra',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-ant-d',
    source: 'react',
    target: 'ant-d',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-radix',
    source: 'react',
    target: 'radix',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-primereact',
    source: 'react',
    target: 'primereact',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-shadcn',
    source: 'react',
    target: 'shadcn',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-aceternity',
    source: 'react',
    target: 'aceternity',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-reactbits',
    source: 'react',
    target: 'reactbits',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-mui',
    source: 'react',
    target: 'mui',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-mantine',
    source: 'react',
    target: 'mantine',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-rsuite',
    source: 'react',
    target: 'rsuite',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-zustand',
    source: 'react',
    target: 'zustand',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-jotai',
    source: 'react',
    target: 'jotai',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-redux-toolkit',
    source: 'react',
    target: 'redux-toolkit',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-tanstack',
    source: 'react',
    target: 'tanstack',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-reagraph',
    source: 'react',
    target: 'reagraph',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-recharts',
    source: 'react',
    target: 'recharts',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-react-chartjs-2',
    source: 'react',
    target: 'react-chartjs-2',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-three.js',
    source: 'react',
    target: 'three.js',
    interpolation: 'curved'
  },
  {
    id: 'relation-vue-nuxt',
    source: 'vue',
    target: 'nuxt',
    interpolation: 'curved'
  },
  {
    id: 'relation-next-tailwind',
    source: 'next',
    target: 'tailwind',
    interpolation: 'curved'
  },
  {
    id: 'relation-next-chakra',
    source: 'next',
    target: 'chakra',
    interpolation: 'curved'
  },
  {
    id: 'relation-next-shadcn',
    source: 'next',
    target: 'shadcn',
    interpolation: 'curved'
  },
  {
    id: 'relation-next-radix',
    source: 'next',
    target: 'radix',
    interpolation: 'curved'
  },
  {
    id: 'relation-next-recharts',
    source: 'next',
    target: 'recharts',
    interpolation: 'curved'
  },
  {
    id: 'relation-next-zustand',
    source: 'next',
    target: 'zustand',
    interpolation: 'curved'
  },
  {
    id: 'relation-vite-react',
    source: 'vite',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-rsbuild-react',
    source: 'rsbuild',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-vite-vue',
    source: 'vite',
    target: 'vue',
    interpolation: 'curved'
  },
  {
    id: 'relation-rsbuild-vue',
    source: 'rsbuild',
    target: 'vue',
    interpolation: 'curved'
  },
  {
    id: 'relation-vite-typescript',
    source: 'vite',
    target: 'typescript',
    interpolation: 'curved'
  },
  {
    id: 'relation-rsbuild-typescript',
    source: 'rsbuild',
    target: 'typescript',
    interpolation: 'curved'
  },
  {
    id: 'relation-tailwind-shadcn',
    source: 'tailwind',
    target: 'shadcn',
    interpolation: 'curved'
  },
  {
    id: 'relation-tailwind-aceternity',
    source: 'tailwind',
    target: 'aceternity',
    interpolation: 'curved'
  },
  {
    id: 'relation-tailwind-reactbits',
    source: 'tailwind',
    target: 'reactbits',
    interpolation: 'curved'
  },
  {
    id: 'relation-tailwind-starwind',
    source: 'tailwind',
    target: 'starwind',
    interpolation: 'curved'
  },
  {
    id: 'relation-tailwind-next',
    source: 'tailwind',
    target: 'next',
    interpolation: 'curved'
  },
  {
    id: 'relation-scss-bootstrap',
    source: 'scss',
    target: 'bootstrap',
    interpolation: 'curved'
  },
  {
    id: 'relation-radix-shadcn',
    source: 'radix',
    target: 'shadcn',
    interpolation: 'curved'
  },
  {
    id: 'relation-radix-aceternity',
    source: 'radix',
    target: 'aceternity',
    interpolation: 'curved'
  },
  {
    id: 'relation-lucide-shadcn',
    source: 'lucide',
    target: 'shadcn',
    interpolation: 'curved'
  },
  {
    id: 'relation-lucide-aceternity',
    source: 'lucide',
    target: 'aceternity',
    interpolation: 'curved'
  },
  {
    id: 'relation-lucide-reactbits',
    source: 'lucide',
    target: 'reactbits',
    interpolation: 'curved'
  },
  {
    id: 'relation-simpleicons-react',
    source: 'simpleicons',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-fontawesome-react',
    source: 'fontawesome',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-animateicons-react',
    source: 'animateicons',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-chartjs-react-chartjs-2',
    source: 'chartjs',
    target: 'react-chartjs-2',
    interpolation: 'curved'
  },
  {
    id: 'relation-react-chartjs-2-react',
    source: 'react-chartjs-2',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-recharts-react',
    source: 'recharts',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-apexcharts-react',
    source: 'apexcharts',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-canvasjs-react',
    source: 'canvasjs',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-three.js-react',
    source: 'three.js',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-reagraph-react',
    source: 'reagraph',
    target: 'react',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-zustand',
    source: 'typescript',
    target: 'zustand',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-jotai',
    source: 'typescript',
    target: 'jotai',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-redux-toolkit',
    source: 'typescript',
    target: 'redux-toolkit',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-tanstack',
    source: 'typescript',
    target: 'tanstack',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-recharts',
    source: 'typescript',
    target: 'recharts',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-react-chartjs-2',
    source: 'typescript',
    target: 'react-chartjs-2',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-three.js',
    source: 'typescript',
    target: 'three.js',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-reagraph',
    source: 'typescript',
    target: 'reagraph',
    interpolation: 'curved'
  },
  {
    id: 'relation-javascript-vue',
    source: 'javascript',
    target: 'vue',
    interpolation: 'curved'
  },
  {
    id: 'relation-javascript-angular',
    source: 'javascript',
    target: 'angular',
    interpolation: 'curved'
  },
  {
    id: 'relation-javascript-vite',
    source: 'javascript',
    target: 'vite',
    interpolation: 'curved'
  },
  {
    id: 'relation-javascript-rsbuild',
    source: 'javascript',
    target: 'rsbuild',
    interpolation: 'curved'
  },
  {
    id: 'relation-sql-database',
    source: 'sql',
    target: 'database',
    interpolation: 'curved'
  },
  {
    id: 'relation-python-ai-models',
    source: 'python',
    target: 'ai-models',
    interpolation: 'curved'
  },
  {
    id: 'relation-python-speech',
    source: 'python',
    target: 'speech',
    interpolation: 'curved'
  },
  {
    id: 'relation-c-robotics',
    source: 'c',
    target: 'robotics',
    interpolation: 'curved'
  },
  {
    id: 'relation-rust-robotics',
    source: 'rust',
    target: 'robotics',
    interpolation: 'curved'
  },
  {
    id: 'relation-go-back-end',
    source: 'go',
    target: 'back-end',
    interpolation: 'curved'
  },
  {
    id: 'relation-php-back-end',
    source: 'php',
    target: 'back-end',
    interpolation: 'curved'
  },
  {
    id: 'relation-javascript-back-end',
    source: 'javascript',
    target: 'back-end',
    interpolation: 'curved'
  },
  {
    id: 'relation-typescript-back-end',
    source: 'typescript',
    target: 'back-end',
    interpolation: 'curved'
  },
  {
    id: 'relation-python-back-end',
    source: 'python',
    target: 'back-end',
    interpolation: 'curved'
  },
  {
    id: 'relation-automation-robotics',
    source: 'automation',
    target: 'robotics',
    interpolation: 'curved'
  },
  {
    id: 'relation-electrical-robotics',
    source: 'electrical',
    target: 'robotics',
    interpolation: 'curved'
  },
  {
    id: 'relation-mechanical-robot-arm',
    source: 'mechanical',
    target: 'robot-arm',
    interpolation: 'curved'
  },
  {
    id: 'relation-robotics-industrial',
    source: 'robotics',
    target: 'industrial',
    interpolation: 'curved'
  },
  {
    id: 'relation-robotics-iiot',
    source: 'robotics',
    target: 'iiot',
    interpolation: 'curved'
  },
  {
    id: 'relation-industrial-iiot',
    source: 'industrial',
    target: 'iiot',
    interpolation: 'curved'
  },
  {
    id: 'relation-system-design-front-end',
    source: 'system-design',
    target: 'front-end',
    interpolation: 'curved'
  },
  {
    id: 'relation-system-design-back-end',
    source: 'system-design',
    target: 'back-end',
    interpolation: 'curved'
  },
  {
    id: 'relation-system-design-database',
    source: 'system-design',
    target: 'database',
    interpolation: 'curved'
  },
  {
    id: 'relation-ux-ui-front-end',
    source: 'ux-ui',
    target: 'front-end',
    interpolation: 'curved'
  },
  {
    id: 'relation-ux-ui-system-design',
    source: 'ux-ui',
    target: 'system-design',
    interpolation: 'curved'
  },
  {
    id: 'relation-markdown-next',
    source: 'markdown',
    target: 'next',
    interpolation: 'curved'
  },
  {
    id: 'relation-english-ai-models',
    source: 'english',
    target: 'ai-models',
    interpolation: 'curved'
  },
  {
    id: 'relation-chinese-ai-models',
    source: 'chinese',
    target: 'ai-models',
    interpolation: 'curved'
  },
  {
    id: 'relation-thai-speech',
    source: 'thai',
    target: 'speech',
    interpolation: 'curved'
  }
]

// ! -------------------- Export --------------------
export const SKILL_NODES: GraphNode[] = [
  {
    id: 'root-skills',
    label: 'Skills',
    size: NODE_SIZES[0],
    icon: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1789370006/root_ait40s.png'
  },
  ...SKILL_AI_NODES,
  ...SKILL_SOFTWARE_NODES,
  ...SKILL_HARDWARE_NODES,
  ...SKILL_ENGINEERING_NODES,
  ...SKILL_DESIGN_NODES,
  ...SKILL_LANGUAGE_NODES,
  ...SKILL_TOOL_NODES
]

export const SKILL_EDGES: GraphEdge[] = [
  ...SKILL_AI_EDGES,
  ...SKILL_SOFTWARE_EDGES,
  ...SKILL_HARDWARE_EDGES,
  ...SKILL_ENGINEERING_EDGES,
  ...SKILL_DESIGN_EDGES,
  ...SKILL_LANGUAGE_EDGES,
  ...SKILL_TOOL_EDGES,
  ...SKILL_RELATION_EDGES
]
