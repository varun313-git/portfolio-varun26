import { motion, AnimatePresence } from 'framer-motion'
import { portfolioData } from '../data/portfolio'

type ProjectCardProps = {
  project: typeof portfolioData.projects[0]
  index: number
}

export const ProjectsSection = () => {
  const { projects } = portfolioData

  return (
    <section id="projects" className="px-6 py-12 relative">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          Featured Projects
        </motion.h2>

        {/* Subtitle */}
        <p className="text-[var(--muted)] mb-16 max-w-2xl">
          Building intelligent solutions and practical applications with modern technologies.
        </p>

        {/* Project Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={false}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="group rounded-2xl bg-[var(--card)] border border-[var(--border)] overflow-hidden transition-all duration-500 hover:border-[var(--accent)] hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
              whileHover={{ scale: 1.02 }}
            >
              {/* Project visual placeholder */}
              <div
                className="h-[250px] bg-gradient-to-br from-[var(--card)] via-[var(--darker)] to-[var(--border)] overflow-hidden group-hover:opacity-90 transition-opacity flex items-center justify-center"
              >
                <span className="font-display text-5xl font-bold text-[var(--border)] select-none">
                  {project.title.charAt(0)}
                </span>
              </div>

              {/* Project info overlay */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-display font-bold text-white">
                    {project.title}
                  </h3>
                  <svg
                    className="text-[var(--accent)]"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </div>

                <p className="text-[var(--muted)] text-sm line-clamp-2">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech: string, i: number) => (
                    <span
                      key={i}
                      className="px-2 py-1 rounded text-xs font-medium bg-[var(--border)] text-[var(--muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                {(project.githubUrl !== '#' || project.liveDemoUrl !== '#') && (
                  <div className="mt-4 flex gap-2">
                    {project.githubUrl !== '#' && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-3 py-2 rounded bg-[var(--accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity text-center"
                      >
                        GitHub
                      </a>
                    )}
                    {project.liveDemoUrl !== '#' && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-3 py-2 rounded bg-transparent border border-[var(--accent)] text-[var(--accent)] text-sm font-medium hover:bg-[var(--accent)] hover:text-white transition-all text-center"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View all projects link or see more */}
        {projects.length > 3 && (
          <div className="mt-8 text-center">
            <a
              href="#projects"
              className="text-[var(--accent)] text-sm font-medium hover:underline transition-colors"
            >
              View All {projects.length} Projects
            </a>
          </div>
        )}
      </div>
    </section>
  )
}