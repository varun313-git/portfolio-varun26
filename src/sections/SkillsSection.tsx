import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'

export const SkillsSection = () => {
  const { projects } = portfolioData

  return (
    <section id="skills" className="px-6 py-12 relative">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          Technical Skills
        </motion.h2>

        {/* Skills Grid - categorized */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {portfolioData.projects.map((project) => (
            <motion.div
              key={project.id}
              className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)]/10"
            >
              <motion.h3
                className="text-sm font-medium text-[var(--muted)] mb-1"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {project.title}
              </motion.h3>
              <p className="text-xs text-[var(--muted)]">
                {project.technologies.join(', ')}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional categorized skills */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Programming Languages */}
          <div className="space-y-2">
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">Python</span>
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">C</span>
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">Java</span>
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">JavaScript</span>
          </div>

          {/* Frontend */}
          <div className="space-y-2">
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">HTML5</span>
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">CSS3</span>
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">Tailwind CSS</span>
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">React.js</span>
          </div>

          {/* Backend */}
          <div className="space-y-2">
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">Python Flask</span>
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">Node.js</span>
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">Express.js</span>
          </div>

          {/* Database */}
          <div className="space-y-2">
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">MongoDB</span>
            <span className="px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-medium">MySQL</span>
          </div>
        </motion.div>

        {/* Tools & Technologies */}
        <motion.div
          className="grid grid-cols-3 gap-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {['Git', 'GitHub', 'VS Code', 'REST APIs', 'Postman'].map((tool) => (
            <motion.span
              key={tool}
              className="px-3 py-1.5 rounded text-xs font-medium bg-[var(--card)] border border-[var(--border)]"
            >
              {tool}
            </motion.span>
          ))}
        </motion.div>

        {/* AI & ML */}
        <motion.div
          className="grid grid-cols-2 gap-2 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Image Recognition', 'NLP', 'LLM-based Applications'].map((topic) => (
            <motion.span
              key={topic}
              className="px-3 py-1.5 rounded text-xs font-medium bg-[var(--card)] border border-[var(--border)]"
            >
              {topic}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}