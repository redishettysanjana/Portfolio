# Redishetty Sanjana — Developer Portfolio

A modern, responsive, dark-themed personal portfolio built with **React**, **Vite**, **CSS3**, and **Lucide Icons**.

Designed to showcase projects, technical skills, academic background, and contact options with clean typography, smooth scroll reveal animations, active navbar highlighting, and real project screenshots pulled directly from GitHub repositories.

---

## Features

- **Sticky Glass Navbar** with active section scroll-spy highlighting, custom `RS` monogram mark, resume download button, and responsive mobile drawer
- **Hero Section** featuring an interactive developer code panel (`developer.js`, `stack.json`, `terminal`), subtle ambient grid backdrop, and `"Open to Opportunities"` status indicator
- **About Section** with natural bio and highlight cards (`9.14 CGPA`, personal & academic projects, full-stack focus, continuous learner)
- **Technical Skills** organized into clean categories (`Frontend`, `Backend`, `Database`, `Tools`, `CS Fundamentals`) without arbitrary percentage bars
- **Featured Projects** with category filtering (`All`, `Full Stack`, `AI / ML`, `Frontend`), real repository screenshots, live demo & GitHub links, team project labeling for *Medical Chatbot*, and an interactive detail modal with screenshot gallery
- **Education Timeline** featuring B.Tech CSE (CGPA `9.14`) and editable placeholders for Intermediate (MPC) and SSC
- **Certifications & Learning** highlighting current focus areas alongside an editable `CERTIFICATIONS` array (zero invented certificates)
- **Contact Section** with copy-to-clipboard email, LinkedIn/GitHub cards, validated contact form, and transparent Formspree setup instructions
- **SEO & Accessibility** with semantic HTML, skip-to-content link, Open Graph metadata, custom SVG favicon, keyboard-accessible modal, and `prefers-reduced-motion` support

---

## Project Structure

```text
sanjana-portfolio/
├── public/
│   ├── favicon.svg
│   ├── Redishetty_Sanjana_Resume.pdf   # Replace with your final resume PDF
│   └── projects/                       # Project screenshots from GitHub
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / Navbar.css
│   │   ├── Hero.jsx / Hero.css
│   │   ├── About.jsx / About.css
│   │   ├── Skills.jsx / Skills.css
│   │   ├── Projects.jsx / Projects.css
│   │   ├── ProjectModal.jsx / ProjectModal.css
│   │   ├── Education.jsx / Education.css
│   │   ├── Certifications.jsx / Certifications.css
│   │   ├── Contact.jsx / Contact.css
│   │   ├── Footer.jsx / Footer.css
│   │   └── Reveal.jsx
│   ├── data/
│   │   └── portfolioData.js            # Single source of truth for all content
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useScrollReveal.js
│   ├── styles/
│   │   ├── variables.css               # Theme tokens (colors, typography, radii)
│   │   └── global.css                  # Reset, ambient backdrop, buttons, reveals
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Customization Checklist

Open **`src/data/portfolioData.js`** to update all personal placeholders in one place:

1. **Email Address**: Replace `email: 'your-email@example.com'` and set `isEmailPlaceholder: false`.
2. **Resume PDF**: Replace `public/Redishetty_Sanjana_Resume.pdf` with your finalized resume PDF (keep the same filename or update `resumePath` / `resumeFileName`).
3. **Education Details**: Update exact B.Tech graduation years, Intermediate (MPC) college & score, and SSC school & score.
4. **Certifications**: Add verified certificates to the `CERTIFICATIONS` array — they will automatically render as cards with verification links.

---

## Connecting the Contact Form

The contact form includes client-side validation and intentionally **does not pretend** to send emails when unconfigured.

### Option A: Formspree (Recommended — free tier available)
1. Create an account at [https://formspree.io](https://formspree.io) and create a new form.
2. Copy your generated endpoint URL (e.g., `https://formspree.io/f/xyzabcde`).
3. Paste it into `src/data/portfolioData.js`:
   ```js
   export const CONTACT_FORM_CONFIG = {
     formspreeEndpoint: 'https://formspree.io/f/xyzabcde',
   };
   ```

### Option B: EmailJS / Web3Forms
You can also replace the `fetch` handler inside `src/components/Contact.jsx` with EmailJS (`@emailjs/browser`) or a Web3Forms POST endpoint if you prefer.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Create production build
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Deployment

### Vercel (Recommended)
1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repository.
3. Framework preset is auto-detected as **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.

### Netlify
1. Connect your GitHub repository on [netlify.com](https://netlify.com).
2. Set **Build command** to `npm run build` and **Publish directory** to `dist`.
3. Click **Deploy site**.

---

## Projects Showcased

| Project | Stack | Links |
|---|---|---|
| **CivicFix** | React.js, Python, Flask, PostgreSQL, SQLAlchemy, JWT, Supabase Storage | [GitHub](https://github.com/redishettysanjana/CivicFix) · [Live](https://civic-fix-gray.vercel.app/) |
| **InterviewIQ-AI** | React.js, Vite, JavaScript, CSS3, Gemini API | [GitHub](https://github.com/redishettysanjana/InterviewIQ-AI) · [Live](https://interview-iq-ai-black.vercel.app/) |
| **Task Manager** | Python, Flask, SQLite, HTML5, CSS3 | [GitHub](https://github.com/redishettysanjana/Task-Manager) · [Live](https://task-manager-flask-jpn6.onrender.com/) |
| **Weather App** | HTML5, CSS3, JavaScript, Open-Meteo API, REST Countries API | [GitHub](https://github.com/redishettysanjana/weather-app) · [Live](https://redishettysanjana.github.io/weather-app/) |
| **Medical Chatbot** *(Team Project)* | Django, Python, Gemini API, SQLite, HTML5, CSS3, JavaScript | [GitHub](https://github.com/redishettysanjana/Medical-Chatbot) · [Live](https://medical-chatbot-zwl7.onrender.com) |
