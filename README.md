# 🎬 StreamVault — Netflix-Inspired Landing Page

A **premium, modern streaming platform landing page** built with pure HTML5, CSS3, and Vanilla JavaScript. Designed to be visually stunning while remaining **beginner-friendly and easy to learn from**.

---

## 📸 Preview

A Netflix-inspired dark-themed streaming page featuring:
- Cinematic hero section with email signup
- Horizontal-scroll movie cards
- Animated category tiles
- Glassmorphism feature cards
- FAQ accordion
- Responsive footer with social links

---

## 🗂 Folder Structure

```
Netflix-Clone/
│
├── index.html       → Page structure & content (HTML)
├── style.css        → All styling & animations (CSS)
├── script.js        → Interactivity & behavior (JavaScript)
├── images/
│   ├── hero_bg.png  → Hero background image
│   ├── movie1.png   → Action movie poster
│   ├── movie2.png   → Sci-Fi movie poster
│   ├── movie3.png   → Horror movie poster
│   ├── movie4.png   → Romance movie poster
│   └── movie5.png   → Anime movie poster
└── README.md        → This file!
```

---

## ✨ Features

### 🎨 Design
- **Pure black** (#000000) background with dark grays
- **Netflix red** (#E50914) as brand accent
- **Glassmorphism** cards with blur + transparency
- **Gradient backgrounds** for categories
- **Smooth animations** throughout
- **Custom scrollbar** matching the theme

### 📱 Responsive
| Breakpoint | Layout |
|---|---|
| Desktop (>1100px) | Full layout, all 6 categories, 4-column features |
| Tablet (900px) | Hamburger menu, 3 categories, 2-column features |
| Mobile (640px) | Stacked layout, 2 categories, single-column |

### 🎯 Sections
1. **Sticky Navbar** — Logo, nav links, search, sign in, mobile hamburger
2. **Hero** — Full-screen background with email CTA form
3. **Trending Movies** — Horizontal scroll with hover play overlays
4. **Popular Categories** — 6 genre cards with gradient backgrounds
5. **Why Join Us** — 4 glassmorphism feature cards
6. **FAQ** — JavaScript-powered accordion
7. **Footer** — Links, social icons, language selector

### ⚡ JavaScript Features
- Loading screen with animation
- Navbar background on scroll
- Mobile hamburger menu
- Search bar slide-in toggle
- FAQ accordion (one open at a time)
- Email form validation with shake animation
- Back-to-top floating button
- Scroll reveal animations (Intersection Observer)
- Movie card keyboard navigation
- Toast notifications on play click
- Dynamic carousel scroll arrows

---

## 🚀 How to Run

**No build tools or server needed!**

1. Download or clone this project
2. Double-click `index.html` to open it in your browser
3. That's it! 🎉

> **Tip:** For the best experience, open using VS Code's **Live Server** extension, or use Python's built-in server:
> ```bash
> python3 -m http.server 3000
> ```
> Then visit: `http://localhost:3000`

---

## 🧠 What You'll Learn

### HTML5
- Semantic elements (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`)
- Accessibility with ARIA labels (`aria-label`, `aria-expanded`, `aria-hidden`)
- Form elements and validation attributes
- SVG icons inline
- SEO meta tags

### CSS3
- **CSS Variables** (custom properties) for design tokens
- **Flexbox** for 1D layouts (navbar, hero, cards)
- **CSS Grid** for 2D layouts (categories, features)
- **Animations** — `@keyframes`, `transition`, `transform`
- **Glassmorphism** — `backdrop-filter: blur()`
- **Responsive design** — `@media` queries, `clamp()`
- Pseudo-elements (`::before`, `::after`)
- Custom scrollbar styling

### JavaScript
- DOM selection — `getElementById`, `querySelectorAll`
- Event listeners — `click`, `scroll`, `keydown`, `submit`
- Class manipulation — `classList.add/remove/toggle`
- **Intersection Observer API** for scroll animations
- Form validation with regex
- Dynamic element creation (`createElement`)
- ARIA attribute management for accessibility

---

## 🎨 Color Palette

| Color | Hex | Usage |
|---|---|---|
| Netflix Red | `#E50914` | Primary accent, buttons |
| Pure Black | `#000000` | Main background |
| Dark 1 | `#0a0a0a` | Section backgrounds |
| Dark 2 | `#111111` | Card backgrounds |
| White | `#ffffff` | Primary text |
| Gray Light | `#e5e5e5` | Secondary text |
| Gray Mid | `#aaaaaa` | Muted/placeholder text |

---

## 📝 Customization Guide

### Change Brand Colors
Open `style.css` and edit the variables in the `:root` block:
```css
:root {
  --color-red: #E50914;   /* Change this to any color! */
}
```

### Add More Movie Cards
Copy any `<article class="movie-card">` block in `index.html` and change the image src and title.

### Add More FAQ Items
Copy a `.faq-item` `<div>` block in `index.html`, update the IDs (`faq-btn-6`, `faq-answer-6`), and add your question/answer text.

### Change Fonts
In `index.html`, replace `Poppins` in the Google Fonts URL with any other font from [fonts.google.com](https://fonts.google.com). Then update `--font-primary` in `style.css`.

---

## 🏗 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| HTML5 | Latest | Structure & Semantics |
| CSS3 | Latest | Styling & Animations |
| JavaScript | ES6+ | Interactivity |
| Google Fonts | — | Poppins typography |

**No frameworks. No libraries. No npm. No build step.**

---

## ♿ Accessibility

- Semantic HTML5 elements throughout
- ARIA labels on all interactive elements
- `aria-expanded` on toggles (menu, FAQ, search)
- `role="list"` + `role="listitem"` on card grids
- `aria-live` on form error messages
- `.sr-only` class for screen-reader-only text
- Keyboard navigation support (`Enter`/`Space` on cards)
- Focus visible on all interactive elements

---

## 🤝 Contributing

This is a learning project! Feel free to:
- Fork and customize it
- Add new sections
- Try different color schemes
- Add new JavaScript features

---

## 📄 License

Free to use for learning and personal projects. All images were AI-generated and are royalty-free.

---

**Made with ❤️ for frontend learners. Happy coding!** 🚀
