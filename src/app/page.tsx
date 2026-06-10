'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft, Menu, X,
  Zap, Target, Users, ArrowRight, Star, Clock,
  BookOpen, Rocket, Terminal, Cpu, Lock, Globe,
  Database, Layers, TrendingUp, Plus, Trash2,
  Filter, SortAsc, XCircle, Sparkles, Map,
  CheckCircle2, Circle, ChevronDown, Milestone
} from 'lucide-react'
import { useState, useEffect, useMemo, useCallback } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faShieldHalved,
  faCode,
  faBrain,
  faChartLine,
  faCloud,
  faMobileScreen,
  faWifi,
  faLink,
  faCodeBranch,
  faMicrochip,
  faRobot,
  faDatabase,
  faBug,
  faServer,
  faPalette,
  faGamepad,
  faWandMagicSparkles,
  faGears,
  faSitemap,
  faCubes,
  faVial,
} from '@fortawesome/free-solid-svg-icons'
import {
  faReact,
  faPython,
  faAws,
  faDocker,
  faEthereum,
} from '@fortawesome/free-brands-svg-icons'

/* ──────────────────────────────────────────────
   1. FontAwesome Icon Map
   ────────────────────────────────────────────── */
const iconMap: Record<string, any> = {
  faShieldHalved,
  faCode,
  faBrain,
  faChartLine,
  faCloud,
  faMobileScreen,
  faWifi,
  faLink,
  faCodeBranch,
  faMicrochip,
  faRobot,
  faDatabase,
  faBug,
  faServer,
  faPalette,
  faGamepad,
  faWandMagicSparkles,
  faGears,
  faSitemap,
  faCubes,
  faVial,
  faReact,
  faPython,
  faAws,
  faDocker,
  faEthereum,
}

/* ──────────────────────────────────────────────
   2. Color Theme Map
   ────────────────────────────────────────────── */
interface ColorTheme {
  accent: string
  gradient: string
  glowShadow: string
  tagBg: string
  hoverBorder: string
  btnBg: string
  btnText: string
  btnBorder: string
  btnHoverBg: string
  btnHoverBorder: string
  btnGlow: string
  neonHex: string
  neonRgb: string
}

const colorThemes: Record<string, ColorTheme> = {
  neonBlue: {
    accent: 'text-neon-blue',
    gradient: 'from-neon-blue to-cyan-400',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(0,212,255,0.3)]',
    tagBg: 'bg-neon-blue/10',
    hoverBorder: 'group-hover:border-neon-blue/30',
    btnBg: 'bg-neon-blue/10',
    btnText: 'text-neon-blue',
    btnBorder: 'border-neon-blue/20',
    btnHoverBg: 'hover:bg-neon-blue/20',
    btnHoverBorder: 'hover:border-neon-blue/40',
    btnGlow: 'hover:glow-blue',
    neonHex: '#00d4ff',
    neonRgb: '0,212,255',
  },
  neonPurple: {
    accent: 'text-neon-purple',
    gradient: 'from-neon-purple to-purple-400',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(180,74,255,0.3)]',
    tagBg: 'bg-neon-purple/10',
    hoverBorder: 'group-hover:border-neon-purple/30',
    btnBg: 'bg-neon-purple/10',
    btnText: 'text-neon-purple',
    btnBorder: 'border-neon-purple/20',
    btnHoverBg: 'hover:bg-neon-purple/20',
    btnHoverBorder: 'hover:border-neon-purple/40',
    btnGlow: 'hover:glow-purple',
    neonHex: '#b44aff',
    neonRgb: '180,74,255',
  },
  neonGreen: {
    accent: 'text-neon-green',
    gradient: 'from-neon-green to-emerald-400',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(0,255,136,0.3)]',
    tagBg: 'bg-neon-green/10',
    hoverBorder: 'group-hover:border-neon-green/30',
    btnBg: 'bg-neon-green/10',
    btnText: 'text-neon-green',
    btnBorder: 'border-neon-green/20',
    btnHoverBg: 'hover:bg-neon-green/20',
    btnHoverBorder: 'hover:border-neon-green/40',
    btnGlow: '',
    neonHex: '#00ff88',
    neonRgb: '0,255,136',
  },
  neonRed: {
    accent: 'text-neon-red',
    gradient: 'from-red-500 to-neon-red',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(255,51,85,0.3)]',
    tagBg: 'bg-neon-red/10',
    hoverBorder: 'group-hover:border-neon-red/30',
    btnBg: 'bg-neon-red/10',
    btnText: 'text-neon-red',
    btnBorder: 'border-neon-red/20',
    btnHoverBg: 'hover:bg-neon-red/20',
    btnHoverBorder: 'hover:border-neon-red/40',
    btnGlow: '',
    neonHex: '#ff3355',
    neonRgb: '255,51,85',
  },
  neonOrange: {
    accent: 'text-neon-orange',
    gradient: 'from-neon-orange to-orange-400',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(255,107,43,0.3)]',
    tagBg: 'bg-neon-orange/10',
    hoverBorder: 'group-hover:border-neon-orange/30',
    btnBg: 'bg-neon-orange/10',
    btnText: 'text-neon-orange',
    btnBorder: 'border-neon-orange/20',
    btnHoverBg: 'hover:bg-neon-orange/20',
    btnHoverBorder: 'hover:border-neon-orange/40',
    btnGlow: '',
    neonHex: '#ff6b2b',
    neonRgb: '255,107,43',
  },
  neonPink: {
    accent: 'text-neon-pink',
    gradient: 'from-neon-pink to-pink-400',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(255,45,149,0.3)]',
    tagBg: 'bg-neon-pink/10',
    hoverBorder: 'group-hover:border-neon-pink/30',
    btnBg: 'bg-neon-pink/10',
    btnText: 'text-neon-pink',
    btnBorder: 'border-neon-pink/20',
    btnHoverBg: 'hover:bg-neon-pink/20',
    btnHoverBorder: 'hover:border-neon-pink/40',
    btnGlow: '',
    neonHex: '#ff2d95',
    neonRgb: '255,45,149',
  },
  neonYellow: {
    accent: 'text-neon-yellow',
    gradient: 'from-neon-yellow to-yellow-400',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(255,225,86,0.3)]',
    tagBg: 'bg-neon-yellow/10',
    hoverBorder: 'group-hover:border-neon-yellow/30',
    btnBg: 'bg-neon-yellow/10',
    btnText: 'text-neon-yellow',
    btnBorder: 'border-neon-yellow/20',
    btnHoverBg: 'hover:bg-neon-yellow/20',
    btnHoverBorder: 'hover:border-neon-yellow/40',
    btnGlow: '',
    neonHex: '#ffe156',
    neonRgb: '255,225,86',
  },
}

/* ──────────────────────────────────────────────
   3. Field Data Interface (JSON Schema)
   ────────────────────────────────────────────── */
interface RoadmapStep {
  step: number
  title: string
  description: string
  topics: string[]
}

interface FieldData {
  id: number
  title: string
  description: string
  difficulty_level: number
  difficulty_label: string
  icon: string
  color_theme: string
  students: string
  duration: string
  modules: number
  tag: string
  roadmap: RoadmapStep[]
}

/* ──────────────────────────────────────────────
   4. fieldsData — 15 Comprehensive Fields
   ────────────────────────────────────────────── */
const initialFieldsData: FieldData[] = [
  {
    id: 1,
    title: 'تطوير واجهات الويب',
    description: 'إتقان بناء واجهات مستخدم حديثة وتفاعلية باستخدام أحدث تقنيات الـ Front-end من HTML/CSS إلى React و Next.js مع أفضل الممارسات.',
    difficulty_level: 5,
    difficulty_label: 'متوسط',
    icon: 'faPalette',
    color_theme: 'neonBlue',
    students: '12.3K',
    duration: '7 أشهر',
    modules: 72,
    tag: 'Front-end',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات الويب',
        description: 'تأسيس قوي في HTML5 و CSS3 وفهم بنية صفحات الويب والدلالات Semantic.',
        topics: ['HTML5 & Semantic Markup', 'CSS3 Fundamentals', 'Browser DevTools', 'Accessibility (a11y)'],
      },
      {
        step: 2,
        title: 'CSS المتقدم والتخطيط',
        description: 'إتقان Flexbox و Grid والتصميم المتجاوب والـ Animations والحركات.',
        topics: ['Flexbox & CSS Grid', 'Responsive Design', 'CSS Animations & Transitions', 'CSS Variables & Custom Properties'],
      },
      {
        step: 3,
        title: 'JavaScript العميق',
        description: 'فهم عميق لـ JS من الأساسيات إلى الـ Async والموديولات والـ DOM.',
        topics: ['ES6+ Features', 'DOM Manipulation & Events', 'Async/Await & Promises', 'Modules & Bundling'],
      },
      {
        step: 4,
        title: 'React الأساسي',
        description: 'بناء مكونات React وإدارة الحالة المحلية والـ Hooks الأساسية.',
        topics: ['JSX & Components', 'useState & useEffect', 'Props & Component Composition', 'Conditional Rendering & Lists'],
      },
      {
        step: 5,
        title: 'React المتقدم',
        description: 'إدارة الحالة المعقدة والـ Custom Hooks وتحسين الأداء.',
        topics: ['useReducer & useContext', 'Custom Hooks', 'React.memo & useMemo', 'Zustand / Redux Toolkit'],
      },
      {
        step: 6,
        title: 'Next.js والتقديم',
        description: 'بناء تطبيقات SSR/SSG مع Next.js والـ App Router والتحسين.',
        topics: ['App Router & Layouts', 'SSR / SSG / ISR', 'API Routes & Server Actions', 'Image & Font Optimization'],
      },
      {
        step: 7,
        title: 'الاختبار والنشر',
        description: 'كتابة الاختبارات وإعداد CI/CD ونشر التطبيقات ومراقبة الأداء.',
        topics: ['Jest & React Testing Library', 'Cypress E2E Tests', 'Vercel / AWS Deployment', 'Lighthouse & Performance Audit'],
      },
    ],
  },
  {
    id: 2,
    title: 'تطوير خوادم الويب',
    description: 'بناء خوادم و APIs قوية وقابلة للتوسع باستخدام Node.js أو Python مع قواعد البيانات والخدمات السحابية.',
    difficulty_level: 6,
    difficulty_label: 'متوسط-متقدم',
    icon: 'faServer',
    color_theme: 'neonOrange',
    students: '9.5K',
    duration: '8 أشهر',
    modules: 84,
    tag: 'Back-end',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات البرمجة',
        description: 'اختر مسارك: Node.js أو Python وتعلم الأساسيات الصلبة.',
        topics: ['Node.js / Python Basics', 'Data Structures & Algorithms', 'Package Managers (npm/pip)', 'CLI & Scripting'],
      },
      {
        step: 2,
        title: 'قواعد البيانات',
        description: 'إتقان SQL و NoSQL ونمذجة البيانات والعلاقات.',
        topics: ['PostgreSQL & MySQL', 'MongoDB & Document DBs', 'ORMs (Prisma / SQLAlchemy)', 'Database Design & Normalization'],
      },
      {
        step: 3,
        title: 'تصميم REST APIs',
        description: 'بناء APIs احترافية مع توثيق ورسائل خطأ واضحة.',
        topics: ['REST Principles & Best Practices', 'Express.js / FastAPI', 'Input Validation & Error Handling', 'Swagger / OpenAPI Documentation'],
      },
      {
        step: 4,
        title: 'المصادقة والتفويض',
        description: 'تأمين الـ APIs مع JWT و OAuth وإدارة الصلاحيات.',
        topics: ['JWT & Session Management', 'OAuth 2.0 & Social Login', 'Role-Based Access Control', 'Password Hashing & Security'],
      },
      {
        step: 5,
        title: 'التخزين المؤقت والطوابير',
        description: 'تحسين الأداء مع Redis و Message Queues.',
        topics: ['Redis Caching Strategies', 'Message Queues (RabbitMQ / Bull)', 'Rate Limiting & Throttling', 'WebSocket & Real-time'],
      },
      {
        step: 6,
        title: 'الخدمات المصغرة والحاويات',
        description: 'بناء معمارية Microservices مع Docker و Kubernetes.',
        topics: ['Docker & Containerization', 'Kubernetes Basics', 'Microservices Patterns', 'gRPC & Event-Driven Architecture'],
      },
      {
        step: 7,
        title: 'CI/CD والمراقبة',
        description: 'أتمتة النشر ومراقبة الخوادم والتنبيهات.',
        topics: ['GitHub Actions / GitLab CI', 'Logging & Monitoring (Grafana)', 'Auto-scaling & Load Balancing', 'Incident Response & On-call'],
      },
    ],
  },
  {
    id: 3,
    title: 'تطوير الويب المتكامل',
    description: 'الجمع بين Front-end و Back-end لبناء تطبيقات ويب كاملة من الصفر حتى الإنتاج مع فهم شامل للبنية التحتية.',
    difficulty_level: 7,
    difficulty_label: 'متقدم',
    icon: 'faCodeBranch',
    color_theme: 'neonPurple',
    students: '7.8K',
    duration: '10 أشهر',
    modules: 96,
    tag: 'Full-Stack',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات الويب الشاملة',
        description: 'تأسيس قوي في كل من Front-end و Back-end مع فهم HTTP والويب.',
        topics: ['HTML/CSS/JS Deep Dive', 'HTTP Protocol & REST', 'Git & Version Control', 'Command Line Mastery'],
      },
      {
        step: 2,
        title: 'أطر عمل الواجهة',
        description: 'إتقان React مع إدارة الحالة والتوجيه.',
        topics: ['React + TypeScript', 'State Management (Zustand)', 'Client-side Routing', 'API Integration & Fetching'],
      },
      {
        step: 3,
        title: 'الخوادم و APIs',
        description: 'بناء APIs قوية مع Node.js وقواعد البيانات.',
        topics: ['Express.js / Fastify', 'Database Design with Prisma', 'Authentication (JWT/OAuth)', 'File Upload & Processing'],
      },
      {
        step: 4,
        title: 'قواعد البيانات والتخزين',
        description: 'إتقان SQL و NoSQL والـ Caching والـ Migration.',
        topics: ['PostgreSQL Advanced Queries', 'Redis for Caching & Sessions', 'Database Migrations', 'Data Modeling Patterns'],
      },
      {
        step: 5,
        title: 'DevOps والنشر',
        description: 'إعداد بيئات الإنتاج مع Docker والـ CI/CD والمراقبة.',
        topics: ['Docker & Docker Compose', 'CI/CD Pipelines', 'Cloud Providers (AWS/Vercel)', 'Monitoring & Error Tracking'],
      },
      {
        step: 6,
        title: 'تصميم النظم والمشاريع',
        description: 'بناء مشاريع كاملة وتعلم تصميم النظم والتحجيم.',
        topics: ['System Design Fundamentals', 'Scalability Patterns', 'Full-Stack Capstone Project', 'Code Review & Best Practices'],
      },
    ],
  },
  {
    id: 4,
    title: 'تطوير تطبيقات الموبايل',
    description: 'بناء تطبيقات_mobile متعددة المنصات باستخدام React Native أو Flutter مع واجهات أصلية وأداء عالي.',
    difficulty_level: 6,
    difficulty_label: 'متوسط-متقدم',
    icon: 'faMobileScreen',
    color_theme: 'neonGreen',
    students: '6.4K',
    duration: '7 أشهر',
    modules: 64,
    tag: 'Mobile',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات البرمجة والموبايل',
        description: 'فهم بيئات تطوير الموبايل والفرق بين المنصات المختلفة.',
        topics: ['Mobile Dev Landscape', 'JavaScript/TypeScript Refresher', 'React Fundamentals', 'Mobile UI/UX Principles'],
      },
      {
        step: 2,
        title: 'React Native الأساسي',
        description: 'بناء واجهات مع React Native ومكوناتها الأساسية.',
        topics: ['Expo & React Native Setup', 'Core Components (View, Text, Image)', 'StyleSheet & Flexbox', 'Navigation (React Navigation)'],
      },
      {
        step: 3,
        title: 'التصميم وتجربة المستخدم',
        description: 'تصميم واجهات جذابة ومتجاوبة لمنصات iOS و Android.',
        topics: ['Platform-specific Design', 'Responsive Layouts', 'Custom Animations (Reanimated)', 'Dark Mode & Theming'],
      },
      {
        step: 4,
        title: 'إدارة الحالة والبيانات',
        description: 'إدارة حالة التطبيق والاتصال بالـ APIs والتخزين المحلي.',
        topics: ['State Management (Zustand/MobX)', 'API Integration & Fetching', 'AsyncStorage & SQLite', 'Offline-first Architecture'],
      },
      {
        step: 5,
        title: 'الميزات الأصلية',
        description: 'الوصول لميزات الجهاز مثل الكاميرا والـ GPS والإشعارات.',
        topics: ['Camera & Image Picker', 'Geolocation & Maps', 'Push Notifications', 'Biometric Authentication'],
      },
      {
        step: 6,
        title: 'الاختبار والنشر',
        description: 'اختبار التطبيق ونشره على متجري App Store و Google Play.',
        topics: ['Unit & Integration Testing', 'E2E Testing (Detox)', 'App Store Submission', 'OTA Updates & Analytics'],
      },
    ],
  },
  {
    id: 5,
    title: 'الذكاء الاصطناعي وتعلم الآلة',
    description: 'تعمق في تعلم الآلة والشبكات العصبية ومعالجة اللغات الطبيعية ورؤية الحاسوب لبناء أنظمة ذكية متقدمة.',
    difficulty_level: 9,
    difficulty_label: 'خبير',
    icon: 'faBrain',
    color_theme: 'neonPink',
    students: '5.7K',
    duration: '12 شهر',
    modules: 92,
    tag: 'AI/ML',
    roadmap: [
      {
        step: 1,
        title: 'الرياضيات للذكاء الاصطناعي',
        description: 'بناء أساس رياضي قوي في الجبر الخطي والاحتمالات والتفاضل.',
        topics: ['Linear Algebra & Matrices', 'Probability & Bayes Theorem', 'Calculus & Gradient Descent', 'Optimization Techniques'],
      },
      {
        step: 2,
        title: 'Python لعلوم البيانات',
        description: 'إتقان Python والأدوات الأساسية لتحليل البيانات.',
        topics: ['Python Advanced Concepts', 'NumPy & Pandas', 'Jupyter Notebooks', 'Data Cleaning & Preprocessing'],
      },
      {
        step: 3,
        title: 'تعلم الآلة الكلاسيكي',
        description: 'فهم خوارزميات التعلم التقليدية والتدريب والتقييم.',
        topics: ['Supervised Learning (SVM, RF)', 'Unsupervised Learning (K-Means)', 'Cross-Validation & Metrics', 'Scikit-learn Pipelines'],
      },
      {
        step: 4,
        title: 'التعلم العميق',
        description: 'بناء شبكات عصبية عميقة مع PyTorch أو TensorFlow.',
        topics: ['Neural Networks Fundamentals', 'CNN & Image Classification', 'RNN & LSTM Sequences', 'PyTorch / TensorFlow'],
      },
      {
        step: 5,
        title: 'معالجة اللغات الطبيعية',
        description: 'تقنيات NLP المتقدمة ونماذج Transformers و LLMs.',
        topics: ['Text Processing & Tokenization', 'Word Embeddings & Transformers', 'Fine-tuning LLMs', 'Prompt Engineering & RAG'],
      },
      {
        step: 6,
        title: 'رؤية الحاسوب',
        description: 'تطبيقات CV من الكشف عن الأجسام إلى التوليد.',
        topics: ['Object Detection (YOLO)', 'Image Segmentation', 'GANs & Image Generation', 'Video Analysis'],
      },
      {
        step: 7,
        title: 'MLOps والإنتاج',
        description: 'نشر نماذج AI في الإنتاج ومراقبتها وتحديثها.',
        topics: ['Model Serving & APIs', 'MLflow & Experiment Tracking', 'Model Monitoring & Drift', 'Responsible AI & Ethics'],
      },
    ],
  },
  {
    id: 6,
    title: 'علم البيانات والتحليلات',
    description: 'تحليل البيانات الضخمة وبناء النماذج التنبؤية واستخراج الرؤى القيمة لدعم اتخاذ القرار.',
    difficulty_level: 7,
    difficulty_label: 'متقدم',
    icon: 'faChartLine',
    color_theme: 'neonGreen',
    students: '8.2K',
    duration: '8 أشهر',
    modules: 68,
    tag: 'بيانات',
    roadmap: [
      {
        step: 1,
        title: 'الإحصاء والاحتمالات',
        description: 'بناء أساس إحصائي قوي لفهم البيانات واستخلاص النتائج.',
        topics: ['Descriptive Statistics', 'Probability Distributions', 'Hypothesis Testing', 'Confidence Intervals'],
      },
      {
        step: 2,
        title: 'معالجة البيانات مع Python',
        description: 'إتقان أدوات تحليل ومعالجة البيانات.',
        topics: ['Python & Pandas Mastery', 'Data Wrangling & Cleaning', 'SQL Advanced Queries', 'Data Types & Schema Design'],
      },
      {
        step: 3,
        title: 'التصوير البياني',
        description: 'بناء تصورات متقدمة تفاعلية لتمثيل البيانات.',
        topics: ['Matplotlib & Seaborn', 'Plotly & Interactive Charts', 'Dashboarding with Streamlit', 'Geospatial Visualization'],
      },
      {
        step: 4,
        title: 'تعلم الآلة للتحليلات',
        description: 'تطبيق خوارزميات ML على مشاكل أعمال واقعية.',
        topics: ['Regression & Classification', 'Clustering & Segmentation', 'Time Series Forecasting', 'A/B Testing & Experimentation'],
      },
      {
        step: 5,
        title: 'البيانات الضخمة',
        description: 'معالجة كميات ضخمة من البيانات مع أدوات Big Data.',
        topics: ['Apache Spark & PySpark', 'Data Lake Architecture', 'ETL Pipelines', 'Cloud Data (AWS/GCP)'],
      },
      {
        step: 6,
        title: 'ذكاء الأعمال والسرد',
        description: 'تحويل البيانات لقرارات أعمال مع Storytelling و BI.',
        topics: ['Business Intelligence Tools', 'Data Storytelling', 'KPI Design & Metrics', 'Executive Reporting & Dashboards'],
      },
    ],
  },
  {
    id: 7,
    title: 'الأمن الهجومي - الفريق الأحمر',
    description: 'تعلم تقنيات الاختراق الأخلاقي والاستغلال واختبار الأمان من منظور المهاجم لتقوية دفاعات الأنظمة.',
    difficulty_level: 9,
    difficulty_label: 'خبير',
    icon: 'faBug',
    color_theme: 'neonRed',
    students: '3.1K',
    duration: '9 أشهر',
    modules: 78,
    tag: 'Red Team',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات الشبكات والأنظمة',
        description: 'فهم عميق لبنية الشبكات والبروتوكولات ونظام Linux.',
        topics: ['OSI & TCP/IP Models', 'Network Protocols & Ports', 'Linux Administration & CLI', 'Bash Scripting'],
      },
      {
        step: 2,
        title: 'الاستطلاع وجمع المعلومات',
        description: 'تقنيات OSINT والفحص لاكتشاف الأهداف ونقاط الضعف.',
        topics: ['Passive & Active Recon', 'OSINT Techniques & Tools', 'Nmap & Network Scanning', 'DNS & Subdomain Enumeration'],
      },
      {
        step: 3,
        title: 'تقييم الثغرات',
        description: 'اكتشاف وتصنيف الثغرات الأمنية وتقييم خطورتها.',
        topics: ['Vulnerability Scanning (Nessus)', 'CVE Analysis & Exploit-DB', 'Web Vulnerability Scanning', 'Misconfiguration Detection'],
      },
      {
        step: 4,
        title: 'تقنيات الاستغلال',
        description: 'تعلم استغلال الثغرات مع Metasploit وأدوات أخرى.',
        topics: ['Metasploit Framework', 'Privilege Escalation (Linux/Win)', 'Buffer Overflow Basics', 'Password Attacks & Cracking'],
      },
      {
        step: 5,
        title: 'أمان تطبيقات الويب',
        description: 'اختبار أمان تطبيقات الويب و OWASP Top 10.',
        topics: ['SQL Injection & XSS', 'CSRF & SSRF Attacks', 'API Security Testing', 'Burp Suite & OWASP ZAP'],
      },
      {
        step: 6,
        title: 'عمليات الفريق الأحمر',
        description: 'تنفيذ عمليات Red Team كاملة وكتابة التقارير.',
        topics: ['Active Directory Attacks', 'Social Engineering', 'Red Team Engagement Planning', 'Reporting & Remediation Guidance'],
      },
    ],
  },
  {
    id: 8,
    title: 'الأمن الدفاعي - الفريق الأزرق',
    description: 'بناء وتشغيل أنظمة الدفاع السيبراني ومراقبة التهديدات والاستجابة للحوادث لحماية المؤسسات.',
    difficulty_level: 8,
    difficulty_label: 'متقدم جداً',
    icon: 'faShieldHalved',
    color_theme: 'neonBlue',
    students: '2.8K',
    duration: '8 أشهر',
    modules: 72,
    tag: 'Blue Team',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات الأمن والشبكات',
        description: 'تأسيس قوي في مبادئ الأمن والشبكات والتهديدات.',
        topics: ['Security Fundamentals (CIA)', 'Network Architecture & Firewalls', 'Linux & Windows Security', 'Security Frameworks (NIST)'],
      },
      {
        step: 2,
        title: 'المراقبة الأمنية و SIEM',
        description: 'إعداد أنظمة مراقبة الأمن وجمع وتحليل السجلات.',
        topics: ['SIEM Architecture & Setup', 'Log Collection & Parsing', 'Security Alerts & Correlation', 'Splunk / ELK Stack'],
      },
      {
        step: 3,
        title: 'الاستجابة للحوادث',
        description: 'التعامل مع الحوادث الأمنية والتحقيق الجنائي الرقمي.',
        topics: ['Incident Response Lifecycle', 'Digital Forensics Techniques', 'Memory & Disk Analysis', 'Evidence Collection & Chain of Custody'],
      },
      {
        step: 4,
        title: 'الاستخبارات التهديدية',
        description: 'تتبع التهديدات المتقدمة والبحث عنها (Threat Hunting).',
        topics: ['Threat Intelligence Platforms', 'IOC & TTP Analysis', 'MITRE ATT&CK Framework', 'Proactive Threat Hunting'],
      },
      {
        step: 5,
        title: 'أمان السحابة والتحصين',
        description: 'تأمين البنية التحتية السحابية وتحصين الأنظمة.',
        topics: ['AWS/Azure Security', 'Container Security (Docker/K8s)', 'Hardening Benchmarks (CIS)', 'Zero Trust Architecture'],
      },
      {
        step: 6,
        title: 'هندسة الأمن والامتثال',
        description: 'تصميم بنية أمنية شاملة وضمان الامتثال التنظيمي.',
        topics: ['Security Architecture Design', 'Compliance (GDPR, PCI-DSS)', 'Risk Assessment & Management', 'Security Awareness Programs'],
      },
    ],
  },
  /* ──── New Fields (9-15) ──── */
  {
    id: 9,
    title: 'تصميم واجهات وتجربة المستخدم',
    description: 'إتقان تصميم واجهات المستخدم وتجربة الاستخدام من البحث والتفكير التصميمي إلى النماذج التفاعلية واختبار الاستخدام وبناء معرض أعمال احترافي.',
    difficulty_level: 4,
    difficulty_label: 'متوسط',
    icon: 'faWandMagicSparkles',
    color_theme: 'neonPink',
    students: '10.1K',
    duration: '6 أشهر',
    modules: 56,
    tag: 'UI/UX',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات التصميم',
        description: 'تأسيس قوي في مبادئ التصميم البصري ونظرية الألوان والطباعة والتكوين.',
        topics: ['Design Principles & Gestalt', 'Color Theory & Psychology', 'Typography & Hierarchy', 'Composition & Layout'],
      },
      {
        step: 2,
        title: 'أبحاث المستخدمين',
        description: 'تعلم منهجيات البحث لفهم احتياجات المستخدمين وسلوكياتهم ودوافعهم.',
        topics: ['User Interviews & Surveys', 'Personas & Empathy Maps', 'Journey Mapping', 'Competitive Analysis'],
      },
      {
        step: 3,
        title: 'تصميم واجهات المستخدم (UI)',
        description: 'إتقان أدوات التصميم وبناء أنظمة مكونات متسقة واحترافية.',
        topics: ['Figma Mastery', 'Component Libraries & Design Systems', 'Responsive & Adaptive Design', 'Accessibility Standards (WCAG)'],
      },
      {
        step: 4,
        title: 'تصميم تجربة المستخدم (UX)',
        description: 'تصميم تدفقات المستخدم وهيكلة المعلومات والسلكفرام والنماذج الأولية.',
        topics: ['Information Architecture', 'Wireframing & User Flows', 'Interaction Design Patterns', 'Heuristic Evaluation'],
      },
      {
        step: 5,
        title: 'النماذج التفاعلية والحركات',
        description: 'بناء نماذج تفاعلية متقدمة مع حركات دقيقة وانتقالات سلسة.',
        topics: ['High-fidelity Prototyping', 'Micro-interactions & Animations', 'Figma Prototyping & Smart Animate', 'Lottie & Motion Design'],
      },
      {
        step: 6,
        title: 'اختبار الاستخدام والتحليل',
        description: 'إجراء اختبارات الاستخدام وتحليل البيانات لتحسين التصميم.',
        topics: ['Usability Testing Methods', 'A/B Testing & Analytics', 'Heatmaps & Session Recording', 'Data-driven Design Decisions'],
      },
      {
        step: 7,
        title: 'بناء معرض الأعمال',
        description: 'توثيق المشاريع في دراسات حالة احترافية والاستعداد لسوق العمل.',
        topics: ['Case Study Writing', 'Portfolio Website Design', 'Design Presentation Skills', 'Freelancing & Job Hunting'],
      },
    ],
  },
  {
    id: 10,
    title: 'هندسة العمليات والحوسبة السحابية',
    description: 'إتقان DevOps والبنية التحتية ككود والحاويات والتنسيق والخدمات السحابية لتبسيط دورة حياة البرمجيات من التطوير حتى الإنتاج.',
    difficulty_level: 7,
    difficulty_label: 'متقدم',
    icon: 'faGears',
    color_theme: 'neonYellow',
    students: '4.9K',
    duration: '9 أشهر',
    modules: 82,
    tag: 'DevOps',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات Linux والشبكات',
        description: 'بناء أساس قوي في إدارة Linux والشبكات وسطر الأوامر.',
        topics: ['Linux Administration & CLI', 'Networking & DNS & HTTP', 'Bash Scripting & Automation', 'SSH & Security Basics'],
      },
      {
        step: 2,
        title: 'Git وتحكم الإصدارات',
        description: 'إتقان Git واستراتيجيات التفريع وسير عمل الفرق.',
        topics: ['Git Advanced Workflows', 'Branching Strategies (GitFlow/Trunk)', 'Code Review Practices', 'Monorepo vs Polyrepo'],
      },
      {
        step: 3,
        title: 'الحاويات و Docker',
        description: 'بناء وإدارة الحاويات مع Docker و Docker Compose.',
        topics: ['Docker Fundamentals & Dockerfile', 'Multi-stage Builds & Optimization', 'Docker Compose & Networking', 'Container Registry & Security'],
      },
      {
        step: 4,
        title: 'التنسيق مع Kubernetes',
        description: 'نشر وإدارة التطبيقات الموزعة باستخدام Kubernetes.',
        topics: ['K8s Architecture & Core Concepts', 'Pods, Services & Deployments', 'ConfigMaps, Secrets & Ingress', 'Helm Charts & Operators'],
      },
      {
        step: 5,
        title: 'CI/CD والبنية التحتية ككود',
        description: 'أتمتة خطوط الأنابيب وإدارة البنية التحتية بالكود.',
        topics: ['GitHub Actions / GitLab CI', 'Terraform & IaC Principles', 'ArgoCD & GitOps', 'Pipeline Security & Scanning'],
      },
      {
        step: 6,
        title: 'الخدمات السحابية',
        description: 'تصميم وإدارة البنية التحتية على AWS أو GCP أو Azure.',
        topics: ['AWS Core Services (EC2, S3, RDS)', 'Cloud Architecture Patterns', 'Cost Optimization Strategies', 'Serverless & Lambda Functions'],
      },
      {
        step: 7,
        title: 'المراقبة والاستجابة للحوادث',
        description: 'إعداد أنظمة المراقبة والتنبيهات والاستجابة الفعالة للحوادث.',
        topics: ['Prometheus & Grafana', 'ELK Stack & Log Management', 'Alerting & On-call Practices', 'SLOs, SLIs & Error Budgets'],
      },
      {
        step: 8,
        title: 'أمان DevOps والامتثال',
        description: 'دمج الأمان في خطوط الأنابيب وضمان الامتثال التنظيمي.',
        topics: ['DevSecOps Practices', 'Container Image Scanning', 'Secrets Management (Vault)', 'Compliance Automation & Audit'],
      },
    ],
  },
  {
    id: 11,
    title: 'تطوير الألعاب',
    description: 'تعلم بناء الألعاب ثنائية وثلاثية الأبعاد باستخدام Unity و Unreal مع الفيزياء والذكاء الاصطناعي والشبكات والنشر.',
    difficulty_level: 8,
    difficulty_label: 'متقدم جداً',
    icon: 'faGamepad',
    color_theme: 'neonGreen',
    students: '3.6K',
    duration: '10 أشهر',
    modules: 88,
    tag: 'Game Dev',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات تطوير الألعاب',
        description: 'فهم مبادئ تطوير الألعاب وحلقة اللعبة والرياضيات الأساسية.',
        topics: ['Game Design Fundamentals', 'Game Loop & Architecture', 'Math for Games (Vectors, Matrices)', 'Game Engines Landscape'],
      },
      {
        step: 2,
        title: 'محرك Unity و C#',
        description: 'بناء ألعاب مع Unity وإتقان البرمجة بـ C#.',
        topics: ['Unity Editor & Workflow', 'C# Scripting in Unity', 'GameObjects & Components', 'Scenes & Prefabs'],
      },
      {
        step: 3,
        title: 'الفيزياء والرسومات',
        description: 'تطبيق الفيزياء الواقعية والشيدرز والمواد في الألعاب.',
        topics: ['Physics Engine & Colliders', 'Rigidbodies & Raycasting', 'Shader Graph & Materials', 'Lighting & Post-processing'],
      },
      {
        step: 4,
        title: 'تصميم المستويات والعوالم',
        description: 'بناء مستويات ممتعة وبيئات لعب جذابة.',
        topics: ['Level Design Principles', 'Procedural Generation', 'Environment Art & Terrain', 'Navigation & Pathfinding'],
      },
      {
        step: 5,
        title: 'الذكاء الاصطناعي في الألعاب',
        description: 'برمجة سلوك الشخصيات والأعداء بشجرة السلوك والحالات.',
        topics: ['Behavior Trees & FSM', 'NPC AI & Pathfinding (A*)', 'Flocking & Group Behaviors', 'Machine Learning in Games (ML-Agents)'],
      },
      {
        step: 6,
        title: 'اللعب الجماعي والشبكات',
        description: 'بناء أنظمة متعددة اللاعبين ومعماريات الخوادم.',
        topics: ['Multiplayer Architecture', 'Netcode & State Synchronization', 'Server-authoritative Design', 'Matchmaking & Lobbies'],
      },
      {
        step: 7,
        title: 'الصوت والتأثيرات البصرية',
        description: 'إضافة مؤثرات صوتية وبصرية احترافية للعبة.',
        topics: ['Audio Design & Mixing', 'Particle Systems & VFX', 'Cinematics & Cutscenes', 'UI/UX for Games'],
      },
      {
        step: 8,
        title: 'النشر والتحسين والتوزيع',
        description: 'تحسين الأداء ونشر اللعبة على المنصات المختلفة.',
        topics: ['Performance Profiling & Optimization', 'Platform-specific Builds', 'Monetization Strategies', 'Steam / Mobile Store Publishing'],
      },
    ],
  },
  {
    id: 12,
    title: 'إدارة المنتجات الرقمية',
    description: 'تعلم قيادة المنتجات الرقمية من الفكرة إلى الإطلاق والنمو مع التركيز على الاستراتيجية والبحث والتحليل والتخطيط.',
    difficulty_level: 6,
    difficulty_label: 'متوسط-متقدم',
    icon: 'faSitemap',
    color_theme: 'neonPurple',
    students: '5.3K',
    duration: '6 أشهر',
    modules: 52,
    tag: 'Product',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات إدارة المنتجات',
        description: 'فهم دور مدير المنتج ودورة حياة المنتج وأساسيات السوق.',
        topics: ['Product Manager Role & Responsibilities', 'Product Lifecycle Management', 'Market Research & Competitor Analysis', 'Business Model Canvas'],
      },
      {
        step: 2,
        title: 'استراتيجية المنتج',
        description: 'بناء رؤية واستراتيجية واضحة للمنتج وتحديد الأهداف.',
        topics: ['Product Vision & Strategy', 'OKRs & KPIs Setting', 'Roadmap Planning & Prioritization', 'Stakeholder Management'],
      },
      {
        step: 3,
        title: 'اكتشاف المنتج والتحقق',
        description: 'التحقق من فرضيات المنتج وبناء ما يحتاجه المستخدمون فعلاً.',
        topics: ['Product Discovery Frameworks', 'User Interviews & Validation', 'MVP & Lean Startup Methodology', 'Problem-Solution Fit'],
      },
      {
        step: 4,
        title: 'تخطيط وتصميم التجربة',
        description: 'التعاون مع فريق التصميم وكتابة متطلبات المستخدم بوضوح.',
        topics: ['User Stories & Acceptance Criteria', 'Wireframes & UX Collaboration', 'PRD Writing (Product Requirements)', 'Backlog Grooming & Sprint Planning'],
      },
      {
        step: 5,
        title: 'التحليل والبيانات',
        description: 'اتخاذ قرارات مبنية على البيانات وتحليل المقاييس الرئيسية.',
        topics: ['Product Analytics Tools (Amplitude, Mixpanel)', 'A/B Testing & Experimentation', 'Funnel Analysis & Retention', 'Data-driven Decision Making'],
      },
      {
        step: 6,
        title: 'إطلاق المنتج',
        description: 'التخطيط للاطلاق والتنسيق بين الفرق وضمان النجاح.',
        topics: ['Go-to-Market Strategy', 'Launch Checklist & Coordination', 'Marketing & Growth Collaboration', 'Post-launch Monitoring'],
      },
      {
        step: 7,
        title: 'النمو والتحسين المستمر',
        description: 'قياس النجاح وتحسين المنتج باستمرار واستراتيجيات النمو.',
        topics: ['Growth Hacking Strategies', 'Churn Analysis & Retention', 'Feature Prioritization (RICE, ICE)', 'Product-Led Growth'],
      },
    ],
  },
  {
    id: 13,
    title: 'هندسة البيانات',
    description: 'بناء وإدارة أنابيب البيانات ومستودعاتها ومعالجة البيانات الضخمة والبث الآني لدعم المنظمات بالبيانات الموثوقة.',
    difficulty_level: 7,
    difficulty_label: 'متقدم',
    icon: 'faCubes',
    color_theme: 'neonBlue',
    students: '3.8K',
    duration: '9 أشهر',
    modules: 76,
    tag: 'Data Eng',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات البيانات والبرمجة',
        description: 'بناء أساس قوي في Python و SQL وتنسيقات البيانات المختلفة.',
        topics: ['Python for Data Engineering', 'SQL Deep Dive (Joins, Window Functions)', 'Data Formats (CSV, JSON, Parquet)', 'Linux & CLI for Data Pipelines'],
      },
      {
        step: 2,
        title: 'قواعد البيانات المتقدمة',
        description: 'إتقان قواعد البيانات العلائقية وغير العلائقية ونمذجة البيانات.',
        topics: ['PostgreSQL Advanced & Partitioning', 'MongoDB & Document Databases', 'Data Modeling & Schema Design', 'Database Performance Tuning'],
      },
      {
        step: 3,
        title: 'معالجة البيانات و ETL',
        description: 'بناء أنابيب استخراج وتحويل وتحميل البيانات بأدوات احترافية.',
        topics: ['ETL/ELT Pipeline Design', 'Apache Airflow & Orchestration', 'Data Transformation (dbt)', 'Error Handling & Idempotency'],
      },
      {
        step: 4,
        title: 'معالجة البيانات الضخمة',
        description: 'التعامل مع كميات ضخمة من البيانات باستخدام أدوات Big Data.',
        topics: ['Apache Spark & PySpark', 'Hadoop Ecosystem (HDFS, Hive)', 'Distributed Computing Concepts', 'Batch vs Stream Processing'],
      },
      {
        step: 5,
        title: 'مستودعات البيانات وبحيراتها',
        description: 'تصميم مستودعات بيانات وبحيرات بيانات على السحابة.',
        topics: ['Data Warehouse Design (Snowflake, BigQuery)', 'Data Lake Architecture (S3, ADLS)', 'Dimensional Modeling (Star Schema)', 'Lakehouse Pattern (Databricks)'],
      },
      {
        step: 6,
        title: 'البث والمعالجة الآنية',
        description: 'معالجة البيانات في الوقت الحقيقي مع Kafka وأنظمة البث.',
        topics: ['Apache Kafka & Event Streaming', 'Stream Processing (Flink, Spark Streaming)', 'Change Data Capture (CDC)', 'Real-time Dashboarding'],
      },
      {
        step: 7,
        title: 'هندسة البنية التحتية للبيانات',
        description: 'تصميم بنية تحتية متكاملة للبيانات مع DataOps والحوكمة.',
        topics: ['Cloud Data Infrastructure (AWS/GCP)', 'DataOps & CI/CD for Data', 'Data Governance & Cataloging', 'Data Quality & Lineage'],
      },
      {
        step: 8,
        title: 'أمن وخصوصية البيانات',
        description: 'تأمين البيانات وضمان الخصوصية والامتثال التنظيمي.',
        topics: ['Data Encryption & Masking', 'Access Control & RBAC', 'Privacy Regulations (GDPR, CCPA)', 'Data Compliance Automation'],
      },
    ],
  },
  {
    id: 14,
    title: 'اختبار البرمجيات وضمان الجودة',
    description: 'إتقان منهجيات اختبار البرمجيات من الاختبار اليدوي إلى الأتمتة واختبار الأداء والأمان مع ثقافة جودة شاملة.',
    difficulty_level: 5,
    difficulty_label: 'متوسط',
    icon: 'faVial',
    color_theme: 'neonOrange',
    students: '4.2K',
    duration: '7 أشهر',
    modules: 62,
    tag: 'QA',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات اختبار البرمجيات',
        description: 'فهم مبادئ الاختبار وأنواعه ودورة حياة تطوير البرمجيات.',
        topics: ['Testing Fundamentals & Principles', 'Test Types (Unit, Integration, E2E)', 'SDLC & Testing Lifecycle', 'Bug Lifecycle & Defect Tracking'],
      },
      {
        step: 2,
        title: 'الاختبار اليدوي وتصميم الاختبارات',
        description: 'كتابة حالات اختبار فعالة وإجراء اختبارات استكشافية شاملة.',
        topics: ['Test Case Design Techniques', 'Equivalence & Boundary Value Analysis', 'Exploratory Testing & Session-based', 'Test Planning & Strategy Documents'],
      },
      {
        step: 3,
        title: 'أتمتة الاختبار الوظيفي',
        description: 'بناء أطر اختبار آلي باستخدام Playwright أو Cypress.',
        topics: ['Playwright / Cypress Setup', 'Page Object Model Pattern', 'Test Data Management', 'Parallel Execution & Reporting'],
      },
      {
        step: 4,
        title: 'اختبار APIs والأداء',
        description: 'اختبار واجهات البرمجة وقياس أداء التطبيقات تحت الضغط.',
        topics: ['API Testing (Postman, REST Client)', 'Contract Testing (Pact)', 'Performance Testing (k6, JMeter)', 'Load & Stress Testing Strategies'],
      },
      {
        step: 5,
        title: 'الاختبار في CI/CD',
        description: 'دمج الاختبارات الآلية في خطوط الأنابيب وضمان الجودة المستمرة.',
        topics: ['CI/CD Test Pipeline Integration', 'Test Gates & Quality Policies', 'Flaky Test Management', 'Test Coverage & Reporting (Allure)'],
      },
      {
        step: 6,
        title: 'اختبار الموبايل والأمان',
        description: 'اختبار تطبيقات الموبايل واختبارات الأمان الأساسية.',
        topics: ['Mobile Testing (Appium, Detox)', 'Cross-browser & Cross-device Testing', 'Security Testing Basics (OWASP)', 'Accessibility Testing'],
      },
      {
        step: 7,
        title: 'إدارة الجودة والعمليات',
        description: 'بناء ثقافة جودة وقياس فعالية الاختبار وتحسين العمليات.',
        topics: ['QA Metrics & Dashboards', 'Shift-left Testing Culture', 'Risk-based Testing', 'Quality Process Improvement'],
      },
    ],
  },
  {
    id: 15,
    title: 'تطوير البلوك تشين و Web3',
    description: 'تعلم بناء تطبيقات لامركزية وعقود ذكية على Ethereum مع فهم معايير الرموز وأمن العقود والطبقات الثانية وإطلاق المشاريع.',
    difficulty_level: 8,
    difficulty_label: 'متقدم جداً',
    icon: 'faEthereum',
    color_theme: 'neonRed',
    students: '2.1K',
    duration: '8 أشهر',
    modules: 70,
    tag: 'Web3',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات البلوكتشين',
        description: 'فهم تقنية البلوكتشين وآليات الإجماع والتشفير الأساسي.',
        topics: ['Blockchain Architecture & Mechanics', 'Consensus Mechanisms (PoW, PoS)', 'Cryptographic Hashing & Signatures', 'Ethereum Ecosystem & EVM'],
      },
      {
        step: 2,
        title: 'العقود الذكية مع Solidity',
        description: 'كتابة ونشر عقود ذكية احترافية باستخدام Solidity.',
        topics: ['Solidity Fundamentals & Syntax', 'Remix IDE & Hardhat Setup', 'Contract Structure & Data Types', 'Events, Modifiers & Error Handling'],
      },
      {
        step: 3,
        title: 'تطوير DApps',
        description: 'بناء تطبيقات لامركزية تتواصل مع العقود الذكية عبر المتصفح.',
        topics: ['ethers.js / viem & web3.js', 'Wallet Integration (MetaMask, WalletConnect)', 'Frontend DApp Architecture', 'The Graph & Data Indexing'],
      },
      {
        step: 4,
        title: 'معايير الرموز و DeFi',
        description: 'إنشاء رموز قابلة للاستبدال وغير قابلة للاستبدال وبناء بروتوكولات مالية.',
        topics: ['ERC-20 Token Development', 'ERC-721 & ERC-1155 (NFTs)', 'DeFi Protocols (AMM, Lending)', 'Yield Farming & Staking Contracts'],
      },
      {
        step: 5,
        title: 'أمن العقود الذكية',
        description: 'كشف وإصلاح الثغرات الأمنية وإجراء عمليات التدقيق.',
        topics: ['Common Vulnerabilities (Reentrancy, Overflow)', 'OpenZeppelin Security Libraries', 'Static Analysis (Slither, Mythril)', 'Audit Methodology & Best Practices'],
      },
      {
        step: 6,
        title: 'حلول التوسع و Layer 2',
        description: 'فهم حلول الطبقة الثانية وتقنيات التوسع لتحسين الأداء.',
        topics: ['Rollups (Optimistic, ZK)', 'Sidechains & AppChains', 'Cross-chain Bridges & Interoperability', 'Gas Optimization Techniques'],
      },
      {
        step: 7,
        title: 'بناء وإطلاق المشاريع',
        description: 'اختبار ونشر المشاريع على الشبكة الرئيسية وبناء الحوكمة.',
        topics: ['Testing (Foundry, Waffle)', 'Testnet to Mainnet Deployment', 'DAO Governance & Tokenomics', 'Legal & Compliance Considerations'],
      },
    ],
  },
]

/* ──────────────────────────────────────────────
   5. Helper: Get difficulty color based on level
   ────────────────────────────────────────────── */
function getDifficultyGradient(level: number): string {
  if (level >= 8) return 'from-red-500 to-neon-red'
  if (level >= 6) return 'from-neon-orange to-orange-400'
  if (level >= 4) return 'from-neon-blue to-cyan-400'
  return 'from-neon-green to-emerald-400'
}

function getDifficultyColorTag(level: number): string {
  if (level >= 8) return 'text-neon-red'
  if (level >= 6) return 'text-neon-orange'
  if (level >= 4) return 'text-neon-blue'
  return 'text-neon-green'
}

/* ──────────────────────────────────────────────
   6. Static Data
   ────────────────────────────────────────────── */
const stats = [
  { icon: <Users className="w-5 h-5" />, value: '50K+', label: 'متعلّم نشط' },
  { icon: <BookOpen className="w-5 h-5" />, value: '400+', label: 'وحدة تعليمية' },
  { icon: <Star className="w-5 h-5" />, value: '9.2', label: 'تقييم المتعلمين' },
  { icon: <TrendingUp className="w-5 h-5" />, value: '92%', label: 'نسبة التوظيف' },
]

const navLinks = [
  { label: 'المجالات', href: '#fields' },
  { label: 'المسارات', href: '#paths' },
  { label: 'المجتمع', href: '#community' },
  { label: 'المدونة', href: '#blog' },
]

/* ──────────────────────────────────────────────
   7. DifficultyBar Component (Dynamic Width)
   ────────────────────────────────────────────── */
function DifficultyBar({ level }: { level: number }) {
  const percentage = (level / 10) * 100
  const gradient = getDifficultyGradient(level)
  const colorTag = getDifficultyColorTag(level)

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center text-xs">
        <span className="text-muted-foreground">مستوى الصعوبة</span>
        <span className={`font-mono font-bold ${colorTag}`}>{level}/10</span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-cyber-darker overflow-hidden border border-cyber-border">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-l ${gradient} relative`}
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
        >
          <div className="absolute inset-0 bg-gradient-to-l from-white/25 to-transparent rounded-full" />
          <div className={`absolute left-0 top-0 h-full w-3 rounded-full bg-gradient-to-l ${gradient} opacity-80 blur-sm`} />
        </motion.div>
      </div>
      <div className="flex items-center gap-1">
        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${getDifficultyGradient(level).split(' ')[0].replace('from-', 'bg-')}/10 ${colorTag}`}>
          {level >= 8 ? '🔴' : level >= 6 ? '🟠' : level >= 4 ? '🔵' : '🟢'} {level <= 3 ? 'مبتدئ' : level <= 5 ? 'متوسط' : level <= 7 ? 'متقدم' : 'خبير'}
        </span>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────
   8. FieldCard — Generated Dynamically from Data
   ────────────────────────────────────────────── */
function FieldCard({
  field,
  index,
  onDelete,
  onOpenRoadmap,
}: {
  field: FieldData
  index: number
  onDelete?: (id: number) => void
  onOpenRoadmap: (id: number) => void
}) {
  const theme = colorThemes[field.color_theme] || colorThemes.neonBlue
  const faIcon = iconMap[field.icon] || faCode

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <div
        className={`group relative rounded-xl border border-cyber-border bg-cyber-card p-6
          transition-all duration-500 hover:bg-cyber-card-hover
          ${theme.hoverBorder} ${theme.glowShadow} cursor-pointer overflow-hidden`}
      >
        {/* Background glow on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className={`absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl ${theme.tagBg}`} />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-neon-purple/5 rounded-full blur-3xl" />
        </div>

        {/* Delete button */}
        {onDelete && (
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(field.id) }}
            className="absolute top-3 left-3 w-7 h-7 rounded-md bg-cyber-darker border border-cyber-border
              flex items-center justify-center text-muted-foreground hover:text-neon-red hover:border-neon-red/30
              transition-all duration-200 opacity-0 group-hover:opacity-100 z-10"
            title="حذف المجال"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Top row: icon, tag, students */}
        <div className="relative flex items-start justify-between mb-4">
          <div className={`p-3 rounded-lg bg-cyber-darker border border-cyber-border group-hover:border-current/20 transition-colors duration-300 ${theme.accent}`}>
            <FontAwesomeIcon icon={faIcon} className="w-6 h-6" />
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border border-cyber-border ${theme.accent} bg-cyber-darker`}>
              {field.tag}
            </span>
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <Users className="w-3 h-3" />
              {field.students}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className={`text-lg font-bold text-foreground mb-2 group-hover:transition-colors duration-300 ${theme.accent}`}>
          {field.title}
        </h3>

        {/* Difficulty Bar */}
        <div className="mb-3">
          <DifficultyBar level={field.difficulty_level} />
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
          {field.description}
        </p>

        {/* Info row */}
        <div className="flex items-center gap-4 text-[11px] text-muted-foreground mb-5">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {field.duration}
          </span>
          <span className="flex items-center gap-1">
            <Layers className="w-3 h-3" />
            {field.modules} وحدة
          </span>
          <span className="flex items-center gap-1">
            <Map className="w-3 h-3" />
            {field.roadmap.length} خطوات
          </span>
        </div>

        {/* CTA Button */}
        <button
          onClick={(e) => { e.stopPropagation(); onOpenRoadmap(field.id) }}
          className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg
          ${theme.btnBg} ${theme.btnText} border ${theme.btnBorder}
          ${theme.btnHoverBg} ${theme.btnHoverBorder} ${theme.btnGlow}
          transition-all duration-300 text-sm font-medium group/btn`}>
          <span>عرض خارطة الطريق</span>
          <ChevronLeft className="w-4 h-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
        </button>
      </div>
    </motion.div>
  )
}

/* ──────────────────────────────────────────────
   9. Add Field Modal Form
   ────────────────────────────────────────────── */
const availableIcons = Object.keys(iconMap)
const availableThemes = Object.keys(colorThemes)

function AddFieldModal({
  isOpen,
  onClose,
  onAdd,
}: {
  isOpen: boolean
  onClose: () => void
  onAdd: (field: FieldData) => void
}) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    difficulty_level: 5,
    difficulty_label: 'متوسط',
    icon: 'faCode',
    color_theme: 'neonBlue',
    students: '0',
    duration: '',
    modules: 0,
    tag: '',
  })

  const getAutoLabel = (level: number): string => {
    if (level <= 3) return 'مبتدئ'
    if (level <= 5) return 'متوسط'
    if (level <= 7) return 'متقدم'
    return 'خبير'
  }

  const handleSubmit = () => {
    if (!form.title || !form.description || !form.duration || !form.tag) return
    onAdd({
      id: Date.now(),
      ...form,
      difficulty_label: getAutoLabel(form.difficulty_level),
      roadmap: [
        { step: 1, title: 'الأساسيات', description: 'تعلم المفاهيم الأساسية والأدوات الأولية.', topics: ['المفاهيم الأساسية', 'إعداد البيئة', 'أول مشروع'] },
        { step: 2, title: 'المتوسط', description: 'تعمق في المفاهيم المتوسطة وبناء مشاريع عملية.', topics: ['المشاريع العملية', 'أفضل الممارسات', 'الأنماط المتقدمة'] },
        { step: 3, title: 'الاحتراف', description: 'إتقان المهارات المتقدمة والاستعداد لسوق العمل.', topics: ['المشاريع المتقدمة', 'التحسين والأداء', 'الاستعداد للعمل'] },
      ],
    })
    setForm({
      title: '',
      description: '',
      difficulty_level: 5,
      difficulty_label: 'متوسط',
      icon: 'faCode',
      color_theme: 'neonBlue',
      students: '0',
      duration: '',
      modules: 0,
      tag: '',
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-cyber-card border border-cyber-border rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-neon-purple" />
            إضافة مجال جديد
          </h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-neon-red transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">عنوان المجال *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg bg-cyber-darker border border-cyber-border text-foreground
                focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all text-sm"
              placeholder="مثال: تطوير الويب المتقدم"
            />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">الوصف *</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={2}
              className="w-full px-3 py-2.5 rounded-lg bg-cyber-darker border border-cyber-border text-foreground
                focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all text-sm resize-none"
              placeholder="وصف قصير للمجال..."
            />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">
              مستوى الصعوبة: <span className="text-neon-blue font-mono">{form.difficulty_level}/10</span>
              <span className="text-xs text-muted-foreground mr-2">({getAutoLabel(form.difficulty_level)})</span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={form.difficulty_level}
              onChange={(e) => setForm({ ...form, difficulty_level: parseInt(e.target.value) })}
              className="w-full h-2 rounded-full appearance-none cursor-pointer bg-cyber-darker border border-cyber-border
                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-neon-blue
                [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(0,212,255,0.5)] [&::-webkit-slider-thumb]:cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
              <span>سهل</span>
              <span>صعب</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">الأيقونة</label>
              <select
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg bg-cyber-darker border border-cyber-border text-foreground
                  focus:border-neon-blue/50 focus:outline-none transition-all text-sm"
              >
                {availableIcons.map((icon) => (
                  <option key={icon} value={icon}>{icon.replace('fa', '')}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">لون النيون</label>
              <select
                value={form.color_theme}
                onChange={(e) => setForm({ ...form, color_theme: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg bg-cyber-darker border border-cyber-border text-foreground
                  focus:border-neon-blue/50 focus:outline-none transition-all text-sm"
              >
                {availableThemes.map((theme) => (
                  <option key={theme} value={theme}>{theme}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">المدة *</label>
              <input
                type="text"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg bg-cyber-darker border border-cyber-border text-foreground
                  focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all text-sm"
                placeholder="6 أشهر"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">عدد الوحدات</label>
              <input
                type="number"
                value={form.modules}
                onChange={(e) => setForm({ ...form, modules: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2.5 rounded-lg bg-cyber-darker border border-cyber-border text-foreground
                  focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all text-sm"
                placeholder="42"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">عدد المتعلمين</label>
              <input
                type="text"
                value={form.students}
                onChange={(e) => setForm({ ...form, students: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg bg-cyber-darker border border-cyber-border text-foreground
                  focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all text-sm"
                placeholder="2.4K"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">الوسم *</label>
              <input
                type="text"
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg bg-cyber-darker border border-cyber-border text-foreground
                  focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all text-sm"
                placeholder="ويب"
              />
            </div>
          </div>
          <div className="p-4 rounded-xl border border-dashed border-cyber-border bg-cyber-darker/50">
            <p className="text-xs text-muted-foreground mb-2">معاينة الكارت:</p>
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg bg-cyber-card border border-cyber-border ${colorThemes[form.color_theme]?.accent || 'text-neon-blue'}`}>
                <FontAwesomeIcon icon={iconMap[form.icon] || faCode} className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{form.title || 'عنوان المجال'}</p>
                <p className="text-[10px] text-muted-foreground">
                  الصعوبة: {form.difficulty_level}/10 · {getAutoLabel(form.difficulty_level)}
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={handleSubmit}
            disabled={!form.title || !form.description || !form.duration || !form.tag}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl
              bg-neon-purple text-white font-bold text-base
              hover:bg-neon-purple/90 hover:glow-purple-strong
              disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:glow-none
              transition-all duration-300 shadow-lg shadow-neon-purple/20"
          >
            <Plus className="w-5 h-5" />
            إضافة المجال
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ──────────────────────────────────────────────
   9b. Roadmap Modal — Professional Vertical Timeline
   Glassmorphism + Backdrop Blur + Glowing Timeline + Topic Badges
   ────────────────────────────────────────────── */

// Topic badge color rotation for variety
const topicBadgeColors = [
  { bg: 'bg-neon-blue/15', text: 'text-neon-blue', border: 'border-neon-blue/20' },
  { bg: 'bg-neon-purple/15', text: 'text-neon-purple', border: 'border-neon-purple/20' },
  { bg: 'bg-neon-green/15', text: 'text-neon-green', border: 'border-neon-green/20' },
  { bg: 'bg-neon-orange/15', text: 'text-neon-orange', border: 'border-neon-orange/20' },
  { bg: 'bg-neon-pink/15', text: 'text-neon-pink', border: 'border-neon-pink/20' },
  { bg: 'bg-neon-red/15', text: 'text-neon-red', border: 'border-neon-red/20' },
  { bg: 'bg-neon-yellow/15', text: 'text-neon-yellow', border: 'border-neon-yellow/20' },
]

function RoadmapModal({
  isOpen,
  onClose,
  field,
}: {
  isOpen: boolean
  onClose: () => void
  field: FieldData | null
}) {
  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set())
  const [lastFieldId, setLastFieldId] = useState<number | null>(null)

  // Reset expanded when field changes
  if (field && field.id !== lastFieldId) {
    setLastFieldId(field.id)
    setExpandedSteps(new Set())
  }

  const toggleStep = (step: number) => {
    setExpandedSteps((prev) => {
      const next = new Set(prev)
      if (next.has(step)) {
        next.delete(step)
      } else {
        next.add(step)
      }
      return next
    })
  }

  // Expand all steps by default
  const expandAll = () => {
    if (!field) return
    setExpandedSteps(new Set(field.roadmap.map((s) => s.step)))
  }

  const collapseAll = () => {
    setExpandedSteps(new Set())
  }

  if (!isOpen || !field) return null

  const theme = colorThemes[field.color_theme] || colorThemes.neonBlue
  const faIcon = iconMap[field.icon] || faCode
  const neonRgb = theme.neonRgb
  const totalTopics = field.roadmap.reduce((sum, s) => sum + s.topics.length, 0)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-lg"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 30 }}
        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        className="relative w-full max-w-4xl max-h-[92vh] overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'rgba(15, 15, 26, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid rgba(${neonRgb}, 0.25)`,
          boxShadow: `0 0 60px rgba(0,0,0,0.6), 0 0 3px rgba(${neonRgb}, 0.35), inset 0 1px 0 rgba(${neonRgb}, 0.1)`,
        }}
      >
        {/* Decorative top glow line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, rgba(${neonRgb}, 0.6), transparent)` }}
        />

        {/* Header */}
        <div className="relative p-6 pb-4 border-b border-cyber-border/60">
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{ background: `radial-gradient(ellipse at top right, rgba(${neonRgb}, 0.15), transparent 60%)` }}
          />

          <div className="relative">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div
                  className="p-3.5 rounded-xl border border-cyber-border bg-cyber-card/80"
                  style={{ boxShadow: `0 0 20px rgba(${neonRgb}, 0.2)` }}
                >
                  <FontAwesomeIcon icon={faIcon} className={`w-7 h-7 ${theme.accent}`} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{field.title}</h3>
                  <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                    <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${theme.accent} bg-cyber-darker/80`} style={{ borderColor: `rgba(${neonRgb}, 0.3)` }}>
                      {field.tag}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Milestone className="w-3 h-3" />
                      {field.roadmap.length} خطوات
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Layers className="w-3 h-3" />
                      {totalTopics} موضوع
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {field.duration}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-lg bg-cyber-card/60 border border-cyber-border/60 flex items-center justify-center
                  text-muted-foreground hover:text-neon-red hover:border-neon-red/30 transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Expand/Collapse controls */}
            <div className="flex items-center gap-2 mt-4">
              <button
                onClick={expandAll}
                className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1 px-2.5 py-1 rounded-md bg-cyber-darker/60 border border-cyber-border/50 transition-all duration-200"
              >
                <ChevronDown className="w-3 h-3" />
                توسيع الكل
              </button>
              <button
                onClick={collapseAll}
                className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1 px-2.5 py-1 rounded-md bg-cyber-darker/60 border border-cyber-border/50 transition-all duration-200"
              >
                <ChevronLeft className="w-3 h-3 rotate-90" />
                طي الكل
              </button>
            </div>
          </div>
        </div>

        {/* Timeline Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(92vh-160px)] custom-scrollbar">
          <div className="relative">
            {/* Glowing Vertical Timeline Line */}
            <div
              className="absolute right-[23px] top-3 bottom-3 w-[2px] rounded-full"
              style={{
                background: `linear-gradient(180deg, rgba(${neonRgb}, 0.6), rgba(${neonRgb}, 0.15) 80%, transparent)`,
                boxShadow: `0 0 8px rgba(${neonRgb}, 0.3)`,
              }}
            />

            {/* Steps */}
            <div className="space-y-5">
              {field.roadmap.map((step, idx) => {
                const isExpanded = expandedSteps.has(step.step)
                const isLast = idx === field.roadmap.length - 1

                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                  >
                    <div className="relative flex gap-5">
                      {/* Timeline Node — Glowing Circle */}
                      <div className="relative z-10 flex-shrink-0 mt-1">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center
                            transition-all duration-400 cursor-pointer border-2"
                          onClick={() => toggleStep(step.step)}
                          style={{
                            borderColor: isExpanded ? `rgba(${neonRgb}, 0.8)` : `rgba(${neonRgb}, 0.2)`,
                            background: isExpanded ? `rgba(${neonRgb}, 0.12)` : 'rgba(6,6,12,0.8)',
                            boxShadow: isExpanded ? `0 0 20px rgba(${neonRgb}, 0.35), 0 0 6px rgba(${neonRgb}, 0.2)` : 'none',
                          }}
                        >
                          {isExpanded ? (
                            <CheckCircle2 className="w-5 h-5" style={{ color: theme.neonHex }} />
                          ) : (
                            <span className="text-sm font-mono font-bold" style={{ color: `rgba(${neonRgb}, 0.7)` }}>{step.step}</span>
                          )}
                        </div>
                      </div>

                      {/* Step Card */}
                      <div className={`flex-1 ${isLast ? '' : 'pb-2'}`}>
                        <div
                          className="rounded-xl border p-4 transition-all duration-300 cursor-pointer"
                          onClick={() => toggleStep(step.step)}
                          style={{
                            background: isExpanded ? `rgba(${neonRgb}, 0.04)` : 'rgba(15,15,26,0.5)',
                            borderColor: isExpanded ? `rgba(${neonRgb}, 0.25)` : 'rgba(26,26,46,0.8)',
                            boxShadow: isExpanded ? `0 0 25px rgba(${neonRgb}, 0.08)` : 'none',
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <ChevronDown
                              className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                            />
                            <div className="flex items-center gap-2.5">
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-cyber-darker/80 text-muted-foreground border border-cyber-border/50">
                                الخطوة {step.step}
                              </span>
                              <h4
                                className="text-base font-bold transition-colors duration-200"
                                style={{ color: isExpanded ? theme.neonHex : 'var(--foreground)' }}
                              >
                                {step.title}
                              </h4>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                            {step.description}
                          </p>

                          {/* Always show topics as badges when expanded */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: 'easeOut' }}
                                className="overflow-hidden"
                              >
                                <div className="mt-3 pt-3 border-t border-cyber-border/40">
                                  <p className="text-[11px] text-muted-foreground mb-2.5 flex items-center gap-1.5">
                                    <Sparkles className="w-3 h-3" />
                                    المواضيع المشمولة
                                  </p>
                                  <div className="flex flex-wrap gap-2">
                                    {step.topics.map((topic, tIdx) => {
                                      const badgeColor = topicBadgeColors[(tIdx + idx) % topicBadgeColors.length]
                                      return (
                                        <motion.span
                                          key={tIdx}
                                          initial={{ opacity: 0, scale: 0.8 }}
                                          animate={{ opacity: 1, scale: 1 }}
                                          transition={{ duration: 0.2, delay: tIdx * 0.04 }}
                                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium border ${badgeColor.bg} ${badgeColor.text} ${badgeColor.border} transition-all duration-200 hover:scale-105`}
                                        >
                                          <span className="w-1 h-1 rounded-full bg-current opacity-60" />
                                          {topic}
                                        </motion.span>
                                      )
                                    })}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* End marker — Rocket */}
            <div className="relative flex gap-5 mt-5">
              <div className="relative z-10 flex-shrink-0 mt-1">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-neon-green/40 bg-cyber-darker/80"
                  style={{ boxShadow: '0 0 15px rgba(0,255,136,0.2)' }}
                >
                  <Rocket className="w-5 h-5 text-neon-green" />
                </div>
              </div>
              <div className="flex-1 pt-3">
                <p className="text-sm font-bold text-neon-green">ابدأ رحلتك الآن! 🚀</p>
                <p className="text-xs text-muted-foreground mt-0.5">أنت جاهز للبدء في هذا المسار</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ──────────────────────────────────────────────
   10. Header Component
   ────────────────────────────────────────────── */
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'bg-cyber-darker/90 backdrop-blur-xl border-b border-cyber-border shadow-lg shadow-black/20' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-neon-blue text-glow-blue" />
            <span className="text-xl font-bold tracking-tight">
              <span className="text-neon-blue text-glow-blue">Tech</span>
              <span className="text-foreground">Path</span>
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-neon-blue transition-colors duration-200 relative group/nav"
              >
                {link.label}
                <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-neon-blue transition-all duration-300 group-hover/nav:w-full" />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg
              bg-neon-blue/10 text-neon-blue border border-neon-blue/20
              hover:bg-neon-blue/20 hover:border-neon-blue/40 hover:glow-blue
              transition-all duration-300 text-sm font-medium">
              <Terminal className="w-4 h-4" />
              ابدأ الآن
            </button>
            <button
              className="md:hidden text-muted-foreground hover:text-neon-blue transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-cyber-darker/95 backdrop-blur-xl border-b border-cyber-border"
        >
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-sm text-muted-foreground hover:text-neon-blue transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg
              bg-neon-blue/10 text-neon-blue border border-neon-blue/20
              hover:bg-neon-blue/20 hover:border-neon-blue/40
              transition-all duration-300 text-sm font-medium mt-2">
              <Terminal className="w-4 h-4" />
              ابدأ الآن
            </button>
          </div>
        </motion.div>
      )}
    </header>
  )
}

/* ──────────────────────────────────────────────
   11. Hero Section
   ────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden cyber-grid">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-neon-purple/5 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-neon-green/3 rounded-full blur-[80px] animate-float" style={{ animationDelay: '4s' }} />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-neon-blue/10 to-transparent" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-l from-transparent via-neon-purple/10 to-transparent" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-sm mb-8"
        >
          <Rocket className="w-4 h-4" />
          <span>منصة تعليمية ديناميكية</span>
          <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6"
        >
          <span className="text-foreground">اكتشف مسارك في</span>
          <br />
          <span className="text-neon-blue text-glow-blue">عالم التكنولوجيا</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          مسارات تعلم شاملة مصممة بعناية مع خارطة طريق واضحة لكل مجال تقني.
          من البداية إلى الاحتراف، نحن معك في كل خطوة.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#fields"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl
              bg-neon-blue text-cyber-darker font-bold text-base
              hover:bg-neon-blue/90 hover:glow-blue-strong
              transition-all duration-300 shadow-lg shadow-neon-blue/20"
          >
            استكشف المجالات
            <ArrowRight className="w-5 h-5" />
          </a>
          <button className="flex items-center gap-2 px-8 py-3.5 rounded-xl
            bg-transparent text-foreground border border-cyber-border font-medium text-base
            hover:border-neon-purple/40 hover:text-neon-purple hover:bg-neon-purple/5
            transition-all duration-300">
            <Target className="w-5 h-5" />
            اختر مسارك
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1 p-4 rounded-xl bg-cyber-card/50 border border-cyber-border/50 backdrop-blur-sm"
            >
              <span className="text-neon-blue mb-1">{stat.icon}</span>
              <span className="text-2xl font-bold text-foreground font-mono">{stat.value}</span>
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs">استكشف</span>
          <div className="w-5 h-8 rounded-full border border-cyber-border flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-1.5 rounded-full bg-neon-blue"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   12. Fields Section — Dynamic Rendering
   ────────────────────────────────────────────── */
type SortOption = 'default' | 'difficulty-asc' | 'difficulty-desc' | 'name'

function FieldsSection() {
  const [fieldsData, setFieldsData] = useState<FieldData[]>(initialFieldsData)
  const [showModal, setShowModal] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>('default')
  const [filterDifficulty, setFilterDifficulty] = useState<number | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [roadmapFieldId, setRoadmapFieldId] = useState<number | null>(null)

  const openRoadmap = useCallback((fieldId: number) => {
    setRoadmapFieldId(fieldId)
  }, [])

  const closeModal = useCallback(() => {
    setRoadmapFieldId(null)
  }, [])

  const selectedField = roadmapFieldId !== null
    ? fieldsData.find((f) => f.id === roadmapFieldId) ?? null
    : null

  const renderFields = useCallback(() => {
    let data = [...fieldsData]

    if (filterDifficulty !== null) {
      data = data.filter((f) => f.difficulty_level === filterDifficulty)
    }

    switch (sortBy) {
      case 'difficulty-asc':
        data.sort((a, b) => a.difficulty_level - b.difficulty_level)
        break
      case 'difficulty-desc':
        data.sort((a, b) => b.difficulty_level - a.difficulty_level)
        break
      case 'name':
        data.sort((a, b) => a.title.localeCompare(b.title, 'ar'))
        break
    }

    return data
  }, [fieldsData, sortBy, filterDifficulty])

  const displayedFields = useMemo(() => renderFields(), [renderFields])

  const handleDelete = (id: number) => {
    setFieldsData((prev) => prev.filter((f) => f.id !== id))
  }

  const handleAdd = (field: FieldData) => {
    setFieldsData((prev) => [...prev, field])
  }

  const handleReset = () => {
    setFieldsData(initialFieldsData)
    setSortBy('default')
    setFilterDifficulty(null)
  }

  return (
    <section id="fields" className="relative py-24 cyber-grid">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-l from-transparent via-neon-blue/20 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full
            bg-neon-purple/10 border border-neon-purple/20 text-neon-purple text-xs mb-4">
            <Cpu className="w-3 h-3" />
            <span>{fieldsData.length} مجالات تقنية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
            <span className="text-foreground">اختر </span>
            <span className="text-neon-purple text-glow-purple">مجالك التقني</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            كل مجال يحتوي على مسار تعلم شامل مع خارطة طريق واضحة ومشاريع عملية
          </p>
        </motion.div>

        {/* Controls Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-between gap-3 mb-8 p-4 rounded-xl
            bg-cyber-card/60 border border-cyber-border/60 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg
                bg-neon-purple/10 text-neon-purple border border-neon-purple/20
                hover:bg-neon-purple/20 hover:border-neon-purple/40 hover:glow-purple
                transition-all duration-300 text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              إضافة مجال
            </button>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg
                border text-sm font-medium transition-all duration-300
                ${showFilters
                  ? 'bg-neon-blue/10 text-neon-blue border-neon-blue/30'
                  : 'bg-cyber-darker text-muted-foreground border-cyber-border hover:text-neon-blue hover:border-neon-blue/30'
                }`}
            >
              <Filter className="w-4 h-4" />
              فلترة وترتيب
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">
              عرض <span className="text-neon-blue font-mono font-bold">{displayedFields.length}</span> من {fieldsData.length}
            </span>
            {(sortBy !== 'default' || filterDifficulty !== null) && (
              <button
                onClick={handleReset}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs
                  text-neon-orange border border-neon-orange/20 bg-neon-orange/10
                  hover:bg-neon-orange/20 transition-all duration-200"
              >
                <XCircle className="w-3 h-3" />
                إعادة تعيين
              </button>
            )}
          </div>
        </motion.div>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mb-6"
            >
              <div className="p-4 rounded-xl bg-cyber-card border border-cyber-border space-y-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2 flex items-center gap-1">
                    <SortAsc className="w-4 h-4" />
                    ترتيب حسب
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { value: 'default' as SortOption, label: 'افتراضي' },
                      { value: 'difficulty-asc' as SortOption, label: 'الأسهل أولاً' },
                      { value: 'difficulty-desc' as SortOption, label: 'الأصعب أولاً' },
                      { value: 'name' as SortOption, label: 'الاسم' },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setSortBy(opt.value)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200
                          ${sortBy === opt.value
                            ? 'bg-neon-blue/15 text-neon-blue border-neon-blue/30'
                            : 'bg-cyber-darker text-muted-foreground border-cyber-border hover:text-foreground hover:border-cyber-border'
                          }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2 flex items-center gap-1">
                    <Filter className="w-4 h-4" />
                    فلترة حسب الصعوبة
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setFilterDifficulty(null)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200
                        ${filterDifficulty === null
                          ? 'bg-neon-green/15 text-neon-green border-neon-green/30'
                          : 'bg-cyber-darker text-muted-foreground border-cyber-border hover:text-foreground'
                        }`}
                    >
                      الكل
                    </button>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => (
                      <button
                        key={level}
                        onClick={() => setFilterDifficulty(level)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-all duration-200
                          ${filterDifficulty === level
                            ? `bg-gradient-to-l ${getDifficultyGradient(level)} text-white border-transparent`
                            : 'bg-cyber-darker text-muted-foreground border-cyber-border hover:text-foreground'
                          }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fields Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedFields.map((field, index) => (
              <FieldCard
                key={field.id}
                field={field}
                index={index}
                onDelete={handleDelete}
                onOpenRoadmap={openRoadmap}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {displayedFields.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-foreground mb-2">لا توجد مجالات</h3>
            <p className="text-muted-foreground mb-6">
              {filterDifficulty !== null
                ? 'لا يوجد مجالات بمستوى الصعوبة المحدد. جرّب فلتراً آخر.'
                : 'أضف مجالاً جديداً للبدء!'}
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg
                  bg-neon-purple/10 text-neon-purple border border-neon-purple/20
                  hover:bg-neon-purple/20 hover:border-neon-purple/40
                  transition-all duration-300 text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                إضافة مجال
              </button>
              {filterDifficulty !== null && (
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg
                    bg-cyber-darker text-foreground border border-cyber-border
                    hover:border-neon-blue/30 transition-all duration-300 text-sm font-medium"
                >
                  إعادة تعيين الفلاتر
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* JSON Data Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <details className="group">
            <summary className="flex items-center gap-2 cursor-pointer text-sm text-muted-foreground
              hover:text-neon-blue transition-colors duration-200 select-none">
              <Terminal className="w-4 h-4" />
              <span>عرض بيانات fieldsData (JSON)</span>
              <ChevronLeft className="w-4 h-4 transition-transform duration-200 group-open:-rotate-90" />
            </summary>
            <div className="mt-3 p-4 rounded-xl bg-cyber-darker border border-cyber-border overflow-x-auto max-h-96 overflow-y-auto">
              <pre className="text-xs font-mono text-neon-green leading-relaxed whitespace-pre-wrap" dir="ltr">
                {JSON.stringify(fieldsData, null, 2)}
              </pre>
            </div>
          </details>
        </motion.div>
      </div>

      {/* Add Field Modal */}
      <AnimatePresence>
        {showModal && (
          <AddFieldModal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            onAdd={handleAdd}
          />
        )}
      </AnimatePresence>

      {/* Roadmap Modal */}
      <AnimatePresence>
        {roadmapFieldId !== null && (
          <RoadmapModal
            isOpen={roadmapFieldId !== null}
            onClose={closeModal}
            field={selectedField}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

/* ──────────────────────────────────────────────
   13. Features Section
   ────────────────────────────────────────────── */
function FeaturesSection() {
  const features = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'محتوى بالعربية',
      description: 'محتوى تعليمي كامل باللغة العربية مع أمثلة عملية ومصطلحات تقنية معربة.',
      color: 'text-neon-blue',
      borderColor: 'border-neon-blue/20',
      bgHover: 'hover:border-neon-blue/30',
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'مشاريع حقيقية',
      description: 'طبّق ما تعلمته على مشاريع واقعية تحاكي بيئات العمل الفعلية.',
      color: 'text-neon-green',
      borderColor: 'border-neon-green/20',
      bgHover: 'hover:border-neon-green/30',
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'شهادات معتمدة',
      description: 'احصل على شهادات إتمام معترف بها تعزز سيرتك الذاتية ومسارك المهني.',
      color: 'text-neon-purple',
      borderColor: 'border-neon-purple/20',
      bgHover: 'hover:border-neon-purple/30',
    },
  ]

  return (
    <section className="relative py-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-l from-transparent via-neon-green/20 to-transparent" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full
            bg-neon-green/10 border border-neon-green/20 text-neon-green text-xs mb-4">
            <Zap className="w-3 h-3" />
            <span>لماذا TechPath؟</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
            <span className="text-foreground">تعلم بـ </span>
            <span className="text-neon-green text-glow-green">طريقة مختلفة</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            منصة مصممة لتمنحك أفضل تجربة تعليمية ممكنة
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group p-8 rounded-xl border ${feature.borderColor} bg-cyber-card
                ${feature.bgHover} transition-all duration-300 cursor-pointer`}
            >
              <div className={`${feature.color} mb-5`}>{feature.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   14. CTA Section
   ────────────────────────────────────────────── */
function CTASection() {
  return (
    <section className="relative py-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-l from-transparent via-neon-purple/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-purple/3 to-transparent" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6">
            <span className="text-foreground">جاهز لبدء </span>
            <span className="text-neon-purple text-glow-purple">رحلتك التقنية؟</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
            انضم لآلاف المتعلمين وابدأ مسارك اليوم. لا حاجة لبطاقة ائتمان.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="flex items-center gap-2 px-10 py-4 rounded-xl
              bg-neon-purple text-white font-bold text-lg
              hover:bg-neon-purple/90 hover:glow-purple-strong
              transition-all duration-300 shadow-lg shadow-neon-purple/20">
              ابدأ مجاناً
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 px-8 py-4 rounded-xl
              bg-transparent text-foreground border border-cyber-border font-medium text-base
              hover:border-neon-blue/40 hover:text-neon-blue hover:bg-neon-blue/5
              transition-all duration-300">
              تواصل معنا
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   15. Footer
   ────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="relative border-t border-cyber-border bg-cyber-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-7 h-7 text-neon-blue text-glow-blue" />
              <span className="text-xl font-bold tracking-tight">
                <span className="text-neon-blue">Tech</span>
                <span className="text-foreground">Path</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed mb-4">
              منصة مسارات التعلم التقنية تساعدك على اكتشاف مسارك في عالم التكنولوجيا
              مع خارطة طريق واضحة ومحتوى عربي شامل.
            </p>
            <div className="flex items-center gap-3">
              {['X', 'GH', 'DC', 'YT'].map((social) => (
                <div
                  key={social}
                  className="w-9 h-9 rounded-lg bg-cyber-card border border-cyber-border flex items-center justify-center
                    text-muted-foreground text-xs font-mono hover:text-neon-blue hover:border-neon-blue/30
                    transition-all duration-200 cursor-pointer"
                >
                  {social}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-foreground font-semibold text-sm mb-4">المنصة</h4>
            <ul className="space-y-2.5">
              {['المجالات', 'المسارات', 'المدونة', 'الأسئلة الشائعة'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-muted-foreground text-sm hover:text-neon-blue transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-foreground font-semibold text-sm mb-4">الدعم</h4>
            <ul className="space-y-2.5">
              {['مركز المساعدة', 'تواصل معنا', 'سياسة الخصوصية', 'الشروط والأحكام'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-muted-foreground text-sm hover:text-neon-blue transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-cyber-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">
            © 2025 TechPath. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span>صُنع بـ</span>
            <span className="text-neon-red">♥</span>
            <span>للمتعلمين العرب</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ──────────────────────────────────────────────
   16. Main Page
   ────────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-cyber-dark">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FieldsSection />
        <FeaturesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
