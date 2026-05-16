import { useEffect, useRef } from 'react'

const skillCategories = [
  {
    title: 'Frontend',
    icon: '◈',
    color: 'accent',
    skills: [
      { name: 'React.js', level: 80 },
      { name: 'JavaScript (ES6+)', level: 75 },
      { name: 'HTML5 & CSS3', level: 90 },
      { name: 'Tailwind CSS', level: 78 },
    ],
  },
  {
    title: 'Languages',
    icon: '◇',
    color: 'violet',
    skills: [
      { name: 'Python', level: 72 },
      { name: 'JavaScript', level: 75 },
      { name: 'C / C++', level: 65 },
      { name: 'SQL', level: 55 },
    ],
  },
  {
    title: 'Tools & Others',
    icon: '◉',
    color: 'emerald',
    skills: [
      { name: 'Git & GitHub', level: 80 },
      { name: 'VS Code', level: 90 },
      { name: 'Vite', level: 70 },
      { name: 'Figma (basics)', level: 50 },
    ],
  },
]

const colorMap = {
  accent: { bar: 'from-accent to-sky-400', text: 'text-accent', dot: 'bg-accent' },
  violet: { bar: 'from-violet to-purple-400', text: 'text-violet', dot: 'bg-violet' },
  emerald: { bar: 'from-emerald to-teal-400', text: 'text-emerald', dot: 'bg-emerald' },
}

const techStack = [
  'React', 'Vite', 'Tailwind', 'JavaScript', 'Python',
  'HTML5', 'CSS3', 'Git', 'GitHub', 'VS Code', 'C++', 'SQL', 'Figma',
]

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate reveals
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80)
            })
            // Animate progress bars
            entry.target.querySelectorAll('.progress-bar').forEach((bar) => {
              const target = bar.getAttribute('data-width')
              bar.style.setProperty('--target-width', target)
              bar.style.width = target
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
    <section id="skills" ref={sectionRef} className="relative py-32 overflow-hidden">
      {/* BG glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #a78bfa, transparent)', filter: 'blur(80px)' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="reveal">
            <p className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4">02. Skills</p>
            <h2 className="section-title">
              My <span className="gradient-text">Technical</span> Arsenal
            </h2>
            <p className="section-subtitle max-w-xl mx-auto">
              Technologies I work with to build modern, performant web applications.
            </p>
          </div>
        </div>

        {/* Skill cards grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat, ci) => {
            const col = colorMap[cat.color]
            return (
              <div
                key={cat.title}
                className="glass-card rounded-2xl p-6 reveal"
                style={{ transitionDelay: `${ci * 0.15}s` }}
              >
                {/* Card header */}
                <div className="flex items-center gap-3 mb-6">
                  <span className={`text-2xl ${col.text}`}>{cat.icon}</span>
                  <h3 className={`font-display font-bold text-lg ${col.text}`}>{cat.title}</h3>
                </div>

                {/* Skills list */}
                <div className="space-y-5">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-body text-sm text-text-secondary">{skill.name}</span>
                        <span className={`font-mono text-xs ${col.text}`}>{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-border rounded-full overflow-hidden">
                        <div
                          className={`progress-bar h-full rounded-full bg-gradient-to-r ${col.bar} transition-all duration-1000 ease-out`}
                          data-width={`${skill.level}%`}
                          style={{ width: 0 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Tech pill cloud */}
        <div className="reveal">
          <p className="font-mono text-xs text-text-muted uppercase tracking-widest text-center mb-6">Full Tech Stack</p>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <span
                key={tech}
                className="skill-pill cursor-default"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
