# Jayanthi Educational Academy — Educational Website

A responsive, multi-page frontend website for **Jayanthi Educational Academy**, a fictional career-training institute offering courses in web development, data analytics, UI/UX design, and product management.

Built for **MANTRA 2026 Summer School — Assignment 1: Frontend Website Design, SEO, Responsiveness & Netlify Hosting**.

**Selected Topic:** Educational Website

---

## 🔗 Live Links

| Item | Link |
|---|---|
| Live Website (Netlify) | *add your deployed Netlify URL here after deployment* |
| GitHub Repository | *add your GitHub repository URL here* |

---

## 📁 Project Structure

```
Jayanthi -skills-academy/
├── index.html          # Home page
├── about.html           # About page (mission, method, faculty, FAQ)
├── courses.html          # Course catalog with category filter
├── gallery.html          # Campus gallery with lightbox
├── contact.html          # Contact / enrollment enquiry form
├── css/
│   └── style.css         # All styling, layout, and media queries
├── js/
│   └── script.js         # Mobile nav, filters, lightbox, FAQ, form validation
├── images/
│   └── favicon.svg       # Site favicon / brand mark
└── README.md
```

---

## ✨ Features

### Pages (5 total, as required)
- **Home** — hero banner, highlights, featured courses, testimonials, call-to-action
- **About** — mission, teaching method, faculty profiles, FAQ accordion
- **Courses** — full course catalog with a live category filter (Web Dev / Data / Design / Product)
- **Gallery** — 6 illustrated scenes of campus life with captions and a click-to-expand lightbox
- **Contact** — enrollment enquiry form with real-time validation, office info, and an embedded map

### Frontend Design
- Custom design system (navy + brass color palette, serif display type + sans body type)
- Consistent navigation, footer, buttons, and card components across every page
- Original SVG illustrations and iconography (no external image dependencies)

### Responsive Design
- Mobile-first layout using CSS Grid and Flexbox
- Breakpoints at `960px` (tablet) and `720px` (mobile) via `@media` queries
- Collapsible hamburger navigation on small screens
- Tested layout behavior for mobile, tablet, and desktop widths

### JavaScript Features (4 implemented — only 1 required)
1. **Mobile navigation toggle** — hamburger menu open/close on all pages
2. **Course filter** — instantly filters the course catalog by category (`courses.html`)
3. **Gallery lightbox** — click any gallery tile to view an enlarged version with caption (`gallery.html`)
4. **FAQ accordion** — expand/collapse question panels (`about.html`)
5. **Contact form validation** — real-time + on-submit validation for name, email, phone, course selection, and message, with inline error messages and a success confirmation (`contact.html`)

### Basic SEO Checklist
- [x] Every page has a unique, descriptive `<title>` tag
- [x] Every page has a `meta description` and `meta keywords`
- [x] Exactly one `<h1>` per page
- [x] `<h2>` / `<h3>` used to structure sections
- [x] All images (SVGs) include descriptive `alt` text / `aria-label`
- [x] Simple, meaningful file names: `about.html`, `courses.html`, `gallery.html`, `contact.html`
- [x] Internal links connect every page (nav + footer + in-content links)
- [x] `canonical` link tags on every page

---

## 🛠️ Tools & Technologies

- **HTML5** — semantic page structure
- **CSS3** — custom properties (design tokens), Flexbox, Grid, media queries
- **JavaScript (Vanilla)** — no frameworks or libraries required
- **Google Fonts** — Fraunces (display), Source Sans 3 (body), IBM Plex Mono (utility)
- **Git & GitHub** — version control and code hosting
- **Netlify** — live static deployment

---

## 💻 Running Locally

No build tools or installation required — this is a static site.

1. Download or clone this folder.
2. Open `index.html` directly in a browser, **or** for the best experience serve it locally:
   ```bash
   # Using Python
   python3 -m http.server 8000

   # Then visit:
   http://localhost:8000
   ```

---

## 🚀 Deployment Guide

### 1. Push to GitHub
```bash
cd Jayanthi -skills-academy
git init
git add .
git commit -m "Initial commit: Jayanthi Educational Academy website"
git branch -M main
git remote add origin https://github.com/<your-username>/Jayanthi -skills-academy.git
git push -u origin main
```

### 2. Deploy on Netlify
1. Go to [app.netlify.com](https://app.netlify.com) and log in.
2. Click **Add new site → Import an existing project**.
3. Connect your GitHub account and select the `Jayanthi -skills-academy` repository.
4. Build settings: leave **Build command** blank and set **Publish directory** to `/` (this is a static site, no build step needed).
5. Click **Deploy site**. Netlify will give you a live URL such as `https://Jayanthi -skills-academy.netlify.app`.
6. (Optional) Rename the site under **Site settings → Change site name** for a cleaner URL.
7. Copy the live URL into this README and your final submission.

---

## 📚 Course Catalog (sample data used in this project)

| Code | Course | Level | Duration |
|---|---|---|---|
| CS-101 | Full-Stack Web Development | Beginner | 16 weeks |
| CS-220 | Backend & APIs with Node.js | Intermediate | 12 weeks |
| DA-204 | Applied Data Analytics | Intermediate | 12 weeks |
| DA-110 | Data Literacy Foundations | Beginner | 8 weeks |
| UX-150 | UI/UX Design Foundations | Beginner | 10 weeks |
| PM-300 | Product Management Practicum | Advanced | 10 weeks |

---

## 📄 License / Academic Note

This project was built as an original assignment submission for MANTRA 2026 Summer School. All copy, illustrations (SVG), and course data are original/fictional content created for this project — no third-party text or images were copied.

**Submitted by:** *[Your Name]*
**Registration / Roll Number:** *[Your Roll Number]*
**Submission Date:** 2nd July 2026
