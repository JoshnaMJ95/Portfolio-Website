import { useEffect, useRef } from 'react'

const ExternalLinkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const projects = [
  {
    id: '01',
    title: 'Hand Gesture Control Robot',
    subtitle: 'ECE Robotics Project',
    description: 'A real-time robot controlled entirely by hand gestures using a camera and computer vision. Built with Python and OpenCV to detect hand landmarks, the system sends movement commands via serial communication to an Arduino-based robot — no physical controller needed.',
    tags: ['Python', 'OpenCV', 'Arduino', 'Computer Vision', 'Serial Comm'],
    gradient: 'from-sky-500/20 via-accent/10 to-transparent',
    accentColor: 'accent',
    icon: '🤖',
    github: 'https://github.com/JoshnaMJ95/Hand-Gesture-Controlled-Robot',
    live: null,
    featured: true,
  },
  {
    id: '02',
    title: 'Smart Street Light System',
    subtitle: 'IoT & Embedded Systems',
    description: 'An IoT-based smart street lighting system that automatically adjusts brightness based on ambient light and motion detection. Uses LDR sensors and PIR motion sensors with an Arduino microcontroller, reducing energy consumption by up to 60% compared to traditional systems.',
    tags: ['Arduino', 'IoT', 'Embedded C', 'LDR Sensor', 'PIR Sensor'],
    gradient: 'from-violet/20 via-purple-500/10 to-transparent',
    accentColor: 'violet',
    icon: '💡',
    github: 'https://github.com/JoshnaMJ95/Smart-Street-Light',
    live: null,
    featured: true,
  },
  {
    id: '03',
    title: 'BMI Calculator',
    subtitle: 'React Web App',
    description: 'A clean, interactive BMI Calculator built with React. Features real-time calculation, health category display with color-coded results, metric and imperial unit toggle, and a minimal modern UI with smooth transitions.',
    tags: ['React.js', 'JavaScript', 'CSS3', 'Hooks'],
    gradient: 'from-emerald/20 via-teal-500/10 to-transparent',
    accentColor: 'emerald',
    icon: '⚕️',
    github: 'https://github.com/JoshnaMJ95/BMI',
    live: '#',
    featured: false,
  },
  {
    id: '04',
    title: 'Pie Chart Data Visualizer',
    subtitle: 'Data Visualization Tool',
    description: 'An interactive data visualization dashboard using React. Dynamically renders pie charts from user input with animated transitions, custom color palettes, legend rendering, and a fully responsive layout.',
    tags: ['React.js', 'Recharts', 'Data Viz', 'SVG'],
    gradient: 'from-sky-500/20 via-accent/10 to-transparent',
    accentColor: 'accent',
    icon: '📊',
    github: 'https://github.com/JoshnaMJ95/CHARTS',
    live: '#',
    featured: false,
  },
  {
    id: '05',
    title: 'DTMF Based Home Automation',
    subtitle: 'ECE Communication Project',
    description: 'A home automation system controlled via mobile phone keypad tones (DTMF signals). Each key press sends a unique tone decoded by an MT8870 IC to trigger relays that switch home appliances on or off — no internet or app required.',
    tags: ['DTMF', 'MT8870 IC', 'Relay Circuit', 'Embedded C', 'PCB Design'],
    gradient: 'from-violet/20 via-purple-500/10 to-transparent',
    accentColor: 'violet',
    icon: '🏠',
    github: 'https://github.com/JoshnaMJ95/DTMF-Home-Automation',
    live: null,
    featured: false,
  },
  {
    id: '06',
    title: 'Python Mini Projects',
    subtitle: 'CLI & Scripting Collection',
    description: 'A curated collection of Python projects including a number guessing game, a weather CLI tool, a to-do manager, and file automation scripts. Demonstrates core Python concepts and clean code practices.',
    tags: ['Python', 'CLI', 'Automation', 'OOP'],
    gradient: 'from-emerald/20 via-teal-500/10 to-transparent',
    accentColor: 'emerald',
    icon: '🐍',
    github: 'https://github.com/JoshnaMJ95/Python-Projects',
    live: null,
    featured: false,
  },
]

const colorMap = {
  accent: {
    badge: 'border-accent/30 bg-accent/10 text-accent',
    tag: 'border-accent/20 bg-accent/5 text-accent',
    hover: 'group-hover:text-accent',
    button: 'hover:text-accent hover:border-accent/50',
    number: 'text-accent',
  },
  violet: {
    badge: 'border-violet/30 bg-violet/10 text-violet',
    tag: 'border-violet/20 bg-violet/5 text-violet',
    hover: 'group-hover:text-violet',
    button: 'hover:text-violet hover:border-violet/50',
    number: 'text-violet',
  },
  emerald: {
    badge: 'border-emerald/30 bg-emerald/10 text-emerald',
    tag: 'border-emerald/20 bg-emerald/5 text-emerald',
    hover: 'group-hover:text-emerald',
    button: 'hover:text-emerald hover:border-emerald/50',
    number: 'text-emerald',
  },
}

export default function Projects() {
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
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="relative py-32 overflow-hidden">
      {/* BG glow */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #38bdf8, transparent)', filter: 'blur(80px)' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="reveal">
            <p className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4">03. Projects</p>
            <h2 className="section-title">
              Things I've <span className="gradient-text">Built</span>
            </h2>
            <p className="section-subtitle max-w-xl mx-auto">
              A selection of projects that showcase my skills in frontend development and programming.
            </p>
          </div>
        </div>

        {/* Projects */}
        <div className="space-y-6">
          {projects.map((project, index) => {
            const col = colorMap[project.accentColor]
            return (
              <div
                key={project.id}
                className={`reveal group glass-card rounded-2xl p-8 relative overflow-hidden cursor-default`}
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                {/* Gradient blob */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
                  {/* Number + icon */}
                  <div className="flex-shrink-0 flex flex-col items-center gap-2">
                    <span className={`font-mono text-5xl font-bold opacity-20 ${col.number}`}>{project.id}</span>
                    <span className="text-3xl">{project.icon}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className={`font-display font-bold text-xl text-text-primary ${col.hover} transition-colors duration-300`}>
                        {project.title}
                      </h3>
                      <span className={`font-mono text-xs px-2 py-0.5 rounded-full border ${col.badge}`}>
                        {project.subtitle}
                      </span>
                      {project.featured && (
                        <span className="font-mono text-xs px-2 py-0.5 rounded-full border border-text-muted/30 text-text-muted">
                          Featured
                        </span>
                      )}
                    </div>

                    <p className="font-body text-text-secondary text-sm leading-relaxed max-w-2xl">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <span
                          key={tag}
                          className={`font-mono text-xs px-3 py-1 rounded-full border ${col.tag}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-row md:flex-col gap-3 flex-shrink-0">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-text-secondary text-sm transition-all duration-300 ${col.button}`}
                    >
                      <GitHubIcon />
                      <span className="font-mono text-xs">Code</span>
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-text-secondary text-sm transition-all duration-300 ${col.button}`}
                      >
                        <ExternalLinkIcon />
                        <span className="font-mono text-xs">Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12 reveal">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex items-center gap-2"
          >
            <GitHubIcon />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
