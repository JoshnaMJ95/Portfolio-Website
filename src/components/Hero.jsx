import { useEffect, useRef } from 'react'

// SVG Icons
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
)

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 inline ml-1 transition-transform group-hover:translate-x-1">
    <path d="m9 18 6-6-6-6"/>
  </svg>
)

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e
      const { left, top, width, height } = hero.getBoundingClientRect()
      const x = ((clientX - left) / width - 0.5) * 20
      const y = ((clientY - top) / height - 0.5) * 20
      hero.style.setProperty('--mouse-x', `${x}px`)
      hero.style.setProperty('--mouse-y', `${y}px`)
    }
    hero.addEventListener('mousemove', handleMouseMove)
    return () => hero.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-mesh"
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100 pointer-events-none" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />

      {/* Floating accent shapes */}
      <div className="absolute top-32 right-16 w-2 h-2 rounded-full bg-accent animate-float opacity-60" style={{ animationDelay: '0s' }} />
      <div className="absolute top-64 left-20 w-1.5 h-1.5 rounded-full bg-violet animate-float opacity-40" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-48 right-32 w-2.5 h-2.5 rounded-full bg-emerald animate-float opacity-50" style={{ animationDelay: '4s' }} />
      <div className="absolute bottom-32 left-40 w-1 h-1 rounded-full bg-accent animate-float opacity-60" style={{ animationDelay: '1s' }} />

      {/* Decorative ring */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 w-64 h-64 opacity-10 hidden lg:block">
        <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow">
          <circle cx="100" cy="100" r="80" fill="none" stroke="url(#ringGrad)" strokeWidth="1" strokeDasharray="8 4" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="url(#ringGrad)" strokeWidth="0.5" strokeDasharray="4 8" />
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="flex flex-col gap-6">

          {/* Status badge */}
          <div className="flex items-center gap-3 animate-fade-in">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface/50 backdrop-blur-sm w-fit">
              <span className="glow-dot" />
              <span className="font-mono text-xs text-text-secondary tracking-wide">Available for opportunities</span>
            </div>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <p className="font-mono text-accent text-sm tracking-[0.3em] uppercase animate-slide-up animate-delay-100">
              Hello, I'm
            </p>
            <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] animate-slide-up animate-delay-200">
              <span className="text-text-primary">Joshna</span>
              <br />
              <span className="gradient-text">MJ</span>
            </h1>
          </div>

          {/* Role */}
          <div className="flex items-center gap-3 animate-slide-up animate-delay-300">
            <div className="w-8 h-px bg-accent" />
            <p className="font-body text-xl text-text-secondary">
              ECE Student <span className="text-text-muted mx-2">&</span>
              <span className="text-accent font-medium">Frontend Developer</span>
            </p>
          </div>

          {/* Description */}
          <p className="font-body text-text-secondary text-lg max-w-xl leading-relaxed animate-slide-up animate-delay-400">
            Crafting beautiful, responsive web experiences with modern tools.
            Passionate about clean code, intuitive UI, and bringing ideas to life through technology.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2 animate-slide-up animate-delay-500">
            <a href="#projects" className="btn-primary group flex items-center gap-2">
              View Projects <ArrowRight />
            </a>
            <a
              href="/resume.pdf"
              download
              className="btn-ghost flex items-center gap-2"
            >
              <DownloadIcon /> Download CV
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4 pt-4 animate-slide-up animate-delay-600">
            <span className="font-mono text-xs text-text-muted tracking-widest uppercase">Find me on</span>
            <div className="w-8 h-px bg-border" />
            <div className="flex gap-3">
              <a
                href="https://github.com/JoshnaMJ95"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-border bg-surface/50 flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all duration-300"
                aria-label="GitHub"
              >
                <GitHubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/joshna-mj/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-border bg-surface/50 flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in animate-delay-600">
        <span className="font-mono text-xs text-text-muted tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-border to-transparent relative overflow-hidden">
          <div className="absolute top-0 w-full h-4 bg-accent animate-bounce" style={{ animationDuration: '1.5s' }} />
        </div>
      </div>
    </section>
  )
}
