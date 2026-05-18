import { useEffect, useRef } from 'react'

const stats = [
  { value: '5+', label: 'Projects Built' },
  { value: 'ECE', label: 'Engineering Stream' },
  { value: '2027', label: 'Graduation Year' },
  { value: '∞', label: 'Learning Streak' },
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-32 overflow-hidden">
      {/* BG accent */}
      <div className="absolute left-0 top-0 w-72 h-72 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #38bdf8, transparent)', filter: 'blur(60px)' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — text */}
          <div className="space-y-8">
            <div className="reveal">
              <p className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4">01. About</p>
              <h2 className="section-title">
                The Mind Behind<br />
                <span className="gradient-text">The Code</span>
              </h2>
            </div>

            <div className="space-y-4 reveal reveal-delay-1">
              <p className="font-body text-text-secondary leading-relaxed">
                I'm <span className="text-text-primary font-medium">Joshna MJ</span>, an Electronics & Communication Engineering student with a deep passion for frontend development. I bridge the gap between hardware knowledge and software creativity.
              </p>
              <p className="font-body text-text-secondary leading-relaxed">
                My journey started with circuits and signals, but I found my true calling in crafting pixel-perfect interfaces with React. I love turning complex ideas into elegant, user-friendly web experiences.
              </p>
              <p className="font-body text-text-secondary leading-relaxed">
                When I'm not coding, I'm exploring new technologies, contributing to projects, and constantly pushing the boundaries of what's possible on the web.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 reveal reveal-delay-2">
              {['React.js', 'JavaScript', 'Python', 'Tailwind CSS', 'HTML/CSS', 'Git'].map(tag => (
                <span key={tag} className="skill-pill">{tag}</span>
              ))}
            </div>

            <div className="flex gap-4 reveal reveal-delay-3">
              <a href="#contact" className="btn-primary">Let's Talk</a>
              <a href="#projects" className="btn-ghost">My Work</a>
            </div>
          </div>

          {/* Right — card + stats */}
          <div className="space-y-6 reveal reveal-delay-2">
            {/* Avatar card */}
            <div className="gradient-border rounded-2xl">
              <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
                {/* Abstract avatar placeholder */}
                <div className="flex items-center gap-5 mb-6">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-display font-bold"
                      style={{ background: 'linear-gradient(135deg, rgba(56,189,248,0.2), rgba(167,139,250,0.2))', border: '1px solid rgba(56,189,248,0.3)' }}>
                      JM
                    </div>
                    <div className="absolute -bottom-1 -right-1 glow-dot" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-text-primary text-lg">Joshna MJ</h3>
                    <p className="font-mono text-xs text-accent">ECE Student & Frontend Dev</p>
                    <p className="font-body text-text-muted text-xs mt-0.5">Andhra Pradesh, India 🇮🇳</p>
                  </div>
                </div>

                {/* Info items */}
                <div className="space-y-3 border-t border-border pt-6">
                  {[
                    { label: 'Degree', value: 'B.Tech – ECE' },
                    { label: 'Focus', value: 'Frontend Development' },
                    { label: 'Status', value: 'Open to Internships', highlight: true },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between items-center">
                      <span className="font-mono text-xs text-text-muted uppercase tracking-wide">{item.label}</span>
                      <span className={`font-body text-sm ${item.highlight ? 'text-emerald' : 'text-text-secondary'}`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* BG glow inside card */}
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-10 pointer-events-none"
                  style={{ background: 'radial-gradient(circle, #a78bfa, transparent)' }}
                />
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="glass-card rounded-xl p-5 text-center reveal"
                  style={{ transitionDelay: `${0.3 + i * 0.1}s` }}
                >
                  <div className="font-display text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="font-mono text-xs text-text-muted uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
