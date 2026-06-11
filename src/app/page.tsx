'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft, Menu, X,
  Target, Users, ArrowRight, Clock,
  BookOpen, Rocket,
  Layers, TrendingUp, Plus, Trash2,
  Filter, SortAsc, XCircle, Sparkles, Map,
  Crown, Link2, Youtube, MessageCircle, Github,
  User, Search, FlaskConical
} from 'lucide-react'
import { useState, useEffect, useMemo, useCallback } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCode } from '@fortawesome/free-solid-svg-icons'
import {
  iconMap, colorThemes, initialFieldsData, getDifficultyGradient, getDifficultyColorTag, getBadgeStyle
} from '@/lib/fields-data'
import type { FieldData } from '@/lib/fields-data'

/* ──────────────────────────────────────────────
   1. DifficultyBar Component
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
   2. Header Component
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
    { label: 'عن المنصة', href: '/about' },
    { label: 'المدونة', href: '#blog' },
    { label: 'تواصل معنا', href: '/about#contact' },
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
              <span className="text-sm text-foreground font-medium">عمر حمدي محمود</span>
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
              <span className="text-sm text-foreground font-medium">عمر حمدي محمود</span>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  )
}

/* ──────────────────────────────────────────────
   3. Hero Section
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
            <span className="text-sm text-muted-foreground">مقدمة لكم بواسطة <span className="text-neon-blue font-medium">عمر حمدي محمود</span></span>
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
          <a href="#fields"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl frozen-glass text-foreground font-medium text-base
              hover:bg-white/5 transition-all duration-300">
            <Target className="w-5 h-5 text-neon-purple" />
            <span>شاهد المسارات</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   4. FieldCard Component
   ────────────────────────────────────────────── */
function FieldCard({
  field,
  index,
  onDelete,
}: {
  field: FieldData
  index: number
  onDelete?: (id: number) => void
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

        {/* CTA Link */}
        <a
          href={`/roadmap.html?id=${field.id}`}
          className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg
          ${theme.btnBg} ${theme.btnText} border ${theme.btnBorder}
          ${theme.btnHoverBg} ${theme.btnHoverBorder} ${theme.btnGlow}
          transition-all duration-300 text-sm font-medium group/btn`}>
          <span>عرض خارطة الطريق</span>
          <ChevronLeft className="w-4 h-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
        </a>
      </div>
    </motion.div>
  )
}

/* ──────────────────────────────────────────────
   5. Add Field Modal Form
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
   6. CTA Section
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
   7. Footer Component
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
            صنع بحب بواسطة <span className="text-neon-blue font-medium">عمر حمدي محمود</span> © Kings Tech 2026. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ──────────────────────────────────────────────
   8. Background Particles
   ────────────────────────────────────────────── */
function BackgroundParticles() {
  const particles = useMemo(() => {
    const items = []
    const symbols = ['{ }', '< />', '//', '=>', '( )', '[ ]']
    for (let i = 0; i < 20; i++) {
      const seed = (i * 2654435761) >>> 0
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
   9. Main Home Component
   ────────────────────────────────────────────── */
export default function Home() {
  const [fieldsData, setFieldsData] = useState<FieldData[]>(initialFieldsData)
  const [sortBy, setSortBy] = useState<'default' | 'difficulty' | 'students' | 'modules'>('default')
  const [filterDifficulty, setFilterDifficulty] = useState<number | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleDelete = useCallback((id: number) => {
    setFieldsData((prev) => prev.filter((f) => f.id !== id))
  }, [])

  const handleAdd = useCallback((field: FieldData) => {
    setFieldsData((prev) => [...prev, field])
  }, [])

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

      {/* Add Field Modal */}
      <AnimatePresence>
        {showAddModal && (
          <AddFieldModal
            isOpen={showAddModal}
            onClose={() => setShowAddModal(false)}
            onAdd={handleAdd}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
