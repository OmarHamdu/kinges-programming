'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft, Menu, X,
  Zap, Target, Users, ArrowRight, Star, Clock,
  BookOpen, Rocket, Terminal, Cpu, Lock, Globe,
  Database, Layers, TrendingUp, Plus, Trash2,
  Filter, SortAsc, XCircle, Sparkles, Map,
  CheckCircle2, Circle, ChevronDown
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
   Maps string names → FontAwesome icon objects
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
  faReact,
  faPython,
  faAws,
  faDocker,
  faEthereum,
}

/* ──────────────────────────────────────────────
   2. Color Theme Map
   Maps theme string names → actual Tailwind classes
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
  difficulty_level: number       // 1-10
  difficulty_label: string       // e.g. "متقدم"
  icon: string                   // FontAwesome class name like "faShieldHalved"
  color_theme: string            // Theme key like "neonBlue"
  students: string
  duration: string
  modules: number
  tag: string
  roadmap: RoadmapStep[]         // Learning path steps
}

/* ──────────────────────────────────────────────
   4. fieldsData — JSON Array (Dynamic Data Source)
   ────────────────────────────────────────────── */
const initialFieldsData: FieldData[] = [
  {
    id: 1,
    title: 'تطوير الويب المتقدم',
    description: 'إتقان React و Next.js وبناء تطبيقات ويب حديثة مع أفضل الممارسات والأدوات المتقدمة لتطوير واجهات مستخدم استثنائية.',
    difficulty_level: 6,
    difficulty_label: 'متوسط',
    icon: 'faCode',
    color_theme: 'neonBlue',
    students: '8.1K',
    duration: '6 أشهر',
    modules: 56,
    tag: 'ويب',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات الويب',
        description: 'تعلم الأساسيات الصلبة لتطوير الويب من HTML/CSS/JS إلى فهم بروتوكولات الإنترنت.',
        topics: ['HTML5 & Semantic Tags', 'CSS3 & Flexbox/Grid', 'JavaScript ES6+', 'HTTP & Browser APIs'],
      },
      {
        step: 2,
        title: 'أطر عمل الواجهة',
        description: 'إتقان React و Next.js وبناء تطبيقاتSPA متقدمة مع إدارة الحالة.',
        topics: ['React Components & Hooks', 'Next.js App Router', 'State Management (Zustand)', 'TypeScript Integration'],
      },
      {
        step: 3,
        title: 'الإنتاج والنشر',
        description: 'تعلم بناء واجهات خلفية API وأتمتة النشر والمراقبة في بيئة الإنتاج.',
        topics: ['REST API Design', 'Authentication & Security', 'CI/CD Pipelines', 'Performance Monitoring'],
      },
    ],
  },
  {
    id: 2,
    title: 'الذكاء الاصطناعي',
    description: 'تعمق في تعلم الآلة والشبكات العصبية ومعالجة اللغات الطبيعية ورؤية الحاسوب لبناء أنظمة ذكية متقدمة.',
    difficulty_level: 8,
    difficulty_label: 'متقدم',
    icon: 'faBrain',
    color_theme: 'neonPurple',
    students: '5.7K',
    duration: '10 أشهر',
    modules: 68,
    tag: 'AI',
    roadmap: [
      {
        step: 1,
        title: 'الرياضيات والأساسيات',
        description: 'بناء أساس رياضي قوي في الجبر الخطي والاحتمالات والإحصاء.',
        topics: ['Linear Algebra', 'Probability & Statistics', 'Calculus & Optimization', 'Python for Data Science'],
      },
      {
        step: 2,
        title: 'تعلم الآلة الكلاسيكي',
        description: 'فهم خوارزميات التعلم التقليدية والتدريب والتقييم.',
        topics: ['Supervised Learning', 'Unsupervised Learning', 'Model Evaluation & CV', 'Scikit-learn & Pandas'],
      },
      {
        step: 3,
        title: 'التعلم العميق والتطبيقات',
        description: 'بناء شبكات عصبية عميقة وتطبيقات متقدمة في NLP ورؤية الحاسوب.',
        topics: ['Neural Networks & PyTorch', 'NLP & Transformers', 'Computer Vision', 'MLOps & Deployment'],
      },
    ],
  },
  {
    id: 3,
    title: 'الأمن السيبراني',
    description: 'تعلم اختبار الاختراق، تحليل الثغرات، والهندسة العكسية لحماية الأنظمة من التهديدات المتقدمة والهجمات السيبرانية.',
    difficulty_level: 9,
    difficulty_label: 'متقدم جداً',
    icon: 'faShieldHalved',
    color_theme: 'neonRed',
    students: '2.4K',
    duration: '8 أشهر',
    modules: 42,
    tag: 'أمن',
    roadmap: [
      {
        step: 1,
        title: 'أساسيات الشبكات',
        description: 'فهم عميق لبنية الشبكات والبروتوكولات وأساسيات الأمن.',
        topics: ['OSI Model', 'TCP/IP Suite', 'Network Protocols', 'Linux Administration'],
      },
      {
        step: 2,
        title: 'اختبار الاختراق',
        description: 'تعلم تقنيات الفحص والاستغلال واختبار أمان الأنظمة.',
        topics: ['Reconnaissance & OSINT', 'Vulnerability Assessment', 'Exploitation (Metasploit)', 'Web Application Hacking'],
      },
      {
        step: 3,
        title: 'الدفاع والاستجابة',
        description: 'بناء أنظمة دفاعية والتحقيق في الحوادث والهندسة العكسية.',
        topics: ['SIEM & Log Analysis', 'Incident Response', 'Malware Analysis', 'Reverse Engineering'],
      },
    ],
  },
  {
    id: 4,
    title: 'علم البيانات',
    description: 'تحليل البيانات الضخمة وبناء النماذج التنبؤية باستخدام Python وأدوات التحليل المتقدمة لاستخراج الرؤى القيمة.',
    difficulty_level: 7,
    difficulty_label: 'متوسط-متقدم',
    icon: 'faChartLine',
    color_theme: 'neonGreen',
    students: '4.2K',
    duration: '7 أشهر',
    modules: 48,
    tag: 'بيانات',
    roadmap: [
      {
        step: 1,
        title: 'التحليل التأسيسي',
        description: 'إتقان أدوات التحليل الأساسية والاستكشاف مع Python.',
        topics: ['Python & Pandas', 'Data Wrangling & Cleaning', 'Exploratory Data Analysis', 'SQL & Databases'],
      },
      {
        step: 2,
        title: 'التصوير والإحصاء',
        description: 'بناء تصورات متقدمة وفهم الإحصاء التطبيقي.',
        topics: ['Matplotlib & Seaborn', 'Statistical Inference', 'Hypothesis Testing', 'Dashboarding (Plotly)'],
      },
      {
        step: 3,
        title: 'النمذجة المتقدمة',
        description: 'بناء نماذج تنبؤية ومعالجة البيانات الضخمة.',
        topics: ['Machine Learning Pipelines', 'Feature Engineering', 'Big Data (Spark)', 'Storytelling with Data'],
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
          {/* Shine overlay */}
          <div className="absolute inset-0 bg-gradient-to-l from-white/25 to-transparent rounded-full" />
          {/* Pulsing glow on the end */}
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

        {/* Difficulty Bar (Dynamic) */}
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
          {/* Title */}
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

          {/* Description */}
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

          {/* Difficulty */}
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

          {/* Icon & Color Theme */}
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

          {/* Duration, Modules, Students, Tag */}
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

          {/* Preview */}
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

          {/* Submit */}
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
   9b. Roadmap Modal — Vertical Timeline
   ────────────────────────────────────────────── */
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

  // Reset expanded when field changes (not in an effect)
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

  if (!isOpen || !field) return null

  const theme = colorThemes[field.color_theme] || colorThemes.neonBlue
  const faIcon = iconMap[field.icon] || faCode

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="bg-cyber-card border border-cyber-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: `0 0 40px rgba(0,0,0,0.5), 0 0 2px ${field.color_theme === 'neonBlue' ? 'rgba(0,212,255,0.3)' : field.color_theme === 'neonPurple' ? 'rgba(180,74,255,0.3)' : field.color_theme === 'neonRed' ? 'rgba(255,51,85,0.3)' : field.color_theme === 'neonGreen' ? 'rgba(0,255,136,0.3)' : 'rgba(0,212,255,0.3)'}` }}
      >
        {/* Header */}
        <div className="relative p-6 border-b border-cyber-border bg-cyber-darker/50">
          {/* Background glow */}
          <div className={`absolute inset-0 pointer-events-none ${theme.tagBg} opacity-30`} />

          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-cyber-card border border-cyber-border ${theme.accent}`}>
                <FontAwesomeIcon icon={faIcon} className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">{field.title}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className={`text-xs font-mono px-2 py-0.5 rounded-full border border-cyber-border ${theme.accent} bg-cyber-darker`}>
                    {field.tag}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Map className="w-3 h-3" />
                    {field.roadmap.length} خطوات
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
              className="w-8 h-8 rounded-lg bg-cyber-card border border-cyber-border flex items-center justify-center
                text-muted-foreground hover:text-neon-red hover:border-neon-red/30 transition-all duration-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Timeline Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute right-[19px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-blue/40 via-neon-purple/40 to-neon-green/40" />

            {/* Steps */}
            <div className="space-y-6">
              {field.roadmap.map((step, idx) => {
                const isExpanded = expandedSteps.has(step.step)
                const isLast = idx === field.roadmap.length - 1

                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.15 }}
                  >
                    <div className="relative flex gap-5">
                      {/* Timeline Node */}
                      <div className="relative z-10 flex-shrink-0">
                        <button
                          onClick={() => toggleStep(step.step)}
                          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center
                            transition-all duration-300 cursor-pointer
                            ${isExpanded
                              ? `${theme.accent} border-current bg-cyber-card shadow-lg`
                              : 'border-cyber-border bg-cyber-darker text-muted-foreground hover:border-neon-blue/40 hover:text-neon-blue'
                            }`}
                          style={isExpanded ? { boxShadow: `0 0 15px ${field.color_theme === 'neonBlue' ? 'rgba(0,212,255,0.4)' : field.color_theme === 'neonPurple' ? 'rgba(180,74,255,0.4)' : field.color_theme === 'neonRed' ? 'rgba(255,51,85,0.4)' : 'rgba(0,255,136,0.4)'}` } : {}}
                        >
                          {isExpanded ? (
                            <CheckCircle2 className="w-5 h-5" />
                          ) : (
                            <span className="text-sm font-mono font-bold">{step.step}</span>
                          )}
                        </button>
                      </div>

                      {/* Step Content */}
                      <div className={`flex-1 pb-${isLast ? '0' : '2'}`}>
                        <button
                          onClick={() => toggleStep(step.step)}
                          className="w-full text-right group/step"
                        >
                          <div className="flex items-center justify-between">
                            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono text-muted-foreground">الخطوة {step.step}</span>
                              <h4 className={`text-base font-bold transition-colors duration-200 ${isExpanded ? theme.accent : 'text-foreground group-hover/step:text-neon-blue'}`}>
                                {step.title}
                              </h4>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                            {step.description}
                          </p>
                        </button>

                        {/* Expanded Topics */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 p-4 rounded-xl bg-cyber-darker border border-cyber-border">
                                <p className="text-xs text-muted-foreground mb-3 flex items-center gap-1">
                                  <Layers className="w-3 h-3" />
                                  المواضيع المشمولة
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {step.topics.map((topic, tIdx) => (
                                    <motion.div
                                      key={tIdx}
                                      initial={{ opacity: 0, y: 5 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ duration: 0.2, delay: tIdx * 0.05 }}
                                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-cyber-card border border-cyber-border/50"
                                    >
                                      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${theme.accent.replace('text-', 'bg-')}`} />
                                      <span className="text-xs text-foreground">{topic}</span>
                                    </motion.div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* End marker */}
            <div className="relative flex gap-5 mt-6">
              <div className="relative z-10 flex-shrink-0">
                <div className="w-10 h-10 rounded-full border-2 border-neon-green/40 bg-cyber-darker flex items-center justify-center">
                  <Rocket className="w-4 h-4 text-neon-green" />
                </div>
              </div>
              <div className="flex-1 pt-2">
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

  // ─── openRoadmap(fieldId): find the field and open the modal ───
  const openRoadmap = useCallback((fieldId: number) => {
    setRoadmapFieldId(fieldId)
  }, [])

  // ─── closeModal(): close the roadmap modal ───
  const closeModal = useCallback(() => {
    setRoadmapFieldId(null)
  }, [])

  const selectedField = roadmapFieldId !== null
    ? fieldsData.find((f) => f.id === roadmapFieldId) ?? null
    : null

  // ─── Render Function: generates cards from fieldsData ───
  const renderFields = useCallback(() => {
    let data = [...fieldsData]

    // Filter by difficulty
    if (filterDifficulty !== null) {
      data = data.filter((f) => f.difficulty_level === filterDifficulty)
    }

    // Sort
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
          {/* Left: Add + Filter toggle */}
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

          {/* Right: Reset + Count */}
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

        {/* Filter Panel (collapsible) */}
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
                {/* Sort */}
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

                {/* Filter by difficulty */}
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

        {/* Fields Grid — Dynamically Generated */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
            <div className="mt-3 p-4 rounded-xl bg-cyber-darker border border-cyber-border overflow-x-auto">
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
