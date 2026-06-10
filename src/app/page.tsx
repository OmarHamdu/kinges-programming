'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft, Menu, X,
  Zap, Target, Users, ArrowRight, Star, Clock,
  BookOpen, Rocket, Terminal, Cpu, Lock, Globe,
  Database, Layers, TrendingUp, Plus, Trash2,
  Filter, SortAsc, XCircle, Sparkles, Map,
  CheckCircle2, Circle, ChevronDown, Milestone,
  Crown, Link2, Youtube, MessageCircle, Github,
  User, Search, FlaskConical
} from 'lucide-react'
import { useState, useEffect, useMemo, useCallback } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faShieldHalved, faCode, faBrain, faChartLine,
  faCloud, faMobileScreen, faWifi, faLink,
  faCodeBranch, faMicrochip, faRobot, faDatabase,
  faBug, faServer, faPalette, faGamepad,
  faWandMagicSparkles, faGears, faSitemap,
  faCubes, faVial
} from '@fortawesome/free-solid-svg-icons'
import {
  faReact, faPython, faAws, faDocker, faEthereum
} from '@fortawesome/free-brands-svg-icons'

/* ──────────────────────────────────────────────
   1. FontAwesome Icon Map
   ────────────────────────────────────────────── */
const iconMap: Record<string, any> = {
  faShieldHalved, faCode, faBrain, faChartLine, faCloud,
  faMobileScreen, faWifi, faLink, faCodeBranch, faMicrochip,
  faRobot, faDatabase, faBug, faServer, faPalette, faGamepad,
  faWandMagicSparkles, faGears, faSitemap, faCubes, faVial,
  faReact, faPython, faAws, faDocker, faEthereum,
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
  neonIce: {
    accent: 'text-neon-ice',
    gradient: 'from-neon-ice to-cyan-200',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(125,211,252,0.3)]',
    tagBg: 'bg-neon-ice/10',
    hoverBorder: 'group-hover:border-neon-ice/30',
    btnBg: 'bg-neon-ice/10',
    btnText: 'text-neon-ice',
    btnBorder: 'border-neon-ice/20',
    btnHoverBg: 'hover:bg-neon-ice/20',
    btnHoverBorder: 'hover:border-neon-ice/40',
    btnGlow: '',
    neonHex: '#7dd3fc',
    neonRgb: '125,211,252',
  },
  neonNavy: {
    accent: 'text-neon-navy',
    gradient: 'from-neon-navy to-indigo-400',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(99,102,241,0.3)]',
    tagBg: 'bg-neon-navy/10',
    hoverBorder: 'group-hover:border-neon-navy/30',
    btnBg: 'bg-neon-navy/10',
    btnText: 'text-neon-navy',
    btnBorder: 'border-neon-navy/20',
    btnHoverBg: 'hover:bg-neon-navy/20',
    btnHoverBorder: 'hover:border-neon-navy/40',
    btnGlow: '',
    neonHex: '#6366f1',
    neonRgb: '99,102,241',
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
  badge?: string
  roadmap: RoadmapStep[]
}

/* ──────────────────────────────────────────────
   4. fieldsData — 15 Comprehensive Fields
   ────────────────────────────────────────────── */
const initialFieldsData: FieldData[] = [
  {
    id: 1,
    title: 'تطوير واجهات الويب',
    description: 'إتقان بناء واجهات مستخدم حديثة وتفاعلية باستخدام أحدث تقنيات الـ Front-end',
    difficulty_level: 5,
    difficulty_label: 'متوسط',
    icon: 'faPalette',
    color_theme: 'neonBlue',
    students: '12.3K',
    duration: '7 أشهر',
    modules: 72,
    tag: 'Front-end',
    roadmap: [
      { step: 1, title: 'أساسيات الويب', description: 'تأسيس قوي في HTML5 و CSS3 وفهم بنية صفحات الويب والدلالات Semantic.', topics: ['HTML5 & Semantic Markup', 'CSS3 Fundamentals', 'Browser DevTools', 'Accessibility (a11y)'] },
      { step: 2, title: 'CSS المتقدم والتخطيط', description: 'إتقان Flexbox و Grid والتصميم المتجاوب والـ Animations والحركات.', topics: ['Flexbox & CSS Grid', 'Responsive Design', 'CSS Animations & Transitions', 'CSS Variables & Custom Properties'] },
      { step: 3, title: 'JavaScript العميق', description: 'فهم عميق لـ JS من الأساسيات إلى الـ Async والموديولات والـ DOM.', topics: ['ES6+ Features', 'DOM Manipulation & Events', 'Async/Await & Promises', 'Modules & Bundling'] },
      { step: 4, title: 'React الأساسي', description: 'بناء مكونات React وإدارة الحالة المحلية والـ Hooks الأساسية.', topics: ['JSX & Components', 'useState & useEffect', 'Props & Component Composition', 'Conditional Rendering & Lists'] },
      { step: 5, title: 'React المتقدم', description: 'إدارة الحالة المعقدة والـ Custom Hooks وتحسين الأداء.', topics: ['useReducer & useContext', 'Custom Hooks', 'React.memo & useMemo', 'Zustand / Redux Toolkit'] },
      { step: 6, title: 'Next.js والتقديم', description: 'بناء تطبيقات SSR/SSG مع Next.js والـ App Router والتحسين.', topics: ['App Router & Layouts', 'SSR / SSG / ISR', 'API Routes & Server Actions', 'Image & Font Optimization'] },
      { step: 7, title: 'الاختبار والنشر', description: 'كتابة الاختبارات وإعداد CI/CD ونشر التطبيقات ومراقبة الأداء.', topics: ['Jest & React Testing Library', 'Cypress E2E Tests', 'Vercel / AWS Deployment', 'Lighthouse & Performance Audit'] },
    ],
  },
  {
    id: 2,
    title: 'تطوير خوادم الويب',
    description: 'بناء خوادم و APIs قوية وقابلة للتوسع باستخدام Node.js أو Python',
    difficulty_level: 6,
    difficulty_label: 'متوسط-متقدم',
    icon: 'faServer',
    color_theme: 'neonOrange',
    students: '9.5K',
    duration: '8 أشهر',
    modules: 84,
    tag: 'Back-end',
    roadmap: [
      { step: 1, title: 'أساسيات البرمجة', description: 'اختر مسارك: Node.js أو Python وتعلم الأساسيات الصلبة.', topics: ['Node.js / Python Basics', 'Data Structures & Algorithms', 'Package Managers (npm/pip)', 'CLI & Scripting'] },
      { step: 2, title: 'قواعد البيانات', description: 'إتقان SQL و NoSQL ونمذجة البيانات والعلاقات.', topics: ['PostgreSQL & MySQL', 'MongoDB & Document DBs', 'ORMs (Prisma / SQLAlchemy)', 'Database Design & Normalization'] },
      { step: 3, title: 'تصميم REST APIs', description: 'بناء APIs احترافية مع توثيق ورسائل خطأ واضحة.', topics: ['REST Principles & Best Practices', 'Express.js / FastAPI', 'Input Validation & Error Handling', 'Swagger / OpenAPI Documentation'] },
      { step: 4, title: 'المصادقة والتفويض', description: 'تأمين الـ APIs مع JWT و OAuth وإدارة الصلاحيات.', topics: ['JWT & Session Management', 'OAuth 2.0 & Social Login', 'Role-Based Access Control', 'Password Hashing & Security'] },
      { step: 5, title: 'التخزين المؤقت والطوابير', description: 'تحسين الأداء مع Redis و Message Queues.', topics: ['Redis Caching Strategies', 'Message Queues (RabbitMQ / Bull)', 'Rate Limiting & Throttling', 'WebSocket & Real-time'] },
      { step: 6, title: 'الخدمات المصغرة والحاويات', description: 'بناء معمارية Microservices مع Docker و Kubernetes.', topics: ['Docker & Containerization', 'Kubernetes Basics', 'Microservices Patterns', 'gRPC & Event-Driven Architecture'] },
      { step: 7, title: 'CI/CD والمراقبة', description: 'أتمتة النشر ومراقبة الخوادم والتنبيهات.', topics: ['GitHub Actions / GitLab CI', 'Logging & Monitoring (Grafana)', 'Auto-scaling & Load Balancing', 'Incident Response & On-call'] },
    ],
  },
  {
    id: 3,
    title: 'تطوير الويب المتكامل',
    description: 'الجمع بين Front-end و Back-end لبناء تطبيقات ويب كاملة من الصفر حتى الإنتاج',
    difficulty_level: 7,
    difficulty_label: 'متقدم',
    icon: 'faCodeBranch',
    color_theme: 'neonBlue',
    students: '7.8K',
    duration: '10 أشهر',
    modules: 96,
    tag: 'Full-Stack',
    roadmap: [
      { step: 1, title: 'أساسيات الويب الشاملة', description: 'تأسيس قوي في كل من Front-end و Back-end مع فهم HTTP والويب.', topics: ['HTML/CSS/JS Deep Dive', 'HTTP Protocol & REST', 'Git & Version Control', 'Command Line Mastery'] },
      { step: 2, title: 'أطر عمل الواجهة', description: 'إتقان React مع إدارة الحالة والتوجيه.', topics: ['React + TypeScript', 'State Management (Zustand)', 'Client-side Routing', 'API Integration & Fetching'] },
      { step: 3, title: 'الخوادم و APIs', description: 'بناء APIs قوية مع Node.js وقواعد البيانات.', topics: ['Express.js / Fastify', 'Database Design with Prisma', 'Authentication (JWT/OAuth)', 'File Upload & Processing'] },
      { step: 4, title: 'قواعد البيانات والتخزين', description: 'إتقان SQL و NoSQL والـ Caching والـ Migration.', topics: ['PostgreSQL Advanced Queries', 'Redis for Caching & Sessions', 'Database Migrations', 'Data Modeling Patterns'] },
      { step: 5, title: 'DevOps والنشر', description: 'إعداد بيئات الإنتاج مع Docker والـ CI/CD والمراقبة.', topics: ['Docker & Docker Compose', 'CI/CD Pipelines', 'Cloud Providers (AWS/Vercel)', 'Monitoring & Error Tracking'] },
      { step: 6, title: 'تصميم النظم والمشاريع', description: 'بناء مشاريع كاملة وتعلم تصميم النظم والتحجيم.', topics: ['System Design Fundamentals', 'Scalability Patterns', 'Full-Stack Capstone Project', 'Code Review & Best Practices'] },
    ],
  },
  {
    id: 4,
    title: 'تطوير تطبيقات الموبايل',
    description: 'بناء تطبيقات موبايل متعددة المنصات باستخدام React Native أو Flutter',
    difficulty_level: 6,
    difficulty_label: 'متوسط-متقدم',
    icon: 'faMobileScreen',
    color_theme: 'neonGreen',
    students: '6.4K',
    duration: '7 أشهر',
    modules: 64,
    tag: 'Mobile',
    roadmap: [
      { step: 1, title: 'أساسيات البرمجة والموبايل', description: 'فهم بيئات تطوير الموبايل والفرق بين المنصات المختلفة.', topics: ['Mobile Dev Landscape', 'JavaScript/TypeScript Refresher', 'React Fundamentals', 'Mobile UI/UX Principles'] },
      { step: 2, title: 'React Native الأساسي', description: 'بناء واجهات مع React Native ومكوناتها الأساسية.', topics: ['Expo & React Native Setup', 'Core Components (View, Text, Image)', 'StyleSheet & Flexbox', 'Navigation (React Navigation)'] },
      { step: 3, title: 'التصميم وتجربة المستخدم', description: 'تصميم واجهات جذابة ومتجاوبة لمنصات iOS و Android.', topics: ['Platform-specific Design', 'Responsive Layouts', 'Custom Animations (Reanimated)', 'Dark Mode & Theming'] },
      { step: 4, title: 'إدارة الحالة والبيانات', description: 'إدارة حالة التطبيق والاتصال بالـ APIs والتخزين المحلي.', topics: ['State Management (Zustand/MobX)', 'API Integration & Fetching', 'AsyncStorage & SQLite', 'Offline-first Architecture'] },
      { step: 5, title: 'الميزات الأصلية', description: 'الوصول لميزات الجهاز مثل الكاميرا والـ GPS والإشعارات.', topics: ['Camera & Image Picker', 'Geolocation & Maps', 'Push Notifications', 'Biometric Authentication'] },
      { step: 6, title: 'الاختبار والنشر', description: 'اختبار التطبيق ونشره على متجري App Store و Google Play.', topics: ['Unit & Integration Testing', 'E2E Testing (Detox)', 'App Store Submission', 'OTA Updates & Analytics'] },
    ],
  },
  {
    id: 5,
    title: 'تعلم الآلة والشبكات العصبية',
    description: 'تعمق في تعلم الآلة والشبكات العصبية ومعالجة اللغات ورؤية الحاسوب لبناء أنظمة ذكية',
    difficulty_level: 9,
    difficulty_label: 'خبير',
    icon: 'faBrain',
    color_theme: 'neonPurple',
    students: '5.7K',
    duration: '12 شهر',
    modules: 92,
    tag: 'AI/ML',
    roadmap: [
      { step: 1, title: 'الرياضيات لتعلم الآلة', description: 'بناء أساس رياضي قوي في الجبر الخطي والاحتمالات والتفاضل.', topics: ['Linear Algebra & Matrices', 'Probability & Bayes Theorem', 'Calculus & Gradient Descent', 'Optimization Techniques'] },
      { step: 2, title: 'Python لعلوم البيانات', description: 'إتقان Python والأدوات الأساسية لتحليل البيانات.', topics: ['Python Advanced Concepts', 'NumPy & Pandas', 'Jupyter Notebooks', 'Data Cleaning & Preprocessing'] },
      { step: 3, title: 'تعلم الآلة الكلاسيكي', description: 'فهم خوارزميات التعلم التقليدية والتدريب والتقييم.', topics: ['Supervised Learning (SVM, RF)', 'Unsupervised Learning (K-Means)', 'Cross-Validation & Metrics', 'Scikit-learn Pipelines'] },
      { step: 4, title: 'التعلم العميق', description: 'بناء شبكات عصبية عميقة مع PyTorch أو TensorFlow.', topics: ['Neural Networks Fundamentals', 'CNN & Image Classification', 'RNN & LSTM Sequences', 'PyTorch / TensorFlow'] },
      { step: 5, title: 'معالجة اللغات الطبيعية', description: 'تقنيات NLP المتقدمة ونماذج Transformers و LLMs.', topics: ['Text Processing & Tokenization', 'Word Embeddings & Transformers', 'Fine-tuning LLMs', 'Prompt Engineering & RAG'] },
      { step: 6, title: 'رؤية الحاسوب', description: 'تطبيقات CV من الكشف عن الأجسام إلى التوليد.', topics: ['Object Detection (YOLO)', 'Image Segmentation', 'GANs & Image Generation', 'Video Analysis'] },
      { step: 7, title: 'MLOps والإنتاج', description: 'نشر نماذج تعلم الآلة في الإنتاج ومراقبتها وتحديثها.', topics: ['Model Serving & APIs', 'MLflow & Experiment Tracking', 'Model Monitoring & Drift', 'Responsible ML & Ethics'] },
    ],
  },
  {
    id: 6,
    title: 'علم البيانات والتحليلات',
    description: 'تحليل البيانات الضخمة وبناء النماذج التنبؤية واستخراج الرؤى القيمة',
    difficulty_level: 7,
    difficulty_label: 'متقدم',
    icon: 'faChartLine',
    color_theme: 'neonGreen',
    students: '8.2K',
    duration: '8 أشهر',
    modules: 68,
    tag: 'بيانات',
    roadmap: [
      { step: 1, title: 'الإحصاء والاحتمالات', description: 'بناء أساس إحصائي قوي لفهم البيانات واستخلاص النتائج.', topics: ['Descriptive Statistics', 'Probability Distributions', 'Hypothesis Testing', 'Confidence Intervals'] },
      { step: 2, title: 'معالجة البيانات مع Python', description: 'إتقان أدوات تحليل ومعالجة البيانات.', topics: ['Python & Pandas Mastery', 'Data Wrangling & Cleaning', 'SQL Advanced Queries', 'Data Types & Schema Design'] },
      { step: 3, title: 'التصوير البياني', description: 'بناء تصورات متقدمة تفاعلية لتمثيل البيانات.', topics: ['Matplotlib & Seaborn', 'Plotly & Interactive Charts', 'Dashboarding with Streamlit', 'Geospatial Visualization'] },
      { step: 4, title: 'تعلم الآلة للتحليلات', description: 'تطبيق خوارزميات ML على مشاكل أعمال واقعية.', topics: ['Regression & Classification', 'Clustering & Segmentation', 'Time Series Forecasting', 'A/B Testing & Experimentation'] },
      { step: 5, title: 'البيانات الضخمة', description: 'معالجة كميات ضخمة من البيانات مع أدوات Big Data.', topics: ['Apache Spark & PySpark', 'Data Lake Architecture', 'ETL Pipelines', 'Cloud Data (AWS/GCP)'] },
      { step: 6, title: 'ذكاء الأعمال والسرد', description: 'تحويل البيانات لقرارات أعمال مع Storytelling و BI.', topics: ['Business Intelligence Tools', 'Data Storytelling', 'KPI Design & Metrics', 'Executive Reporting & Dashboards'] },
    ],
  },
  {
    id: 7,
    title: 'الأمن السيبراني الهجومي',
    description: 'تعلم تقنيات الاختراق الأخلاقي والاستغلال واختبار الأمان من منظور المهاجم',
    difficulty_level: 9,
    difficulty_label: 'خبير',
    icon: 'faBug',
    color_theme: 'neonRed',
    students: '3.1K',
    duration: '9 أشهر',
    modules: 78,
    tag: 'Red Team',
    roadmap: [
      { step: 1, title: 'أساسيات الشبكات والأنظمة', description: 'فهم عميق لبنية الشبكات والبروتوكولات ونظام Linux.', topics: ['OSI & TCP/IP Models', 'Network Protocols & Ports', 'Linux Administration & CLI', 'Bash Scripting'] },
      { step: 2, title: 'الاستطلاع وجمع المعلومات', description: 'تقنيات OSINT والفحص لاكتشاف الأهداف ونقاط الضعف.', topics: ['Passive & Active Recon', 'OSINT Techniques & Tools', 'Nmap & Network Scanning', 'DNS & Subdomain Enumeration'] },
      { step: 3, title: 'تقييم الثغرات', description: 'اكتشاف وتصنيف الثغرات الأمنية وتقييم خطورتها.', topics: ['Vulnerability Scanning (Nessus)', 'CVE Analysis & Exploit-DB', 'Web Vulnerability Scanning', 'Misconfiguration Detection'] },
      { step: 4, title: 'تقنيات الاستغلال', description: 'تعلم استغلال الثغرات مع Metasploit وأدوات أخرى.', topics: ['Metasploit Framework', 'Privilege Escalation (Linux/Win)', 'Buffer Overflow Basics', 'Password Attacks & Cracking'] },
      { step: 5, title: 'أمان تطبيقات الويب', description: 'اختبار أمان تطبيقات الويب و OWASP Top 10.', topics: ['SQL Injection & XSS', 'CSRF & SSRF Attacks', 'API Security Testing', 'Burp Suite & OWASP ZAP'] },
      { step: 6, title: 'عمليات الفريق الأحمر', description: 'تنفيذ عمليات Red Team كاملة وكتابة التقارير.', topics: ['Active Directory Attacks', 'Social Engineering', 'Red Team Engagement Planning', 'Reporting & Remediation Guidance'] },
    ],
  },
  {
    id: 8,
    title: 'الأمن السيبراني الدفاعي',
    description: 'بناء وتشغيل أنظمة الدفاع السيبراني ومراقبة التهديدات والاستجابة للحوادث',
    difficulty_level: 8,
    difficulty_label: 'متقدم جداً',
    icon: 'faShieldHalved',
    color_theme: 'neonBlue',
    students: '2.8K',
    duration: '8 أشهر',
    modules: 72,
    tag: 'Blue Team',
    roadmap: [
      { step: 1, title: 'أساسيات الأمن والشبكات', description: 'تأسيس قوي في مبادئ الأمن والشبكات والتهديدات.', topics: ['Security Fundamentals (CIA)', 'Network Architecture & Firewalls', 'Linux & Windows Security', 'Security Frameworks (NIST)'] },
      { step: 2, title: 'المراقبة الأمنية و SIEM', description: 'إعداد أنظمة مراقبة الأمن وجمع وتحليل السجلات.', topics: ['SIEM Architecture & Setup', 'Log Collection & Parsing', 'Security Alerts & Correlation', 'Splunk / ELK Stack'] },
      { step: 3, title: 'الاستجابة للحوادث', description: 'التعامل مع الحوادث الأمنية والتحقيق الجنائي الرقمي.', topics: ['Incident Response Lifecycle', 'Digital Forensics Techniques', 'Memory & Disk Analysis', 'Evidence Collection & Chain of Custody'] },
      { step: 4, title: 'الاستخبارات التهديدية', description: 'تتبع التهديدات المتقدمة والبحث عنها (Threat Hunting).', topics: ['Threat Intelligence Platforms', 'IOC & TTP Analysis', 'MITRE ATT&CK Framework', 'Proactive Threat Hunting'] },
      { step: 5, title: 'أمان السحابة والتحصين', description: 'تأمين البنية التحتية السحابية وتحصين الأنظمة.', topics: ['AWS/Azure Security', 'Container Security (Docker/K8s)', 'Hardening Benchmarks (CIS)', 'Zero Trust Architecture'] },
      { step: 6, title: 'هندسة الأمن والامتثال', description: 'تصميم بنية أمنية شاملة وضمان الامتثال التنظيمي.', topics: ['Security Architecture Design', 'Compliance (GDPR, PCI-DSS)', 'Risk Assessment & Management', 'Security Awareness Programs'] },
    ],
  },
  {
    id: 9,
    title: 'تصميم واجهات وتجربة المستخدم',
    description: 'إتقان تصميم واجهات المستخدم وتجربة الاستخدام من البحث إلى النماذج التفاعلية',
    difficulty_level: 4,
    difficulty_label: 'متوسط',
    icon: 'faWandMagicSparkles',
    color_theme: 'neonPink',
    students: '10.1K',
    duration: '6 أشهر',
    modules: 56,
    tag: 'UI/UX',
    badge: 'مطلوب',
    roadmap: [
      { step: 1, title: 'أساسيات التصميم', description: 'تأسيس قوي في مبادئ التصميم البصري ونظرية الألوان والطباعة والتكوين.', topics: ['Design Principles & Gestalt', 'Color Theory & Psychology', 'Typography & Hierarchy', 'Composition & Layout'] },
      { step: 2, title: 'أبحاث المستخدمين', description: 'تعلم منهجيات البحث لفهم احتياجات المستخدمين وسلوكياتهم ودوافعهم.', topics: ['User Interviews & Surveys', 'Personas & Empathy Maps', 'Journey Mapping', 'Competitive Analysis'] },
      { step: 3, title: 'تصميم واجهات المستخدم (UI)', description: 'إتقان أدوات التصميم وبناء أنظمة مكونات متسقة واحترافية.', topics: ['Figma Mastery', 'Component Libraries & Design Systems', 'Responsive & Adaptive Design', 'Accessibility Standards (WCAG)'] },
      { step: 4, title: 'تصميم تجربة المستخدم (UX)', description: 'تصميم تدفقات المستخدم وهيكلة المعلومات والسلكفرام والنماذج الأولية.', topics: ['Information Architecture', 'Wireframing & User Flows', 'Interaction Design Patterns', 'Heuristic Evaluation'] },
      { step: 5, title: 'النماذج التفاعلية والحركات', description: 'بناء نماذج تفاعلية متقدمة مع حركات دقيقة وانتقالات سلسة.', topics: ['High-fidelity Prototyping', 'Micro-interactions & Animations', 'Figma Prototyping & Smart Animate', 'Lottie & Motion Design'] },
      { step: 6, title: 'اختبار الاستخدام والتحليل', description: 'إجراء اختبارات الاستخدام وتحليل البيانات لتحسين التصميم.', topics: ['Usability Testing Methods', 'A/B Testing & Analytics', 'Heatmaps & Session Recording', 'Data-driven Design Decisions'] },
      { step: 7, title: 'بناء معرض الأعمال', description: 'توثيق المشاريع في دراسات حالة احترافية والاستعداد لسوق العمل.', topics: ['Case Study Writing', 'Portfolio Website Design', 'Design Presentation Skills', 'Freelancing & Job Hunting'] },
    ],
  },
  {
    id: 10,
    title: 'هندسة العمليات والحوسبة السحابية',
    description: 'إتقان DevOps والبنية التحتية ككود والحاويات والتنسيق والخدمات السحابية',
    difficulty_level: 7,
    difficulty_label: 'متقدم',
    icon: 'faGears',
    color_theme: 'neonGreen',
    students: '4.9K',
    duration: '9 أشهر',
    modules: 82,
    tag: 'DevOps',
    badge: 'متقدم',
    roadmap: [
      { step: 1, title: 'أساسيات Linux والشبكات', description: 'بناء أساس قوي في إدارة Linux والشبكات وسطر الأوامر.', topics: ['Linux Administration & CLI', 'Networking & DNS & HTTP', 'Bash Scripting & Automation', 'SSH & Security Basics'] },
      { step: 2, title: 'Git وتحكم الإصدارات', description: 'إتقان Git واستراتيجيات التفريع وسير عمل الفرق.', topics: ['Git Advanced Workflows', 'Branching Strategies (GitFlow/Trunk)', 'Code Review Practices', 'Monorepo vs Polyrepo'] },
      { step: 3, title: 'الحاويات و Docker', description: 'بناء وإدارة الحاويات مع Docker و Docker Compose.', topics: ['Docker Fundamentals & Dockerfile', 'Multi-stage Builds & Optimization', 'Docker Compose & Networking', 'Container Registry & Security'] },
      { step: 4, title: 'التنسيق مع Kubernetes', description: 'نشر وإدارة التطبيقات الموزعة باستخدام Kubernetes.', topics: ['K8s Architecture & Core Concepts', 'Pods, Services & Deployments', 'ConfigMaps, Secrets & Ingress', 'Helm Charts & Operators'] },
      { step: 5, title: 'CI/CD والبنية التحتية ككود', description: 'أتمتة خطوط الأنابيب وإدارة البنية التحتية بالكود.', topics: ['GitHub Actions / GitLab CI', 'Terraform & IaC Principles', 'ArgoCD & GitOps', 'Pipeline Security & Scanning'] },
      { step: 6, title: 'الخدمات السحابية', description: 'تصميم وإدارة البنية التحتية على AWS أو GCP أو Azure.', topics: ['AWS Core Services (EC2, S3, RDS)', 'Cloud Architecture Patterns', 'Cost Optimization Strategies', 'Serverless & Lambda Functions'] },
      { step: 7, title: 'المراقبة والاستجابة للحوادث', description: 'إعداد أنظمة المراقبة والتنبيهات والاستجابة الفعالة للحوادث.', topics: ['Prometheus & Grafana', 'ELK Stack & Log Management', 'Alerting & On-call Practices', 'SLOs, SLIs & Error Budgets'] },
      { step: 8, title: 'أمان DevOps والامتثال', description: 'دمج الأمان في خطوط الأنابيب وضمان الامتثال التنظيمي.', topics: ['DevSecOps Practices', 'Container Image Scanning', 'Secrets Management (Vault)', 'Compliance Automation & Audit'] },
    ],
  },
  {
    id: 11,
    title: 'تطوير الألعاب',
    description: 'تعلم بناء الألعاب ثنائية وثلاثية الأبعاد باستخدام Unity و Unreal',
    difficulty_level: 8,
    difficulty_label: 'متقدم جداً',
    icon: 'faGamepad',
    color_theme: 'neonYellow',
    students: '3.6K',
    duration: '10 أشهر',
    modules: 88,
    tag: 'Game Dev',
    badge: 'جديد',
    roadmap: [
      { step: 1, title: 'أساسيات تطوير الألعاب', description: 'فهم مبادئ تطوير الألعاب وحلقة اللعبة والرياضيات الأساسية.', topics: ['Game Design Fundamentals', 'Game Loop & Architecture', 'Math for Games (Vectors, Matrices)', 'Game Engines Landscape'] },
      { step: 2, title: 'محرك Unity و C#', description: 'بناء ألعاب مع Unity وإتقان البرمجة بـ C#.', topics: ['Unity Editor & Workflow', 'C# Scripting in Unity', 'GameObjects & Components', 'Scenes & Prefabs'] },
      { step: 3, title: 'الفيزياء والرسومات', description: 'تطبيق الفيزياء الواقعية والشيدرز والمواد في الألعاب.', topics: ['Physics Engine & Colliders', 'Rigidbodies & Raycasting', 'Shader Graph & Materials', 'Lighting & Post-processing'] },
      { step: 4, title: 'تصميم المستويات والعوالم', description: 'بناء مستويات ممتعة وبيئات لعب جذابة.', topics: ['Level Design Principles', 'Procedural Generation', 'Environment Art & Terrain', 'Navigation & Pathfinding'] },
      { step: 5, title: 'الذكاء الآلي في الألعاب', description: 'برمجة سلوك الشخصيات والأعداء بشجرة السلوك والحالات.', topics: ['Behavior Trees & FSM', 'NPC AI & Pathfinding (A*)', 'Flocking & Group Behaviors', 'Machine Learning in Games (ML-Agents)'] },
      { step: 6, title: 'اللعب الجماعي والشبكات', description: 'بناء أنظمة متعددة اللاعبين ومعماريات الخوادم.', topics: ['Multiplayer Architecture', 'Netcode & State Synchronization', 'Server-authoritative Design', 'Matchmaking & Lobbies'] },
      { step: 7, title: 'الصوت والتأثيرات البصرية', description: 'إضافة مؤثرات صوتية وبصرية احترافية للعبة.', topics: ['Audio Design & Mixing', 'Particle Systems & VFX', 'Cinematics & Cutscenes', 'UI/UX for Games'] },
      { step: 8, title: 'النشر والتحسين والتوزيع', description: 'تحسين الأداء ونشر اللعبة على المنصات المختلفة.', topics: ['Performance Profiling & Optimization', 'Platform-specific Builds', 'Monetization Strategies', 'Steam / Mobile Store Publishing'] },
    ],
  },
  {
    id: 12,
    title: 'إدارة المنتجات الرقمية',
    description: 'تعلم قيادة المنتجات الرقمية من الفكرة إلى الإطلاق والنمو',
    difficulty_level: 6,
    difficulty_label: 'متوسط-متقدم',
    icon: 'faSitemap',
    color_theme: 'neonIce',
    students: '5.3K',
    duration: '6 أشهر',
    modules: 52,
    tag: 'Product',
    badge: 'شائع',
    roadmap: [
      { step: 1, title: 'أساسيات إدارة المنتجات', description: 'فهم دور مدير المنتج ودورة حياة المنتج وأساسيات السوق.', topics: ['Product Manager Role & Responsibilities', 'Product Lifecycle Management', 'Market Research & Competitor Analysis', 'Business Model Canvas'] },
      { step: 2, title: 'استراتيجية المنتج', description: 'بناء رؤية واستراتيجية واضحة للمنتج وتحديد الأهداف.', topics: ['Product Vision & Strategy', 'OKRs & KPIs Setting', 'Roadmap Planning & Prioritization', 'Stakeholder Management'] },
      { step: 3, title: 'اكتشاف المنتج والتحقق', description: 'التحقق من فرضيات المنتج وبناء ما يحتاجه المستخدمون فعلاً.', topics: ['Product Discovery Frameworks', 'User Interviews & Validation', 'MVP & Lean Startup Methodology', 'Problem-Solution Fit'] },
      { step: 4, title: 'تخطيط وتصميم التجربة', description: 'التعاون مع فريق التصميم وكتابة متطلبات المستخدم بوضوح.', topics: ['User Stories & Acceptance Criteria', 'Wireframes & UX Collaboration', 'PRD Writing (Product Requirements)', 'Backlog Grooming & Sprint Planning'] },
      { step: 5, title: 'التحليل والبيانات', description: 'اتخاذ قرارات مبنية على البيانات وتحليل المقاييس الرئيسية.', topics: ['Product Analytics Tools (Amplitude, Mixpanel)', 'A/B Testing & Experimentation', 'Funnel Analysis & Retention', 'Data-driven Decision Making'] },
      { step: 6, title: 'إطلاق المنتج', description: 'التخطيط للاطلاق والتنسيق بين الفرق وضمان النجاح.', topics: ['Go-to-Market Strategy', 'Launch Checklist & Coordination', 'Marketing & Growth Collaboration', 'Post-launch Monitoring'] },
      { step: 7, title: 'النمو والتحسين المستمر', description: 'قياس النجاح وتحسين المنتج باستمرار واستراتيجيات النمو.', topics: ['Growth Hacking Strategies', 'Churn Analysis & Retention', 'Feature Prioritization (RICE, ICE)', 'Product-Led Growth'] },
    ],
  },
  {
    id: 13,
    title: 'هندسة البيانات',
    description: 'بناء وإدارة أنابيب البيانات ومستودعاتها ومعالجة البيانات الضخمة',
    difficulty_level: 7,
    difficulty_label: 'متقدم',
    icon: 'faCubes',
    color_theme: 'neonPurple',
    students: '3.8K',
    duration: '9 أشهر',
    modules: 76,
    tag: 'Data Eng',
    badge: 'متقدم',
    roadmap: [
      { step: 1, title: 'أساسيات البيانات والبرمجة', description: 'بناء أساس قوي في Python و SQL وتنسيقات البيانات المختلفة.', topics: ['Python for Data Engineering', 'SQL Deep Dive (Joins, Window Functions)', 'Data Formats (CSV, JSON, Parquet)', 'Linux & CLI for Data Pipelines'] },
      { step: 2, title: 'قواعد البيانات المتقدمة', description: 'إتقان قواعد البيانات العلائقية وغير العلائقية ونمذجة البيانات.', topics: ['PostgreSQL Advanced & Partitioning', 'MongoDB & Document Databases', 'Data Modeling & Schema Design', 'Database Performance Tuning'] },
      { step: 3, title: 'معالجة البيانات و ETL', description: 'بناء أنابيب استخراج وتحويل وتحميل البيانات بأدوات احترافية.', topics: ['ETL/ELT Pipeline Design', 'Apache Airflow & Orchestration', 'Data Transformation (dbt)', 'Error Handling & Idempotency'] },
      { step: 4, title: 'معالجة البيانات الضخمة', description: 'التعامل مع كميات ضخمة من البيانات باستخدام أدوات Big Data.', topics: ['Apache Spark & PySpark', 'Hadoop Ecosystem (HDFS, Hive)', 'Distributed Computing Concepts', 'Batch vs Stream Processing'] },
      { step: 5, title: 'مستودعات البيانات وبحيراتها', description: 'تصميم مستودعات بيانات وبحيرات بيانات على السحابة.', topics: ['Data Warehouse Design (Snowflake, BigQuery)', 'Data Lake Architecture (S3, ADLS)', 'Dimensional Modeling (Star Schema)', 'Lakehouse Pattern (Databricks)'] },
      { step: 6, title: 'البث والمعالجة الآنية', description: 'معالجة البيانات في الوقت الحقيقي مع Kafka وأنظمة البث.', topics: ['Apache Kafka & Event Streaming', 'Stream Processing (Flink, Spark Streaming)', 'Change Data Capture (CDC)', 'Real-time Dashboarding'] },
      { step: 7, title: 'هندسة البنية التحتية للبيانات', description: 'تصميم بنية تحتية متكاملة للبيانات مع DataOps والحوكمة.', topics: ['Cloud Data Infrastructure (AWS/GCP)', 'DataOps & CI/CD for Data', 'Data Governance & Cataloging', 'Data Quality & Lineage'] },
      { step: 8, title: 'أمن وخصوصية البيانات', description: 'تأمين البيانات وضمان الخصوصية والامتثال التنظيمي.', topics: ['Data Encryption & Masking', 'Access Control & RBAC', 'Privacy Regulations (GDPR, CCPA)', 'Data Compliance Automation'] },
    ],
  },
  {
    id: 14,
    title: 'اختبار البرمجيات وضمان الجودة',
    description: 'إتقان منهجيات اختبار البرمجيات من الاختبار اليدوي إلى الأتمتة',
    difficulty_level: 5,
    difficulty_label: 'متوسط',
    icon: 'faVial',
    color_theme: 'neonOrange',
    students: '4.2K',
    duration: '7 أشهر',
    modules: 62,
    tag: 'QA',
    badge: 'مطلوب',
    roadmap: [
      { step: 1, title: 'أساسيات اختبار البرمجيات', description: 'فهم مبادئ الاختبار وأنواعه ودورة حياة تطوير البرمجيات.', topics: ['Testing Fundamentals & Principles', 'Test Types (Unit, Integration, E2E)', 'SDLC & Testing Lifecycle', 'Bug Lifecycle & Defect Tracking'] },
      { step: 2, title: 'الاختبار اليدوي وتصميم الاختبارات', description: 'كتابة حالات اختبار فعالة وإجراء اختبارات استكشافية شاملة.', topics: ['Test Case Design Techniques', 'Equivalence & Boundary Value Analysis', 'Exploratory Testing & Session-based', 'Test Planning & Strategy Documents'] },
      { step: 3, title: 'أتمتة الاختبار الوظيفي', description: 'بناء أطر اختبار آلي باستخدام Playwright أو Cypress.', topics: ['Playwright / Cypress Setup', 'Page Object Model Pattern', 'Test Data Management', 'Parallel Execution & Reporting'] },
      { step: 4, title: 'اختبار APIs والأداء', description: 'اختبار واجهات البرمجة وقياس أداء التطبيقات تحت الضغط.', topics: ['API Testing (Postman, REST Client)', 'Contract Testing (Pact)', 'Performance Testing (k6, JMeter)', 'Load & Stress Testing Strategies'] },
      { step: 5, title: 'الاختبار في CI/CD', description: 'دمج الاختبارات الآلية في خطوط الأنابيب وضمان الجودة المستمرة.', topics: ['CI/CD Test Pipeline Integration', 'Test Gates & Quality Policies', 'Flaky Test Management', 'Test Coverage & Reporting (Allure)'] },
      { step: 6, title: 'اختبار الموبايل والأمان', description: 'اختبار تطبيقات الموبايل واختبارات الأمان الأساسية.', topics: ['Mobile Testing (Appium, Detox)', 'Cross-browser & Cross-device Testing', 'Security Testing Basics (OWASP)', 'Accessibility Testing'] },
      { step: 7, title: 'إدارة الجودة والعمليات', description: 'بناء ثقافة جودة وقياس فعالية الاختبار وتحسين العمليات.', topics: ['QA Metrics & Dashboards', 'Shift-left Testing Culture', 'Risk-based Testing', 'Quality Process Improvement'] },
    ],
  },
  {
    id: 15,
    title: 'تطوير البلوك تشين و Web3',
    description: 'تعلم بناء تطبيقات لامركزية وعقود ذكية على Ethereum',
    difficulty_level: 8,
    difficulty_label: 'متقدم جداً',
    icon: 'faEthereum',
    color_theme: 'neonNavy',
    students: '2.1K',
    duration: '8 أشهر',
    modules: 70,
    tag: 'Web3',
    badge: 'جديد',
    roadmap: [
      { step: 1, title: 'أساسيات البلوكتشين', description: 'فهم تقنية البلوكتشين وآليات الإجماع والتشفير الأساسي.', topics: ['Blockchain Architecture & Mechanics', 'Consensus Mechanisms (PoW, PoS)', 'Cryptographic Hashing & Signatures', 'Ethereum Ecosystem & EVM'] },
      { step: 2, title: 'العقود الذكية مع Solidity', description: 'كتابة ونشر عقود ذكية احترافية باستخدام Solidity.', topics: ['Solidity Fundamentals & Syntax', 'Remix IDE & Hardhat Setup', 'Contract Structure & Data Types', 'Events, Modifiers & Error Handling'] },
      { step: 3, title: 'تطوير DApps', description: 'بناء تطبيقات لامركزية تتواصل مع العقود الذكية عبر المتصفح.', topics: ['ethers.js / viem & web3.js', 'Wallet Integration (MetaMask, WalletConnect)', 'Frontend DApp Architecture', 'The Graph & Data Indexing'] },
      { step: 4, title: 'معايير الرموز و DeFi', description: 'إنشاء رموز قابلة للاستبدال وغير قابلة للاستبدال وبناء بروتوكولات مالية.', topics: ['ERC-20 Token Development', 'ERC-721 & ERC-1155 (NFTs)', 'DeFi Protocols (AMM, Lending)', 'Yield Farming & Staking Contracts'] },
      { step: 5, title: 'أمن العقود الذكية', description: 'كشف وإصلاح الثغرات الأمنية وإجراء عمليات التدقيق.', topics: ['Common Vulnerabilities (Reentrancy, Overflow)', 'OpenZeppelin Security Libraries', 'Static Analysis (Slither, Mythril)', 'Audit Methodology & Best Practices'] },
      { step: 6, title: 'حلول التوسع و Layer 2', description: 'فهم حلول الطبقة الثانية وتقنيات التوسع لتحسين الأداء.', topics: ['Rollups (Optimistic, ZK)', 'Sidechains & AppChains', 'Cross-chain Bridges & Interoperability', 'Gas Optimization Techniques'] },
      { step: 7, title: 'بناء وإطلاق المشاريع', description: 'اختبار ونشر المشاريع على الشبكة الرئيسية وبناء الحوكمة.', topics: ['Testing (Foundry, Waffle)', 'Testnet to Mainnet Deployment', 'DAO Governance & Tokenomics', 'Legal & Compliance Considerations'] },
    ],
  },
]

/* ──────────────────────────────────────────────
   5. topicBadgeColors
   ────────────────────────────────────────────── */
const topicBadgeColors = [
  { bg: 'bg-neon-blue/15', text: 'text-neon-blue', border: 'border-neon-blue/20' },
  { bg: 'bg-neon-purple/15', text: 'text-neon-purple', border: 'border-neon-purple/20' },
  { bg: 'bg-neon-green/15', text: 'text-neon-green', border: 'border-neon-green/20' },
  { bg: 'bg-neon-orange/15', text: 'text-neon-orange', border: 'border-neon-orange/20' },
  { bg: 'bg-neon-pink/15', text: 'text-neon-pink', border: 'border-neon-pink/20' },
  { bg: 'bg-neon-red/15', text: 'text-neon-red', border: 'border-neon-red/20' },
  { bg: 'bg-neon-yellow/15', text: 'text-neon-yellow', border: 'border-neon-yellow/20' },
  { bg: 'bg-neon-ice/15', text: 'text-neon-ice', border: 'border-neon-ice/20' },
  { bg: 'bg-neon-navy/15', text: 'text-neon-navy', border: 'border-neon-navy/20' },
]

/* ──────────────────────────────────────────────
   6. Helper Functions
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

function getBadgeStyle(badge: string) {
  switch (badge) {
    case 'مطلوب': return 'bg-neon-red/15 text-neon-red border-neon-red/20'
    case 'متقدم': return 'bg-neon-orange/15 text-neon-orange border-neon-orange/20'
    case 'جديد': return 'bg-neon-green/15 text-neon-green border-neon-green/20'
    case 'شائع': return 'bg-neon-blue/15 text-neon-blue border-neon-blue/20'
    default: return 'bg-neon-purple/15 text-neon-purple border-neon-purple/20'
  }
}

/* ──────────────────────────────────────────────
   7. Stats Data
   ────────────────────────────────────────────── */
const stats = [
  { icon: <Users className="w-5 h-5" />, value: '50K+', label: 'متعلّم نشط' },
  { icon: <BookOpen className="w-5 h-5" />, value: '400+', label: 'وحدة تعليمية' },
  { icon: <Star className="w-5 h-5" />, value: '9.2', label: 'تقييم المتعلمين' },
  { icon: <TrendingUp className="w-5 h-5" />, value: '92%', label: 'نسبة التوظيف' },
]

/* ──────────────────────────────────────────────
   8. DifficultyBar Component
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
   9. Header Component
   ────────────────────────────────────────────── */
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'المسارات', href: '#fields' },
    { label: 'عن المنصة', href: '#about' },
    { label: 'المدونة', href: '#blog' },
    { label: 'الإحصائيات', href: '#stats' },
    { label: 'تواصل معنا', href: '#contact' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'frozen-glass-strong border-b border-white/5 shadow-lg shadow-black/20' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Kings Tech Logo */}
          <div className="flex items-center gap-2">
            <div className="relative flex items-center gap-1">
              <Crown className="w-7 h-7 text-neon-blue text-glow-blue" />
              <Link2 className="w-5 h-5 text-neon-purple text-glow-purple -mr-1" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-neon-blue text-glow-blue">Kings</span>
              <span className="text-foreground"> Tech</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}
                className="text-sm text-muted-foreground hover:text-neon-blue transition-colors duration-200 relative group/nav">
                {link.label}
                <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-neon-blue transition-all duration-300 group-hover/nav:w-full" />
              </a>
            ))}
          </nav>

          {/* User Profile + Mobile Menu */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-lg frozen-glass">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-foreground font-medium">عمر حمدو</span>
            </div>
            <button className="md:hidden text-muted-foreground hover:text-neon-blue transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="md:hidden frozen-glass-strong border-b border-white/5">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}
                className="block text-sm text-muted-foreground hover:text-neon-blue transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-2.5 pt-2 border-t border-white/5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-foreground font-medium">عمر حمدو</span>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  )
}

/* ──────────────────────────────────────────────
   10. Hero Section
   ────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-16">
      {/* Neon Flow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] animate-neon-flow" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-neon-purple/10 rounded-full blur-[100px] animate-neon-flow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-neon-green/5 rounded-full blur-[90px] animate-neon-flow" style={{ animationDelay: '4s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full frozen-glass mb-8">
            <Sparkles className="w-4 h-4 text-neon-purple" />
            <span className="text-sm text-muted-foreground">مقدمة لكم بواسطة <span className="text-neon-blue font-medium">عمر حمدو</span></span>
          </div>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-foreground">اكتشف مسارك في</span>
          <br />
          <span className="bg-gradient-to-l from-neon-blue via-neon-purple to-neon-green bg-clip-text text-transparent">
            عالم التكنولوجيا
          </span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          منصة شاملة لاستكشاف المسارات التقنية الدقيقة واكتساب المهارات العملية
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#fields"
            className="group flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-l from-neon-blue to-neon-purple text-white font-bold text-base
              shadow-[0_0_30px_rgba(0,212,255,0.3)] hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] transition-all duration-300">
            <span>استكشاف المجالات</span>
            <ChevronLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" />
          </a>
          <a href="#stats"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl frozen-glass text-foreground font-medium text-base
              hover:bg-white/5 transition-all duration-300">
            <Target className="w-5 h-5 text-neon-purple" />
            <span>شاهد الإحصائيات</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   11. Stats Section
   ────────────────────────────────────────────── */
function StatsSection() {
  return (
    <section id="stats" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="frozen-glass rounded-xl p-6 text-center group hover:shadow-[0_0_25px_rgba(0,212,255,0.15)] transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-neon-blue/10 text-neon-blue mb-3 group-hover:glow-blue transition-all duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   12. FieldCard Component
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
        className={`group relative rounded-xl frozen-glass p-6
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

        {/* Badge */}
        {field.badge && (
          <div className="mb-3">
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md border ${getBadgeStyle(field.badge)}`}>
              {field.badge}
            </span>
          </div>
        )}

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
   13. Roadmap Modal — Flowing Path Design
   ────────────────────────────────────────────── */
function RoadmapModal({
  field,
  onClose,
}: {
  field: FieldData
  onClose: () => void
}) {
  const [expandedStep, setExpandedStep] = useState<number | null>(null)
  const theme = colorThemes[field.color_theme] || colorThemes.neonBlue
  const faIcon = iconMap[field.icon] || faCode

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
        className="frozen-glass-strong rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-lg bg-cyber-darker border border-cyber-border ${theme.accent}`}>
                <FontAwesomeIcon icon={faIcon} className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">{field.title}</h3>
                <p className="text-sm text-muted-foreground">{field.roadmap.length} خطوة · {field.duration}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-muted-foreground hover:text-neon-red transition-colors p-2">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Flowing Roadmap Path */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <div className="relative">
            {/* Vertical glowing line */}
            <div
              className="absolute right-6 top-0 bottom-0 w-0.5 opacity-30"
              style={{ backgroundColor: theme.neonHex }}
            />

            <div className="space-y-0">
              {field.roadmap.map((step, idx) => {
                const isExpanded = expandedStep === idx
                const isEven = idx % 2 === 0
                const badgeColor = topicBadgeColors[idx % topicBadgeColors.length]

                return (
                  <div key={step.step} className="relative">
                    {/* Step node */}
                    <div className={`flex gap-4 ${isEven ? '' : 'mr-4'}`}>
                      {/* Connector dot */}
                      <div className="relative flex-shrink-0 w-12 flex items-start justify-center pt-1">
                        <div
                          className={`w-3.5 h-3.5 rounded-full border-2 z-10 transition-all duration-300
                            ${isExpanded ? 'scale-125' : 'scale-100'}`}
                          style={{
                            borderColor: theme.neonHex,
                            backgroundColor: isExpanded ? theme.neonHex : 'transparent',
                            boxShadow: isExpanded ? `0 0 15px rgba(${theme.neonRgb},0.5)` : 'none',
                          }}
                        />
                      </div>

                      {/* Step card */}
                      <div className={`flex-1 mb-4 ${!isEven ? 'mr-2' : ''}`}>
                        <motion.div
                          initial={{ opacity: 0, x: isEven ? 10 : -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.05 }}
                          className={`frozen-glass rounded-lg overflow-hidden transition-all duration-300
                            ${isExpanded ? 'border-current/20' : 'border-cyber-border'}`}
                          style={isExpanded ? { borderColor: `${theme.neonHex}33` } : {}}
                        >
                          <button
                            onClick={() => setExpandedStep(isExpanded ? null : idx)}
                            className="w-full text-right p-4 flex items-center justify-between"
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className="text-xs font-mono px-2 py-0.5 rounded-md"
                                style={{ backgroundColor: `${theme.neonHex}15`, color: theme.neonHex }}
                              >
                                {step.step}
                              </span>
                              <span className="text-sm font-bold text-foreground">{step.title}</span>
                            </div>
                            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                          </button>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <div className="px-4 pb-4">
                                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                                    {step.description}
                                  </p>
                                  <div className="flex flex-wrap gap-2">
                                    {step.topics.map((topic, tIdx) => (
                                      <span
                                        key={tIdx}
                                        className={`text-[11px] px-2.5 py-1 rounded-md border ${badgeColor.bg} ${badgeColor.text} ${badgeColor.border}`}
                                      >
                                        {topic}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ──────────────────────────────────────────────
   14. Add Field Modal Form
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
        className="frozen-glass-strong rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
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
                placeholder="مثال: 6 أشهر"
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
                placeholder="0"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">الوسم *</label>
              <input
                type="text"
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg bg-cyber-darker border border-cyber-border text-foreground
                  focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all text-sm"
                placeholder="مثال: Front-end"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">المتعلمون</label>
              <input
                type="text"
                value={form.students}
                onChange={(e) => setForm({ ...form, students: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg bg-cyber-darker border border-cyber-border text-foreground
                  focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all text-sm"
                placeholder="0"
              />
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!form.title || !form.description || !form.duration || !form.tag}
            className="w-full py-3 px-4 rounded-lg bg-gradient-to-l from-neon-blue to-neon-purple text-white font-bold text-sm
              hover:shadow-[0_0_25px_rgba(0,212,255,0.4)] transition-all duration-300
              disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            إضافة المجال
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ──────────────────────────────────────────────
   15. Toast Notification
   ────────────────────────────────────────────── */
function Toast({ show, onDismiss }: { show: boolean; onDismiss: () => void }) {
  const [isOut, setIsOut] = useState(false)

  const handleDismiss = useCallback(() => {
    setIsOut(true)
    setTimeout(onDismiss, 300)
  }, [onDismiss])

  useEffect(() => {
    if (show) {
      const timer = setTimeout(handleDismiss, 5000)
      return () => clearTimeout(timer)
    }
  }, [show, handleDismiss])

  if (!show) return null

  return (
    <div className={`fixed bottom-6 left-6 z-[200] ${isOut ? 'animate-toast-out' : 'animate-toast-in'}`}>
      <div className="frozen-glass-strong rounded-xl p-4 flex items-center gap-3 max-w-sm shadow-lg shadow-black/30 border border-neon-purple/20" style={{ boxShadow: '0 0 20px rgba(180,74,255,0.15)' }}>
        <div className="w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-5 h-5 text-neon-green" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">تم تحميل مسار تعلم الآلة بنجاح!</p>
        </div>
        <button onClick={handleDismiss} className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0">
          <XCircle className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────
   16. CTA Section
   ────────────────────────────────────────────── */
function CTASection() {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-neon-blue/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-neon-purple/5 rounded-full blur-[100px]" />
      </div>
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            جاهز لبدء رحلتك التقنية؟
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            انضم إلى الآلاف من المتعلمين الطموحين وابدأ بناء مسارك اليوم. لا حاجة لبطاقة ائتمان
          </p>
          <a href="#fields"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-gradient-to-l from-neon-blue to-neon-purple text-white font-bold text-base
              shadow-[0_0_30px_rgba(0,212,255,0.3)] hover:shadow-[0_0_50px_rgba(0,212,255,0.5)] transition-all duration-300 group">
            <span>ابدأ مجاناً</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   17. Footer Component
   ────────────────────────────────────────────── */
function Footer() {
  const socialLinks = [
    { icon: <Youtube className="w-5 h-5" />, label: 'YouTube', href: '#' },
    { icon: <MessageCircle className="w-5 h-5" />, label: 'Discord', href: '#' },
    { icon: <Github className="w-5 h-5" />, label: 'GitHub', href: '#' },
    { icon: <span className="font-bold text-sm">X</span>, label: 'X/Twitter', href: '#' },
  ]

  return (
    <footer className="border-t border-white/5 bg-cyber-darker/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Kings Tech Logo */}
          <div className="flex items-center gap-2">
            <div className="relative flex items-center gap-1">
              <Crown className="w-6 h-6 text-neon-blue text-glow-blue" />
              <Link2 className="w-4 h-4 text-neon-purple text-glow-purple -mr-1" />
            </div>
            <span className="text-lg font-bold">
              <span className="text-neon-blue">Kings</span>
              <span className="text-foreground"> Tech</span>
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="w-10 h-10 rounded-full frozen-glass flex items-center justify-center text-muted-foreground
                  hover:text-neon-blue hover:glow-blue transition-all duration-300"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-white/5 text-center">
          <p className="text-sm text-muted-foreground">
            صنع بحب بواسطة <span className="text-neon-blue font-medium">عمر حمدو</span> © Kings Tech 2026. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ──────────────────────────────────────────────
   18. Background Particles
   ────────────────────────────────────────────── */
function BackgroundParticles() {
  // Deterministic particles based on index - no Math.random() to avoid hydration issues
  const particles = useMemo(() => {
    const items = []
    const symbols = ['{ }', '< />', '//', '=>', '( )', '[ ]']
    // Use a simple hash-like deterministic approach
    for (let i = 0; i < 20; i++) {
      const seed = (i * 2654435761) >>> 0 // Knuth multiplicative hash
      const rand1 = ((seed & 0xFF) / 255)
      const rand2 = (((seed >> 8) & 0xFF) / 255)
      const rand3 = (((seed >> 16) & 0xFF) / 255)
      const rand4 = (((seed >> 24) & 0xFF) / 255)
      items.push({
        id: i,
        type: rand1 > 0.6 ? 'symbol' : 'dot',
        symbol: symbols[Math.floor(rand2 * 6)],
        left: `${rand3 * 100}%`,
        duration: `${15 + rand4 * 25}s`,
        delay: `${rand1 * 15}s`,
        size: rand2 > 0.5 ? 'w-1 h-1' : 'w-0.5 h-0.5',
        opacity: 0.05 + rand4 * 0.1,
      })
    }
    return items
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-particle"
          style={{
            left: p.left,
            bottom: '-5%',
            '--duration': p.duration,
            '--delay': p.delay,
            opacity: p.opacity,
          } as React.CSSProperties}
        >
          {p.type === 'dot' ? (
            <div className={`rounded-full bg-neon-blue ${p.size}`} />
          ) : (
            <span className="text-[10px] font-mono text-neon-blue">{p.symbol}</span>
          )}
        </div>
      ))}
    </div>
  )
}

/* ──────────────────────────────────────────────
   19. Main Home Component
   ────────────────────────────────────────────── */
export default function Home() {
  const [fieldsData, setFieldsData] = useState<FieldData[]>(initialFieldsData)
  const [sortBy, setSortBy] = useState<'default' | 'difficulty' | 'students' | 'modules'>('default')
  const [filterDifficulty, setFilterDifficulty] = useState<number | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedField, setSelectedField] = useState<FieldData | null>(null)
  const [showToast, setShowToast] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setShowToast(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  const handleDelete = useCallback((id: number) => {
    setFieldsData((prev) => prev.filter((f) => f.id !== id))
  }, [])

  const handleAdd = useCallback((field: FieldData) => {
    setFieldsData((prev) => [...prev, field])
  }, [])

  const handleOpenRoadmap = useCallback((id: number) => {
    const field = fieldsData.find((f) => f.id === id)
    if (field) setSelectedField(field)
  }, [fieldsData])

  const filteredAndSorted = useMemo(() => {
    let result = [...fieldsData]

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase()
      result = result.filter((f) =>
        f.title.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        f.tag.toLowerCase().includes(q)
      )
    }

    // Difficulty filter
    if (filterDifficulty !== null) {
      if (filterDifficulty <= 3) result = result.filter((f) => f.difficulty_level <= 3)
      else if (filterDifficulty <= 5) result = result.filter((f) => f.difficulty_level >= 4 && f.difficulty_level <= 5)
      else if (filterDifficulty <= 7) result = result.filter((f) => f.difficulty_level >= 6 && f.difficulty_level <= 7)
      else result = result.filter((f) => f.difficulty_level >= 8)
    }

    // Sort
    switch (sortBy) {
      case 'difficulty':
        result.sort((a, b) => a.difficulty_level - b.difficulty_level)
        break
      case 'students':
        result.sort((a, b) => parseFloat(b.students) - parseFloat(a.students))
        break
      case 'modules':
        result.sort((a, b) => b.modules - a.modules)
        break
    }

    return result
  }, [fieldsData, sortBy, filterDifficulty, searchQuery])

  return (
    <div className="min-h-screen flex flex-col bg-cyber-dark text-foreground cyber-grid scanlines" dir="rtl">
      <BackgroundParticles />
      <Header />

      <main className="flex-1 relative z-10">
        <HeroSection />
        <StatsSection />

        {/* Fields Grid Section */}
        <section id="fields" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2">
                  <Rocket className="w-7 h-7 text-neon-purple" />
                  المسارات التقنية
                </h2>
                <p className="text-muted-foreground text-sm mt-1">اختر المسار المناسب وابدأ رحلتك</p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="بحث..."
                    className="pr-9 pl-3 py-2 rounded-lg bg-cyber-darker border border-cyber-border text-foreground text-sm
                      focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all w-36 sm:w-48"
                  />
                </div>

                {/* Filter Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm transition-all
                    ${showFilters ? 'border-neon-blue/30 bg-neon-blue/10 text-neon-blue' : 'border-cyber-border text-muted-foreground hover:text-foreground'}`}
                >
                  <Filter className="w-4 h-4" />
                  <span className="hidden sm:inline">تصفية</span>
                </button>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-2 rounded-lg bg-cyber-darker border border-cyber-border text-foreground text-sm
                    focus:border-neon-blue/50 focus:outline-none transition-all"
                >
                  <option value="default">افتراضي</option>
                  <option value="difficulty">الصعوبة</option>
                  <option value="students">المتعلمون</option>
                  <option value="modules">الوحدات</option>
                </select>

                {/* Add Button */}
                <button
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-l from-neon-blue to-neon-purple text-white text-sm font-medium
                    hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">إضافة</span>
                </button>
              </div>
            </div>

            {/* Filters Panel */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden mb-6"
                >
                  <div className="frozen-glass rounded-xl p-4 flex flex-wrap items-center gap-3">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <SortAsc className="w-4 h-4" />
                      مستوى الصعوبة:
                    </span>
                    {[
                      { label: 'الكل', value: null },
                      { label: 'مبتدئ', value: 3 },
                      { label: 'متوسط', value: 5 },
                      { label: 'متقدم', value: 7 },
                      { label: 'خبير', value: 10 },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        onClick={() => setFilterDifficulty(opt.value)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                          ${filterDifficulty === opt.value
                            ? 'border-neon-blue/30 bg-neon-blue/10 text-neon-blue'
                            : 'border-cyber-border text-muted-foreground hover:text-foreground hover:border-white/10'}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                    {filterDifficulty !== null && (
                      <button
                        onClick={() => setFilterDifficulty(null)}
                        className="text-xs text-neon-red hover:text-neon-red/80 transition-colors flex items-center gap-1"
                      >
                        <XCircle className="w-3 h-3" />
                        إزالة التصفية
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results count */}
            <div className="mb-4 text-sm text-muted-foreground">
              عرض <span className="text-foreground font-medium">{filteredAndSorted.length}</span> مسار
            </div>

            {/* Cards Grid */}
            <AnimatePresence mode="popLayout">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredAndSorted.map((field, idx) => (
                  <FieldCard
                    key={field.id}
                    field={field}
                    index={idx}
                    onDelete={field.id <= 15 ? undefined : handleDelete}
                    onOpenRoadmap={handleOpenRoadmap}
                  />
                ))}
              </div>
            </AnimatePresence>

            {filteredAndSorted.length === 0 && (
              <div className="text-center py-16">
                <FlaskConical className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="text-muted-foreground">لا توجد مسارات مطابقة للبحث</p>
              </div>
            )}
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />

      {/* Modals */}
      <AnimatePresence>
        {showAddModal && (
          <AddFieldModal
            isOpen={showAddModal}
            onClose={() => setShowAddModal(false)}
            onAdd={handleAdd}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedField && (
          <RoadmapModal
            field={selectedField}
            onClose={() => setSelectedField(null)}
          />
        )}
      </AnimatePresence>

      <Toast show={showToast} onDismiss={() => setShowToast(false)} />
    </div>
  )
}
