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
export const iconMap: Record<string, any> = {
  faShieldHalved, faCode, faBrain, faChartLine, faCloud,
  faMobileScreen, faWifi, faLink, faCodeBranch, faMicrochip,
  faRobot, faDatabase, faBug, faServer, faPalette, faGamepad,
  faWandMagicSparkles, faGears, faSitemap, faCubes, faVial,
  faReact, faPython, faAws, faDocker, faEthereum,
}

/* ──────────────────────────────────────────────
   2. Color Theme Map
   ────────────────────────────────────────────── */
export interface ColorTheme {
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

export const colorThemes: Record<string, ColorTheme> = {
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
export interface RoadmapStep {
  step: number
  title: string
  description: string
  topics: string[]
}

export interface FieldData {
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
export const initialFieldsData: FieldData[] = [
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
export const topicBadgeColors = [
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
export function getDifficultyGradient(level: number): string {
  if (level >= 8) return 'from-red-500 to-neon-red'
  if (level >= 6) return 'from-neon-orange to-orange-400'
  if (level >= 4) return 'from-neon-blue to-cyan-400'
  return 'from-neon-green to-emerald-400'
}

export function getDifficultyColorTag(level: number): string {
  if (level >= 8) return 'text-neon-red'
  if (level >= 6) return 'text-neon-orange'
  if (level >= 4) return 'text-neon-blue'
  return 'text-neon-green'
}

export function getBadgeStyle(badge: string) {
  switch (badge) {
    case 'مطلوب': return 'bg-neon-red/15 text-neon-red border-neon-red/20'
    case 'متقدم': return 'bg-neon-orange/15 text-neon-orange border-neon-orange/20'
    case 'جديد': return 'bg-neon-green/15 text-neon-green border-neon-green/20'
    case 'شائع': return 'bg-neon-blue/15 text-neon-blue border-neon-blue/20'
    default: return 'bg-neon-purple/15 text-neon-purple border-neon-purple/20'
  }
}

/* ──────────────────────────────────────────────
   7. Stats Data (kept for potential future use)
   ────────────────────────────────────────────── */
export const stats = [
  { label: 'متعلّم نشط', value: '50K+' },
  { label: 'وحدة تعليمية', value: '400+' },
  { label: 'تقييم المتعلمين', value: '9.2' },
  { label: 'نسبة التوظيف', value: '92%' },
]
