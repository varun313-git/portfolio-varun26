import './App.css'
import { portfolioData } from './data/portfolio'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { SkillsSection } from './sections/SkillsSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { EducationSection } from './sections/EducationSection'
import { ContactSection } from './sections/ContactSection'

const App = () => {
  return (
    <div className="min-h-screen bg-[var(--dark)] text-[var(--muted-soft)]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--darker)]/80 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo/Name */}
          <a href="#hero" className="text-[var(--accent)] font-display font-bold text-xl">
            B. Varun Sandesh
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6">
            {portfolioData.navLinks.map((link) => (
              <a
                key={link.hash}
                href={`#${link.hash}`}
                className="text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded bg-[var(--card)] hover:bg-[var(--border)] transition-colors"
            aria-label="Open menu"
          >
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <AboutSection />

      {/* Skills Section */}
      <SkillsSection />

      {/* Projects Section */}
      <ProjectsSection />

      {/* Education Section */}
      <EducationSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="px-6 py-8 bg-[var(--darker)] text-sm text-[var(--muted)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-[var(--accent)] font-display font-bold">B. Varun Sandesh</div>

            <div className="flex gap-6">
              <a
                href={portfolioData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)] transition-colors"
              >
                GitHub
              </a>
              <a
                href={portfolioData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)] transition-colors"
              >
                LinkedIn
              </a>
            </div>

            <p className="mt-2 md:mt-0 text-center">
              © {new Date().getFullYear()} B. Varun Sandesh. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
