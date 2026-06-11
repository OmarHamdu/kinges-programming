'use client'

import { motion } from 'framer-motion'
import {
  ChevronLeft, Crown, Link2, Youtube, MessageCircle, Github,
  User, Mail, Send, CheckCircle, AlertCircle, Sparkles,
  Linkedin,
} from 'lucide-react'
import { useState, useMemo, FormEvent } from 'react'
import Image from 'next/image'

/* ──────────────────────────────────────────────
   1. Background Particles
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
   2. Header Component
   ────────────────────────────────────────────── */
function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 frozen-glass-strong border-b border-white/5 shadow-lg shadow-black/20">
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

          {/* Back to Home */}
          <a
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl frozen-glass text-foreground font-medium text-sm
              hover:bg-white/5 transition-all duration-300 group border border-white/5 hover:border-neon-blue/20"
          >
            <ChevronLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>العودة للرئيسية</span>
          </a>
        </div>
      </div>
    </header>
  )
}

/* ──────────────────────────────────────────────
   3. Founder Section
   ────────────────────────────────────────────── */
function FounderSection() {
  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      label: 'GitHub',
      href: 'https://github.com/OmarHamdu',
      hoverColor: 'hover:text-white hover:border-white/30 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)]',
      hoverBg: 'hover:bg-white/10',
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/omar-hamdi-mahmoud-6735963b9',
      hoverColor: 'hover:text-[#0A66C2] hover:border-[#0A66C2]/30 hover:shadow-[0_0_15px_rgba(10,102,194,0.3)]',
      hoverBg: 'hover:bg-[#0A66C2]/10',
    },
    {
      icon: <Youtube className="w-5 h-5" />,
      label: 'YouTube',
      href: 'https://www.youtube.com/@omarhmadi1',
      hoverColor: 'hover:text-neon-red hover:border-neon-red/30 hover:shadow-[0_0_15px_rgba(255,51,85,0.3)]',
      hoverBg: 'hover:bg-neon-red/10',
    },
  ]

  return (
    <section className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Title */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 rounded-xl bg-neon-purple/10 border border-neon-purple/20">
            <User className="w-5 h-5 text-neon-purple" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">عن المؤسس</h2>
        </div>

        {/* Founder Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Avatar Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="md:col-span-2"
          >
            <div className="frozen-glass-strong rounded-2xl p-6 relative overflow-hidden group">
              {/* Background glow */}
              <div className="absolute inset-0 pointer-events-none opacity-40">
                <div className="absolute top-0 right-0 w-40 h-40 bg-neon-blue/15 rounded-full blur-[80px]" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-neon-purple/10 rounded-full blur-[60px]" />
              </div>

              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Avatar */}
                <div className="relative mb-5">
                  <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-neon-blue/30 shadow-[0_0_30px_rgba(0,212,255,0.15)] group-hover:shadow-[0_0_40px_rgba(0,212,255,0.25)] transition-all duration-500">
                    <Image
                      src="/founder-avatar.png"
                      alt="م. عمر حمدي محمود"
                      width={144}
                      height={144}
                      className="w-full h-full object-cover"
                      priority
                    />
                  </div>
                  {/* Status dot */}
                  <div className="absolute bottom-1 right-1 w-5 h-5 bg-neon-green rounded-full border-2 border-cyber-darker shadow-[0_0_10px_rgba(0,255,136,0.5)]" />
                </div>

                {/* Name */}
                <h3 className="text-xl font-bold text-foreground mb-1">م. عمر حمدي محمود</h3>
                <p className="text-sm text-neon-blue font-medium mb-3">Eng. Omar Hamdi Mahmoud</p>

                {/* Titles */}
                <div className="flex flex-wrap justify-center gap-2 mb-5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neon-blue/10 border border-neon-blue/20">
                    <Sparkles className="w-3.5 h-3.5 text-neon-blue" />
                    <span className="text-xs font-medium text-neon-blue">Full-Stack Web Developer</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neon-purple/10 border border-neon-purple/20">
                    <MessageCircle className="w-3.5 h-3.5 text-neon-purple" />
                    <span className="text-xs font-medium text-neon-purple">Tech Content Creator</span>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-3 mt-2">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      className={`w-11 h-11 rounded-xl frozen-glass flex items-center justify-center text-muted-foreground
                        ${link.hoverColor} ${link.hoverBg} transition-all duration-300 border border-white/5`}
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="md:col-span-3"
          >
            <div className="frozen-glass-strong rounded-2xl p-6 sm:p-8 h-full relative overflow-hidden">
              {/* Background glow */}
              <div className="absolute inset-0 pointer-events-none opacity-30">
                <div className="absolute top-0 left-0 w-48 h-48 bg-neon-purple/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-0 w-36 h-36 bg-neon-blue/5 rounded-full blur-[80px]" />
              </div>

              <div className="relative z-10">
                {/* Greeting */}
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-1 h-8 rounded-full bg-gradient-to-b from-neon-blue to-neon-purple" />
                  <h3 className="text-lg font-bold text-foreground">مرحباً، أنا عمر 👋</h3>
                </div>

                {/* Bio */}
                <p className="text-base text-muted-foreground leading-relaxed mb-6">
                  مؤسس منصة <span className="text-neon-blue font-medium">Kings Tech</span>، أهدف إلى تبسيط المسارات التقنية المعقدة وبناء مجتمع قوي من المطورين المحترفين في الوطن العربي. شغوف ببناء أنظمة الويب المتكاملة ومشاركة المعرفة.
                </p>

                {/* Skills/Highlights */}
                <div className="space-y-4 mb-6">
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
                    ما أقوم به
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { icon: '💻', title: 'تطوير الويب المتكامل', desc: 'بناء تطبيقات ويب حديثة باستخدام أحدث التقنيات' },
                      { icon: '🎓', title: 'صناعة المحتوى التقني', desc: 'تبسيط المفاهيم البرمجية المعقدة بالعربية' },
                      { icon: '🏗️', title: 'تصميم البنية التحتية', desc: 'بناء أنظمة قابلة للتوسع وعالية الأداء' },
                      { icon: '🌍', title: 'بناء المجتمع', desc: 'مساعدة المطورين العرب على التطور والنمو' },
                    ].map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.3 + idx * 0.08 }}
                        className="flex gap-3 p-3 rounded-xl bg-cyber-darker/50 border border-cyber-border hover:border-neon-blue/15 transition-colors duration-300"
                      >
                        <span className="text-lg flex-shrink-0 mt-0.5">{item.icon}</span>
                        <div>
                          <p className="text-sm font-medium text-foreground">{item.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Tags */}
                <div>
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-2 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
                    التقنيات الأساسية
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'React', 'Next.js', 'TypeScript', 'Node.js', 'Python',
                      'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Tailwind CSS',
                      'Prisma', 'Git',
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-cyber-darker border border-cyber-border text-muted-foreground hover:text-neon-blue hover:border-neon-blue/20 transition-colors duration-200 cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   4. Contact Form Section
   ────────────────────────────────────────────── */
function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    inquiryType: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.inquiryType || !form.message) return

    setStatus('sending')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', inquiryType: '', message: '' })
        setTimeout(() => setStatus('idle'), 4000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 4000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const inquiryTypes = [
    { value: 'support', label: 'دعم فني' },
    { value: 'partnership', label: 'شراكة' },
    { value: 'coding', label: 'سؤال برمجي' },
  ]

  return (
    <section id="contact" className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Title */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 rounded-xl bg-neon-blue/10 border border-neon-blue/20">
            <Mail className="w-5 h-5 text-neon-blue" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">تواصل معنا</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="frozen-glass-strong rounded-2xl p-6 h-full relative overflow-hidden">
              {/* Background glow */}
              <div className="absolute inset-0 pointer-events-none opacity-30">
                <div className="absolute top-0 right-0 w-40 h-40 bg-neon-blue/10 rounded-full blur-[80px]" />
              </div>

              <div className="relative z-10">
                <h3 className="text-lg font-bold text-foreground mb-3">نسعد بتواصلك</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  سواء كان لديك سؤال تقني، ترغب في الشراكة معنا، أو تحتاج دعماً فنياً — فنحن هنا لمساعدتك.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-cyber-darker/50 border border-cyber-border">
                    <div className="w-9 h-9 rounded-lg bg-neon-blue/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-neon-blue" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">البريد الإلكتروني</p>
                      <p className="text-sm text-foreground font-medium">contact@kingstech.dev</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-cyber-darker/50 border border-cyber-border">
                    <div className="w-9 h-9 rounded-lg bg-neon-purple/10 flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-4 h-4 text-neon-purple" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">المجتمع</p>
                      <p className="text-sm text-foreground font-medium">Discord - Kings Tech</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-cyber-darker/50 border border-cyber-border">
                    <div className="w-9 h-9 rounded-lg bg-neon-green/10 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-neon-green" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">وقت الاستجابة</p>
                      <p className="text-sm text-foreground font-medium">خلال 24-48 ساعة</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="frozen-glass-strong rounded-2xl p-6 sm:p-8 relative overflow-hidden">
              {/* Background glow */}
              <div className="absolute inset-0 pointer-events-none opacity-30">
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-neon-purple/8 rounded-full blur-[100px]" />
              </div>

              <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-sm text-muted-foreground mb-1.5 font-medium">
                    الاسم الكامل <span className="text-neon-red">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-cyber-darker border border-cyber-border text-foreground
                      focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all text-sm placeholder:text-muted-foreground/50"
                    placeholder="أدخل اسمك الكامل"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm text-muted-foreground mb-1.5 font-medium">
                    البريد الإلكتروني <span className="text-neon-red">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-cyber-darker border border-cyber-border text-foreground
                      focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all text-sm placeholder:text-muted-foreground/50"
                    placeholder="example@email.com"
                    dir="ltr"
                    required
                  />
                </div>

                {/* Inquiry Type */}
                <div>
                  <label className="block text-sm text-muted-foreground mb-1.5 font-medium">
                    نوع الاستفسار <span className="text-neon-red">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {inquiryTypes.map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() => setForm({ ...form, inquiryType: type.value })}
                        className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all duration-300
                          ${form.inquiryType === type.value
                            ? 'bg-neon-blue/15 text-neon-blue border-neon-blue/30 shadow-[0_0_10px_rgba(0,212,255,0.15)]'
                            : 'bg-cyber-darker text-muted-foreground border-cyber-border hover:text-foreground hover:border-white/10'
                          }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm text-muted-foreground mb-1.5 font-medium">
                    الرسالة <span className="text-neon-red">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-cyber-darker border border-cyber-border text-foreground
                      focus:border-neon-blue/50 focus:outline-none focus:ring-1 focus:ring-neon-blue/30 transition-all text-sm resize-none placeholder:text-muted-foreground/50"
                    placeholder="اكتب رسالتك هنا..."
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'sending' || !form.name || !form.email || !form.inquiryType || !form.message}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-l from-neon-blue to-cyan-400 text-white font-bold text-sm
                    shadow-[0_0_25px_rgba(0,212,255,0.3)] hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] transition-all duration-300
                    disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-[0_0_25px_rgba(0,212,255,0.3)]
                    flex items-center justify-center gap-2"
                >
                  {status === 'sending' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>جاري الإرسال...</span>
                    </>
                  ) : status === 'success' ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>تم الإرسال بنجاح!</span>
                    </>
                  ) : status === 'error' ? (
                    <>
                      <AlertCircle className="w-4 h-4" />
                      <span>حدث خطأ، حاول مرة أخرى</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>إرسال الرسالة</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

/* ──────────────────────────────────────────────
   5. Footer
   ────────────────────────────────────────────── */
function Footer() {
  const socialLinks = [
    { icon: <Youtube className="w-5 h-5" />, label: 'YouTube', href: 'https://www.youtube.com/@omarhmadi1' },
    { icon: <MessageCircle className="w-5 h-5" />, label: 'Discord', href: '#' },
    { icon: <Github className="w-5 h-5" />, label: 'GitHub', href: 'https://github.com/OmarHamdu' },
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
                target="_blank"
                rel="noopener noreferrer"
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
   6. About Page
   ────────────────────────────────────────────── */
export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cyber-dark text-foreground cyber-grid scanlines" dir="rtl">
      <BackgroundParticles />
      <Header />

      <main className="flex-1 relative z-10 pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full frozen-glass mb-5"
            >
              <Crown className="w-4 h-4 text-neon-blue" />
              <span className="text-sm text-muted-foreground">Kings Tech</span>
            </motion.div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              عن <span className="bg-gradient-to-l from-neon-blue via-neon-purple to-neon-green bg-clip-text text-transparent">المنصة والمؤسس</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              منصة Kings Tech وُلدت من شغف بتبسيط التعلم التقني وبناء جسور بين الطموح والاحتراف
            </p>
          </motion.div>

          <FounderSection />
          <ContactSection />
        </div>
      </main>

      <Footer />
    </div>
  )
}
