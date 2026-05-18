import emailjs from '@emailjs/browser'
import { useEffect, useRef, useState } from 'react'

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

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="m22 2-7 20-4-9-9-4Z"/>
    <path d="M22 2 11 13"/>
  </svg>
)

const contacts = [
  { icon: <MailIcon />, label: 'Email', value: 'joshnamangala@gmail.com', href: 'mailto:joshnamangala@gmail.com', color: 'accent' },
  { icon: <GitHubIcon />, label: 'GitHub', value: 'github.com/JoshnaMJ95', href: 'https://github.com/JoshnaMJ95', color: 'violet' },
  { icon: <LinkedInIcon />, label: 'LinkedIn', value: 'linkedin.com/in/joshna-mj', href: 'https://linkedin.com/in/joshna-mj', color: 'emerald' },
]

const colorClasses = {
  accent: { icon: 'text-accent bg-accent/10 border-accent/20', hover: 'group-hover:border-accent/50 group-hover:bg-accent/10' },
  violet: { icon: 'text-violet bg-violet/10 border-violet/20', hover: 'group-hover:border-violet/50 group-hover:bg-violet/10' },
  emerald: { icon: 'text-emerald bg-emerald/10 border-emerald/20', hover: 'group-hover:border-emerald/50 group-hover:bg-emerald/10' },
}

export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
  e.preventDefault()

  emailjs.send(
    'joshna_mj95',       // paste your Service ID here
    'template_69n9a29',      // paste your Template ID here
    {
  name: form.name,
  email: form.email,
  message: form.message,
},
    'hOMvEM2amcdGZCXnH'        // paste your Public Key here
  )
  .then(() => {
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  })
  .catch((error) => {
    console.error('Email error:', error)
    alert('Something went wrong. Please try again!')
  })
}
  return (
    <section id="contact" ref={sectionRef} className="relative py-32 overflow-hidden">
      {/* BG glow */}
      <div className="absolute left-0 bottom-0 w-80 h-80 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #34d399, transparent)', filter: 'blur(80px)' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <p className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4">04. Contact</p>
          <h2 className="section-title">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Open for internships, collaborations, or just a good tech conversation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — contacts */}
          <div className="space-y-6">
            <div className="reveal">
              <h3 className="font-display font-bold text-2xl text-text-primary mb-2">Get in Touch</h3>
              <p className="font-body text-text-secondary leading-relaxed">
                Whether you have an opportunity, a project idea, or just want to say hi — my inbox is always open. I'll get back to you as soon as possible!
              </p>
            </div>

            <div className="space-y-4">
              {contacts.map((contact, i) => {
                const col = colorClasses[contact.color]
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`reveal group glass-card rounded-xl p-4 flex items-center gap-4 transition-all duration-300`}
                    style={{ transitionDelay: `${i * 0.1}s` }}
                  >
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${col.icon} ${col.hover}`}>
                      {contact.icon}
                    </div>
                    <div>
                      <p className="font-mono text-xs text-text-muted uppercase tracking-wide">{contact.label}</p>
                      <p className="font-body text-sm text-text-secondary group-hover:text-text-primary transition-colors">{contact.value}</p>
                    </div>
                    <div className="ml-auto text-text-muted group-hover:translate-x-1 transition-transform">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </div>
                  </a>
                )
              })}
            </div>

            {/* Resume CTA */}
            <div className="reveal pt-4">
              <a
                href="/resume.pdf"
                download
                className="btn-primary inline-flex items-center gap-2"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download Resume
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className="reveal reveal-delay-2">
            <div className="gradient-border rounded-2xl">
              <div className="glass-card rounded-2xl p-8">
                <h3 className="font-display font-bold text-xl text-text-primary mb-6">Send a Message</h3>

                {sent && (
                  <div className="mb-6 px-4 py-3 rounded-xl border border-emerald/30 bg-emerald/10 text-emerald text-sm font-body">
                    ✓ Message sent! I'll reply soon.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="font-mono text-xs text-text-muted uppercase tracking-wide block mb-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Luna Aster"
                      className="w-full px-4 py-3 rounded-xl bg-bg border border-border text-text-primary placeholder-text-muted font-body text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-text-muted uppercase tracking-wide block mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="luna@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-bg border border-border text-text-primary placeholder-text-muted font-body text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-text-muted uppercase tracking-wide block mb-2">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Hi Joshna, I'd love to connect about..."
                      className="w-full px-4 py-3 rounded-xl bg-bg border border-border text-text-primary placeholder-text-muted font-body text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-300 resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                    <SendIcon />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
