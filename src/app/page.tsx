'use client'

import { motion } from 'framer-motion'
import {
  Shield, Code2, Brain, BarChart3, Cloud, Smartphone,
  Wifi, Link2, GitBranch, ChevronLeft, Menu, X,
  Zap, Target, Users, ArrowRight, Star, Clock,
  BookOpen, Rocket, Terminal, Cpu, Lock, Globe,
  Database, Layers, TrendingUp
} from 'lucide-react'
import { useState, useEffect } from 'react'

// Types
interface Field {
  id: number
  icon: React.ReactNode
  title: string
  difficulty: number
  difficultyLabel: string
  difficultyColor: string
  description: string
  students: string
  duration: string
  modules: number
  accentColor: string
  glowClass: string
  tag: string
}

// Data
const fields: Field[] = [
  {
    id: 1,
    icon: <Shield className="w-7 h-7" />,
    title: 'الأمن السيبراني الهجومي',
    difficulty: 9,
    difficultyLabel: 'متقدم جداً',
    difficultyColor: 'from-red-500 to-neon-red',
    description: 'تعلم اختبار الاختراق، تحليل الثغرات، والهندسة العكسية لحماية الأنظمة من التهديدات المتقدمة.',
    students: '2.4K',
    duration: '8 أشهر',
    modules: 42,
    accentColor: 'text-neon-red',
    glowClass: 'group-hover:shadow-[0_0_25px_rgba(255,51,85,0.3)]',
    tag: 'أمن',
  },
  {
    id: 2,
    icon: <Code2 className="w-7 h-7" />,
    title: 'تطوير الويب المتقدم',
    difficulty: 6,
    difficultyLabel: 'متوسط',
    difficultyColor: 'from-neon-blue to-cyan-400',
    description: 'إتقان React و Next.js وبناء تطبيقات ويب حديثة مع أفضل الممارسات والأدوات المتقدمة.',
    students: '8.1K',
    duration: '6 أشهر',
    modules: 56,
    accentColor: 'text-neon-blue',
    glowClass: 'group-hover:shadow-[0_0_25px_rgba(0,212,255,0.3)]',
    tag: 'ويب',
  },
  {
    id: 3,
    icon: <Brain className="w-7 h-7" />,
    title: 'الذكاء الاصطناعي',
    difficulty: 8,
    difficultyLabel: 'متقدم',
    difficultyColor: 'from-neon-purple to-purple-400',
    description: 'تعمق في تعلم الآلة والشبكات العصبية ومعالجة اللغات الطبيعية ورؤية الحاسوب.',
    students: '5.7K',
    duration: '10 أشهر',
    modules: 68,
    accentColor: 'text-neon-purple',
    glowClass: 'group-hover:shadow-[0_0_25px_rgba(180,74,255,0.3)]',
    tag: 'AI',
  },
  {
    id: 4,
    icon: <BarChart3 className="w-7 h-7" />,
    title: 'علم البيانات',
    difficulty: 7,
    difficultyLabel: 'متوسط-متقدم',
    difficultyColor: 'from-neon-green to-emerald-400',
    description: 'تحليل البيانات الضخمة وبناء النماذج التنبؤية باستخدام Python وأدوات التحليل المتقدمة.',
    students: '4.2K',
    duration: '7 أشهر',
    modules: 48,
    accentColor: 'text-neon-green',
    glowClass: 'group-hover:shadow-[0_0_25px_rgba(0,255,136,0.3)]',
    tag: 'بيانات',
  },
  {
    id: 5,
    icon: <Cloud className="w-7 h-7" />,
    title: 'الحوسبة السحابية',
    difficulty: 7,
    difficultyLabel: 'متوسط-متقدم',
    difficultyColor: 'from-neon-blue to-blue-400',
    description: 'إتقان AWS و Azure و GCP وبنى البنية التحتية السحابية وتصميم أنظمة موزعة قابلة للتوسع.',
    students: '3.8K',
    duration: '8 أشهر',
    modules: 52,
    accentColor: 'text-neon-blue',
    glowClass: 'group-hover:shadow-[0_0_25px_rgba(0,212,255,0.3)]',
    tag: 'سحابة',
  },
  {
    id: 6,
    icon: <Smartphone className="w-7 h-7" />,
    title: 'تطوير تطبيقات الموبايل',
    difficulty: 5,
    difficultyLabel: 'متوسط',
    difficultyColor: 'from-neon-orange to-orange-400',
    description: 'بناء تطبيقات iOS و Android باستخدام React Native و Flutter مع تجربة مستخدم استثنائية.',
    students: '6.3K',
    duration: '5 أشهر',
    modules: 38,
    accentColor: 'text-neon-orange',
    glowClass: 'group-hover:shadow-[0_0_25px_rgba(255,107,43,0.3)]',
    tag: 'موبايل',
  },
  {
    id: 7,
    icon: <Wifi className="w-7 h-7" />,
    title: 'إنترنت الأشياء',
    difficulty: 7,
    difficultyLabel: 'متوسط-متقدم',
    difficultyColor: 'from-teal-400 to-cyan-400',
    description: 'تصميم أنظمة IoT وتوصيل الأجهزة الذكية وبناء حلول المنازل والمدن الذكية.',
    students: '1.9K',
    duration: '6 أشهر',
    modules: 34,
    accentColor: 'text-teal-400',
    glowClass: 'group-hover:shadow-[0_0_25px_rgba(45,212,191,0.3)]',
    tag: 'IoT',
  },
  {
    id: 8,
    icon: <Link2 className="w-7 h-7" />,
    title: 'البلوكتشين',
    difficulty: 8,
    difficultyLabel: 'متقدم',
    difficultyColor: 'from-neon-purple to-violet-400',
    description: 'تطوير العقود الذكية وDeFi وتطبيقات الويب 3.0 على منصات Ethereum و Solana.',
    students: '2.1K',
    duration: '7 أشهر',
    modules: 36,
    accentColor: 'text-neon-purple',
    glowClass: 'group-hover:shadow-[0_0_25px_rgba(180,74,255,0.3)]',
    tag: 'Web3',
  },
  {
    id: 9,
    icon: <GitBranch className="w-7 h-7" />,
    title: 'ديفوبس',
    difficulty: 6,
    difficultyLabel: 'متوسط',
    difficultyColor: 'from-neon-green to-lime-400',
    description: 'إتقان CI/CD و Docker و Kubernetes وأتمتة عمليات التطوير والنشر والمراقبة.',
    students: '4.5K',
    duration: '6 أشهر',
    modules: 44,
    accentColor: 'text-neon-green',
    glowClass: 'group-hover:shadow-[0_0_25px_rgba(0,255,136,0.3)]',
    tag: 'DevOps',
  },
]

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

// Components
function DifficultyBar({ level, color }: { level: number; color: string }) {
  const percentage = (level / 10) * 100
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center text-xs">
        <span className="text-muted-foreground">مستوى الصعوبة</span>
        <span className="font-mono text-foreground font-bold">{level}/10</span>
      </div>
      <div className="h-2 w-full rounded-full bg-cyber-darker overflow-hidden border border-cyber-border">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-l ${color} relative`}
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
        >
          <div className="absolute inset-0 bg-gradient-to-l from-white/20 to-transparent rounded-full" />
        </motion.div>
      </div>
    </div>
  )
}

function FieldCard({ field, index }: { field: Field; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div
        className={`group relative rounded-xl border border-cyber-border bg-cyber-card p-6
          transition-all duration-500 hover:border-neon-blue/30 hover:bg-cyber-card-hover
          ${field.glowClass} cursor-pointer overflow-hidden`}
      >
        {/* Background glow effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute top-0 right-0 w-40 h-40 bg-neon-blue/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-neon-purple/5 rounded-full blur-3xl" />
        </div>

        {/* Top row: icon, tag, students */}
        <div className="relative flex items-start justify-between mb-4">
          <div className={`p-3 rounded-lg bg-cyber-darker border border-cyber-border group-hover:border-neon-blue/20 transition-colors duration-300 ${field.accentColor}`}>
            {field.icon}
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border border-cyber-border ${field.accentColor} bg-cyber-darker`}>
              {field.tag}
            </span>
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <Users className="w-3 h-3" />
              {field.students}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-neon-blue transition-colors duration-300">
          {field.title}
        </h3>

        {/* Difficulty */}
        <div className="mb-3">
          <DifficultyBar level={field.difficulty} color={field.difficultyColor} />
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
        <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg
          bg-neon-blue/10 text-neon-blue border border-neon-blue/20
          hover:bg-neon-blue/20 hover:border-neon-blue/40 hover:glow-blue
          transition-all duration-300 text-sm font-medium group/btn">
          <span>عرض خارطة الطريق</span>
          <ChevronLeft className="w-4 h-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
        </button>
      </div>
    </motion.div>
  )
}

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
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <Zap className="w-8 h-8 text-neon-blue text-glow-blue" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-neon-blue text-glow-blue">Tech</span>
              <span className="text-foreground">Path</span>
            </span>
          </div>

          {/* Desktop Nav */}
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

          {/* CTA + Mobile Toggle */}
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

      {/* Mobile Menu */}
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

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden cyber-grid">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-neon-purple/5 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-neon-green/3 rounded-full blur-[80px] animate-float" style={{ animationDelay: '4s' }} />

        {/* Grid lines accent */}
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-neon-blue/10 to-transparent" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-l from-transparent via-neon-purple/10 to-transparent" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-sm mb-8"
        >
          <Rocket className="w-4 h-4" />
          <span>منصة تعليمية جديدة بالكامل</span>
          <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
        </motion.div>

        {/* Main heading */}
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

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          مسارات تعلم شاملة مصممة بعناية مع خارطة طريق واضحة لكل مجال تقني.
          من البداية إلى الاحتراف، نحن معك في كل خطوة.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button className="flex items-center gap-2 px-8 py-3.5 rounded-xl
            bg-neon-blue text-cyber-darker font-bold text-base
            hover:bg-neon-blue/90 hover:glow-blue-strong
            transition-all duration-300 shadow-lg shadow-neon-blue/20">
            استكشف المجالات
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-2 px-8 py-3.5 rounded-xl
            bg-transparent text-foreground border border-cyber-border font-medium text-base
            hover:border-neon-purple/40 hover:text-neon-purple hover:bg-neon-purple/5
            transition-all duration-300">
            <Target className="w-5 h-5" />
            اختر مسارك
          </button>
        </motion.div>

        {/* Stats */}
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

      {/* Scroll indicator */}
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

function FieldsSection() {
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
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full
            bg-neon-purple/10 border border-neon-purple/20 text-neon-purple text-xs mb-4">
            <Cpu className="w-3 h-3" />
            <span>9 مجالات تقنية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
            <span className="text-foreground">اختر </span>
            <span className="text-neon-purple text-glow-purple">مجالك التقني</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            كل مجال يحتوي على مسار تعلم شامل مع خارطة طريق واضحة ومشاريع عملية
          </p>
        </motion.div>

        {/* Fields Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {fields.map((field, index) => (
            <FieldCard key={field.id} field={field} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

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

function Footer() {
  return (
    <footer className="relative border-t border-cyber-border bg-cyber-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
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

          {/* Links */}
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

        {/* Bottom bar */}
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

// Main Page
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
