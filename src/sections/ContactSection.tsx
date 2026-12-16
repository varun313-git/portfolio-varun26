import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
)

export const ContactSection = () => {
  const { socialLinks } = portfolioData

  return (
    <section id="contact" className="px-6 py-12 relative">
      <div className="max-w-xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          Contact
        </motion.h2>

        <motion.div
          className="space-y-6 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Email link */}
          <div className="flex items-center gap-3 px-4 py-3 rounded bg-[var(--card)] border border-[var(--border)]">
            <Mail className="text-[var(--accent)]" size={20} />
            <div>
              <p className="font-medium">Email</p>
              <a
                href={`mailto:${socialLinks.email}`}
                className="text-[var(--muted)] hover:underline transition-colors"
                rel="noopener noreferrer"
              >
                {socialLinks.email}
              </a>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="flex items-center gap-3 px-4 py-3 rounded bg-[var(--card)] border border-[var(--border)]">
            <span className="text-[var(--accent)]"><LinkedInIcon /></span>
            <div>
              <p className="font-medium">LinkedIn</p>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted)] hover:underline transition-colors"
              >
                {socialLinks.linkedin}
              </a>
            </div>
          </div>

          {/* GitHub */}
          <div className="flex items-center gap-3 px-4 py-3 rounded bg-[var(--card)] border border-[var(--border)]">
            <span className="text-[var(--accent)]"><GitHubIcon /></span>
            <div>
              <p className="font-medium">GitHub</p>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted)] hover:underline transition-colors"
              >
                {socialLinks.github}
              </a>
            </div>
          </div>

          {/* Contact form */}
          <form
            className="px-4 py-3 rounded bg-[var(--card)] border border-[var(--border)]"
            onSubmit={(e) => {
              e.preventDefault()
              const form = e.currentTarget
              const name = (form.elements.namedItem('name') as HTMLInputElement).value
              const email = (form.elements.namedItem('email') as HTMLInputElement).value
              const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value
              window.location.href = `mailto:${socialLinks.email}?subject=${encodeURIComponent(`Portfolio contact from ${name || 'visitor'}`)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`
            }}
          >
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input
                name="name"
                type="text"
                placeholder="Name"
                className="px-3 py-2 rounded bg-[var(--darker)] border border-[var(--border)] text-white placeholder:text-[var(--muted)] w-full"
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                className="px-3 py-2 rounded bg-[var(--darker)] border border-[var(--border)] text-white placeholder:text-[var(--muted)] w-full"
              />
            </div>
            <textarea
              name="message"
              placeholder="Message"
              rows={3}
              className="px-3 py-2 rounded bg-[var(--darker)] border border-[var(--border)] text-white placeholder:text-[var(--muted)] w-full resize-none"
            ></textarea>
            <button
              type="submit"
              className="w-full px-4 py-3 rounded bg-[var(--accent)] text-white font-medium mt-4 hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Send size={16} /> Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}