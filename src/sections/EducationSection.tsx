import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'

export const EducationSection = () => {
  const { education } = portfolioData

  return (
    <section id="education" className="px-6 py-12 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          Education
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] transition-all hover:border-[var(--accent)]"
            >
              <motion.h3
                className="text-2xl font-display font-bold text-[var(--accent)] mb-2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {edu.degree}
              </motion.h3>
              <p className="text-base text-[var(--muted)] mb-1">
                {edu.institution}
              </p>
              <p className="text-sm font-medium">
                {edu.batch}
              </p>
              <p className="text-sm text-[var(--muted)]">
                {edu.cgpa}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}