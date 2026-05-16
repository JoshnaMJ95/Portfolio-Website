# Joshna MJ — Portfolio Website

A modern, dark-mode developer portfolio built with **React + Vite + Tailwind CSS**.

---

## ✨ Features

- Dark mode with a sleek `#080b14` deep-navy palette
- Multi-colour gradient accents (cyan, violet, emerald)
- Cursor glow effect (desktop)
- Scroll-triggered reveal animations
- Animated progress bars in Skills section
- Glassmorphism cards with hover lift
- Gradient animated border on contact form
- Fully responsive (mobile-first)
- Google Fonts: Syne (display) + DM Sans (body) + JetBrains Mono

---

## 📁 Folder Structure

```
portfolio/
├── public/
│   └── resume.pdf          ← Place your resume here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start dev server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### 3. Build for production
```bash
npm run build
```

---

## 🛠️ Customisation

### Update your social links
In `Hero.jsx` and `Contact.jsx`, replace the `href` on GitHub and LinkedIn `<a>` tags with your actual profile URLs.

### Update your email
In `Contact.jsx`, update `joshnamangala@gmail.com.com` with your real email address.

### Add your resume
Drop your `resume.pdf` into the `public/` folder. The Download CV button will serve it automatically.

### Update project links
In `Projects.jsx`, replace the `github` and `live` values with your actual repository and deployment URLs.

### Skill levels
In `Skills.jsx`, adjust the `level` values (0–100) for each skill to match your confidence.

---

## 🎨 Colour Palette

| Token       | Hex       | Usage               |
|-------------|-----------|---------------------|
| bg          | #080b14   | Page background     |
| surface     | #0d1220   | Navbar / cards bg   |
| accent      | #38bdf8   | Primary highlight   |
| violet      | #a78bfa   | Secondary highlight |
| emerald     | #34d399   | Tertiary / success  |
| border      | #1e2a3a   | Card borders        |

---

## 📦 Tech Stack

- **React 18** — UI library
- **Vite 5** — Build tool & dev server
- **Tailwind CSS 3** — Utility-first styling
- **Google Fonts** — Syne, DM Sans, JetBrains Mono
- **IntersectionObserver API** — Scroll animations
- **CSS custom properties** — Theme tokens

---

## 🌐 Deploy

Deployable to Vercel, Netlify, or GitHub Pages with zero config.

```bash
# Vercel
npx vercel

# Netlify
npm run build && netlify deploy --prod --dir=dist
```

---

Made with ♥ by Joshna MJ
