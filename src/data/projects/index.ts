import { TProject } from '@/types'
import { ColorGuessingGameProject } from './color-guessing-game'
import { KeyCodesProject } from './key-codes'
import { OnlineFoodOrderingProject } from './online-food-ordering'
import { PokedexProject } from './pokedex'
import { SaraburiSouvenirsProject } from './saraburi-souvenirs'
import { SpeedDroneExpressProject } from './speed-drone-express'
import { TicTacToeProject } from './tic-tac-toe'
import { WarelitProject } from './warelit'

export const PROJECT_LIST: TProject[] = [
  {
    category: 'Robotics & Automation',
    title: 'AR Robot Studio',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797069036/ar-robot-studio_p41eds.webp',
    description: '',
    lock: true
  },
  {
    category: 'Robotics & Automation',
    title: 'Walker S2 Controller Stystem',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797068750/Walker-S2-Controller-Stystem_zghl8h.webp',
    description: '',
    lock: true
  },
  WarelitProject as TProject,
  {
    category: 'Web Development',
    title: 'GreenRead',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797068747/GreenRead_m89sak.webp',
    description:
      'A data analytics and forecasting platform for golf course managers, designed to assist with decision-making regarding pricing, tee-off slots, and workforce allocation. The system ingests eight different operational reports and consolidates them into a single, unified dataset.',
    lock: true
  },
  {
    category: 'AI Personality Assessment',
    title: 'iEnnea AI',
    src: '/images/projects/iennea-ai/home.webp',
    description:
      'An AI-powered personality assessment experience presented through a clean and accessible interface.',
    lock: true
  },
  SaraburiSouvenirsProject as TProject,
  {
    category: 'Management System',
    title: 'PTMS | Part Tag Management System',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797064254/login_tvdsew.webp',
    description:
      'A management system focused on organizing and tracking part-tag information.',
    lock: true
  },
  {
    category: 'Management System',
    title: 'EWCS | EcoPower WTE Control System',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797097629/EcoPower_WTE_Control_System_l5mh9j.webp',
    description:
      'A management system focused on organizing and tracking part-tag information.',
    lock: true
  },

  // SNC

  {
    category: 'Robotics & Automation',
    title: 'SNC Humanoid Project',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797069660/snc-humanoid_ysgz2z.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'PPS | Production Planning System',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797095762/Production_Planning_System_hnbyxm.webp',
    description: 'B12',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'iHMS | Hermes Management System',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797095751/Hermes_Management_System_yfgubb.webp',
    description: 'Hermes',
    lock: true
  },
  {
    category: 'Industrial Solutions',
    title: 'MES | Manufacturing Execution System',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797069959/manufacturing-sxecution-system_przwbx.webp',
    description: 'B8',
    lock: true
  },
  {
    category: 'Artificial Intelligence',
    title: 'SNC LLM',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797095774/SNC_LLM_hnxsbw.webp',
    description: '',
    lock: true
  },
  {
    category: 'Robotics & Automation',
    title: 'Pepper',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797239309/no-information_found-yet._zsqrra.webp',
    description:
      'https://github.com/snc-iiot/Pepper-Control/blob/front-end/v.2.01/src/pages/home.tsx',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'iBAG | Bag Tag System (Hermes Golf Club)',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797095737/Bag_Tag_System_rwvcvx.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'ระบบ Monitor คุณภาพดิน (Soil Quality)',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797095790/Soil_Quality_pztye7.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'Durian Garden Management System 4.0',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797095746/Durian_Garden_Management_System_4.0_bnpvzr.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'iDEM | Demeter Export Management',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797095741/Demeter_Export_Management_cthkfp.webp',
    description: '',
    lock: true
  },
  {
    category: 'Industrial Solutions',
    title: 'iDPS | Digital Painting Systems',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797239309/no-information_found-yet._zsqrra.webp',
    description: 'B17',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'iNPS | Name Plate Systems',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797097677/Name_Plate_Systems_r7poma.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'iMRSD | Meeting Room Schedule Display',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797239309/no-information_found-yet._zsqrra.webp',
    description: 'https://snc-services.sncformer.com/imrsd/',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'Company Profile 99 IS',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797239309/no-information_found-yet._zsqrra.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'Services Desk',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797239309/no-information_found-yet._zsqrra.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'iCoDE | Project Management System (ISO) ',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797239309/no-information_found-yet._zsqrra.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'SAITARN Coffee Table',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797095766/SAITARN_Coffee_Table_m5nlxs.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'iSAS | Supplier Audit System',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797095796/Supplier_Audit_System_y5fyul.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'iPMS | Project Management System',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797097660/Project_Management_System_xcmara.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'iSOW | Snc One Way',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797095778/SNC_One_Way_huli7p.webp',
    description: '',
    lock: true
  },
  {
    category: 'Web Development',
    title: 'iLMS | Locker Management System',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797095755/Locker_Management_System_klj1ej.webp',
    description: '',
    lock: true
  },
  {
    category: 'Industrial Solutions',
    title: 'iPSS | Power supply system',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797097634/Power_supply_system_uarmks.webp',
    description: 'B8, B12, B17, B18',
    lock: true
  },

  SpeedDroneExpressProject as TProject,
  ColorGuessingGameProject as TProject,
  KeyCodesProject as TProject,
  TicTacToeProject as TProject,
  PokedexProject as TProject,
  OnlineFoodOrderingProject as TProject,
  {
    category: 'IoT & Smart Monitoring',
    title: 'ระบบตรวจจับควันภายในโรงจอดรถ',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797239309/no-information_found-yet._zsqrra.webp',
    description:
      'An IoT-based smoke detection system for parking garages, featuring real-time monitoring and a web dashboard for displaying sensor data, system status, and potential fire hazards.',
    lock: true
  },
  {
    category: 'Robotics & Automation',
    title: 'ชุดฝึกความรู้การควบคุมแขนกลเบื้องต้น',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797239309/no-information_found-yet._zsqrra.webp',
    description:
      'An educational training kit designed to teach fundamental robotic arm control concepts through hands-on learning and practical exercises.',
    lock: true
  },
  {
    category: 'IoT & Embedded Systems',
    title: 'เครื่องวัดส่วนสูงไร้สัมผัส',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797239309/no-information_found-yet._zsqrra.webp',
    description:
      'A contactless height measurement device designed to provide convenient and accurate height measurements using sensor-based technology.',
    lock: true
  },
  {
    category: 'Embedded Systems & Automation',
    title: 'เครื่องจำหน่ายน้ำยาซักผ้าหยอดเหรียญ',
    src: 'https://res.cloudinary.com/dqj0esw62/image/upload/v1797239309/no-information_found-yet._zsqrra.webp',
    description:
      'A coin-operated detergent dispensing machine designed to automate product dispensing and provide a convenient self-service experience.',
    lock: true
  }
]
