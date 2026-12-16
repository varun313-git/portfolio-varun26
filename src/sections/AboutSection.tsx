import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'

export const AboutSection = () => {
  const { shortIntro, tagline } = portfolioData

  return (
    <section id="about" className="px-6 py-12 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Text content */}
          <div>
            <p className="text-lg text-[var(--muted)] leading-relaxed mb-6">
              {shortIntro}
            </p>

            <p className="text-[var(--muted)] leading-relaxed mb-8">
              As an AI & ML Engineering Student, I've dedicated myself to building practical, intelligent solutions that bridge the gap between cutting-edge technology and real-world problems. My journey in programming began with a fascination for how code can automate complex tasks and create meaningful user experiences.
            </p>

            {/* Skills highlight */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              <span className="px-3 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-sm">
                Python
              </span>
              <span className="px-3 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-sm">
                JavaScript
              </span>
              <span className="px-3 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-sm">
                React
              </span>
              <span className="px-3 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-sm">
                ML
              </span>
            </div>

            {/* Contact info placeholder */}
            <div className="pt-8 border-t border-[var(--border)]">
              <p className="text-sm text-[var(--muted)]">
                <span className="font-medium">Email:</span> {portfolioData.socialLinks.email}
              </p>
            </div>
          </div>

          {/* Profile visual placeholder - replace with actual photo */}
          <div className="relative">
            <div
              className="w-full max-w-md h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-[var(--card)] via-[var(--darker)] to-[var(--border)] border border-[var(--border)] flex items-center justify-center"
            >
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--violet)] flex items-center justify-center font-display text-white text-6xl font-bold shadow-[0_0_40px_rgba(59,130,246,0.4)]">
                VS
              </div>
            </div>
            <div
              className="absolute -inset-2 rounded-2xl opacity-0 hover:opacity-20 transition-opacity bg-gradient-to-br from-[var(--accent)] to-[var(--violet)] pointer-events-none"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}