import { motion, AnimatePresence } from 'framer-motion'
import { portfolioData } from '../data/portfolio'

export const HeroSection = () => {
  const { name, tagline, subtitle, shortIntro, colors } = portfolioData

  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center overflow-hidden px-6 py-12">
      {/* Decorative gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellagon_at_circle_0_50%,#3b82f6_0%,#0a0a0f_100%)] opacity-30"></div>

      {/* Animated floating shapes */}
      <div className="absolute -top-4 -right-4 w-64 h-64 bg-cyan-500/10 rounded-full blur-xl animate-pulse-slow opacity-70"></div>
      <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-violet-500/10 rounded-full blur-xl opacity-50"></div>

      <div className="relative z-10 text-center max-w-5xl">
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight leading-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {name === 'B. Varun Sandesh' ? 'Building Intelligent' : name}
        </motion.h1>
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-[var(--accent)] tracking-tight leading-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {name}
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-[var(--muted)] max-w-xl mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {tagline}
        </motion.p>
        <motion.p
          className="text-base text-[var(--muted)] leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {shortIntro}
        </motion.p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <motion.a
            href="#projects"
            className="px-6 py-3 rounded-full border border-[var(--accent)] bg-transparent text-[var(--accent)] font-medium hover:bg-[var(--accent)] hover:text-dark transition-all duration-300 shadow-lg shadow-[var(--glow)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Projects
          </motion.a>
          <motion.a
            href="/resume.pdf"
            download="Varun-Sandesh-Resume.pdf"
            className="px-6 py-3 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] font-medium hover:bg-[var(--accent)] hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download Resume
          </motion.a>
          <motion.a
            href="#contact"
            className="px-6 py-3 rounded-full border border-[var(--border)] bg-transparent text-[var(--muted)] font-medium hover:bg-[var(--accent)] hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Me
          </motion.a>
        </div>
      </div>

      {/* Profile area - placeholder until image provided */}
      <motion.div
        className="absolute bottom-8 right-8 flex items-center gap-4"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        {/* Placeholder profile picture - replace with actual image */}
        <div
          className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--violet)] flex items-center justify-center font-display text-white text-lg font-bold"
        >
          {name.split(' ')[0][0]}{name.split(' ')[name.split(' ').length - 1][0]}
        </div>
      </motion.div>
    </section>
  )
}