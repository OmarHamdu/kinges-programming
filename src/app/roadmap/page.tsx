'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronLeft, Clock, Layers, Sparkles, Rocket, Milestone, X, Crown, Link2, Youtube, MessageCircle, Github, ArrowRight } from 'lucide-react'
import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCode } from '@fortawesome/free-solid-svg-icons'
import { iconMap, colorThemes, initialFieldsData, topicBadgeColors, getDifficultyGradient, getDifficultyColorTag } from '@/lib/fields-data'
import type { FieldData } from '@/lib/fields-data'

/* ──────────────────────────────────────────────
   Background Particles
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
   Footer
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
   Not Found Page
   ────────────────────────────────────────────── */
function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cyber-dark text-foreground cyber-grid scanlines" dir="rtl">
      <BackgroundParticles />
      <main className="flex-1 flex items-center justify-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center px-4"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-neon-red/10 border border-neon-red/20 mb-6">
            <X className="w-10 h-10 text-neon-red" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">المجال غير موجود</h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            لم نتمكن من العثور على المجال المطلوب. تأكد من صحة الرابط وحاول مرة أخرى.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-l from-neon-blue to-neon-purple text-white font-bold text-base
              shadow-[0_0_30px_rgba(0,212,255,0.3)] hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] transition-all duration-300 group"
          >
            <ChevronLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>العودة للمجالات</span>
          </a>
        </motion.div>
      </main>
      <Footer />
    </div>
  )
}

/* ──────────────────────────────────────────────
   Roadmap Page Content
   ────────────────────────────────────────────── */
function RoadmapPageContent() {
  const searchParams = useSearchParams()
  const id = parseInt(searchParams.get('id') || '0')
  const field = initialFieldsData.find((f) => f.id === id)

  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(() => {
    // All steps expanded by default
    if (field) {
      return new Set(field.roadmap.map((s) => s.step))
    }
    return new Set()
  })

  if (!field) {
    return <NotFoundPage />
  }

  const theme = colorThemes[field.color_theme] || colorThemes.neonBlue
  const faIcon = iconMap[field.icon] || faCode

  const totalTopics = field.roadmap.reduce((sum, step) => sum + step.topics.length, 0)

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

  const expandAll = () => {
    setExpandedSteps(new Set(field.roadmap.map((s) => s.step)))
  }

  const collapseAll = () => {
    setExpandedSteps(new Set())
  }

  return (
    <div className="min-h-screen flex flex-col bg-cyber-dark text-foreground cyber-grid scanlines" dir="rtl">
      <BackgroundParticles />

      <main className="flex-1 relative z-10 pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <a
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl frozen-glass text-foreground font-medium text-sm
                hover:bg-white/5 transition-all duration-300 group border border-white/5 hover:border-neon-blue/20"
            >
              <ChevronLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
              <span>العودة للمجالات</span>
            </a>
          </motion.div>

          {/* Field Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="frozen-glass-strong rounded-2xl p-6 sm:p-8 mb-8 relative overflow-hidden"
          >
            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none opacity-30">
              <div className={`absolute top-0 right-0 w-60 h-60 rounded-full blur-[100px] ${theme.tagBg}`} />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-neon-purple/5 rounded-full blur-[80px]" />
            </div>

            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row items-start gap-5">
                {/* Icon */}
                <div
                  className={`p-4 rounded-xl bg-cyber-darker border border-cyber-border flex-shrink-0 ${theme.accent}`}
                  style={{ boxShadow: `0 0 20px rgba(${theme.neonRgb},0.15)` }}
                >
                  <FontAwesomeIcon icon={faIcon} className="w-8 h-8" />
                </div>

                {/* Title & Meta */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{field.title}</h1>
                    {field.badge && (
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md border ${
                        field.badge === 'مطلوب' ? 'bg-neon-red/15 text-neon-red border-neon-red/20' :
                        field.badge === 'متقدم' ? 'bg-neon-orange/15 text-neon-orange border-neon-orange/20' :
                        field.badge === 'جديد' ? 'bg-neon-green/15 text-neon-green border-neon-green/20' :
                        'bg-neon-blue/15 text-neon-blue border-neon-blue/20'
                      }`}>
                        {field.badge}
                      </span>
                    )}
                  </div>
                  <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full border border-cyber-border ${theme.accent} bg-cyber-darker inline-block mb-3`}>
                    {field.tag}
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{field.description}</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyber-darker border border-cyber-border">
                      <Clock className="w-3.5 h-3.5" />
                      {field.duration}
                    </span>
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyber-darker border border-cyber-border">
                      <Milestone className="w-3.5 h-3.5" />
                      {field.roadmap.length} خطوات
                    </span>
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyber-darker border border-cyber-border">
                      <Layers className="w-3.5 h-3.5" />
                      {totalTopics} موضوع
                    </span>
                    <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyber-darker border border-cyber-border ${getDifficultyColorTag(field.difficulty_level)}`}>
                      {field.difficulty_level >= 8 ? '🔴' : field.difficulty_level >= 6 ? '🟠' : field.difficulty_level >= 4 ? '🔵' : '🟢'}
                      {field.difficulty_label} ({field.difficulty_level}/10)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Expand/Collapse Controls */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex items-center justify-between mb-6"
          >
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-neon-purple" />
              خارطة الطريق
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={expandAll}
                className="text-xs px-3 py-1.5 rounded-lg border border-cyber-border text-muted-foreground hover:text-neon-blue hover:border-neon-blue/20 transition-all"
              >
                توسيع الكل
              </button>
              <button
                onClick={collapseAll}
                className="text-xs px-3 py-1.5 rounded-lg border border-cyber-border text-muted-foreground hover:text-neon-purple hover:border-neon-purple/20 transition-all"
              >
                طي الكل
              </button>
            </div>
          </motion.div>

          {/* Flowing Roadmap Path */}
          <div className="relative">
            {/* Vertical glowing line */}
            <div
              className="absolute right-6 top-0 bottom-0 w-0.5 opacity-30"
              style={{ backgroundColor: theme.neonHex }}
            />

            <div className="space-y-0">
              {field.roadmap.map((step, idx) => {
                const isExpanded = expandedSteps.has(step.step)
                const badgeColor = topicBadgeColors[idx % topicBadgeColors.length]

                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="relative"
                  >
                    <div className="flex gap-4">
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
                      <div className="flex-1 mb-5">
                        <div
                          className={`frozen-glass rounded-lg overflow-hidden transition-all duration-300
                            ${isExpanded ? '' : ''}`}
                          style={isExpanded ? { borderColor: `${theme.neonHex}33`, borderWidth: '1px', borderStyle: 'solid' } : {}}
                        >
                          <button
                            onClick={() => toggleStep(step.step)}
                            className="w-full text-right p-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors"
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
                            <ChevronDown
                              className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                            />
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
                                    {step.topics.map((topic, tIdx) => {
                                      const topicColor = topicBadgeColors[(idx + tIdx) % topicBadgeColors.length]
                                      return (
                                        <span
                                          key={tIdx}
                                          className={`text-[11px] px-2.5 py-1 rounded-md border ${topicColor.bg} ${topicColor.text} ${topicColor.border}`}
                                        >
                                          {topic}
                                        </span>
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

            {/* End marker */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: field.roadmap.length * 0.06 + 0.2 }}
              className="relative flex gap-4"
            >
              <div className="relative flex-shrink-0 w-12 flex items-start justify-center pt-1">
                <div
                  className="w-8 h-8 rounded-full z-10 flex items-center justify-center"
                  style={{
                    backgroundColor: `${theme.neonHex}20`,
                    boxShadow: `0 0 20px rgba(${theme.neonRgb},0.3)`,
                  }}
                >
                  <Rocket className="w-4 h-4" style={{ color: theme.neonHex }} />
                </div>
              </div>
              <div className="flex-1 pt-1">
                <p className="text-base font-bold" style={{ color: theme.neonHex }}>
                  🚀 ابدأ رحلتك الآن!
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  أكمل هذه الخطوات وكن محترفاً في {field.title}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

/* ──────────────────────────────────────────────
   Page Export with Suspense
   ────────────────────────────────────────────── */
export default function RoadmapPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-cyber-dark text-foreground" dir="rtl">
          <div className="text-center">
            <div className="w-10 h-10 border-2 border-neon-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground text-sm">جاري التحميل...</p>
          </div>
        </div>
      }
    >
      <RoadmapPageContent />
    </Suspense>
  )
}
