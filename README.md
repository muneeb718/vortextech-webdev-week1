# Personal Portfolio Website - Web Development Track

# Personal Portfolio Website — Advanced Edition

Welcome to my portfolio! This is a modern, premium, single-page personal portfolio website built with **HTML5**, **CSS3**, and **vanilla JavaScript**. It showcases my summary, educational timeline, technical and soft skills, academic projects, and how to get in touch with me — now with cinematic motion, 3D interactions, and an animated ambient background.

## Features

- **Semantic HTML5**: Built with structural tags like `<header>`, `<main>`, `<section>`, `<footer>`, and custom semantic wrappers.
- **Modern Premium Design**: Dark-mode slate theme with indigo and emerald accents, custom Google typography (`Inter` & `Outfit`), and smooth micro-animations throughout.
- **3D & Advanced Motion**:
  - Rotating 3D "tech orbit" hero visual built with layered CSS 3D transforms.
  - Mouse-reactive 3D tilt on every card (about, skills, projects, strengths, contact) with a dynamic light glare.
  - Magnetic buttons and social icons that gently follow the cursor.
  - Custom dual-layer cursor (dot + trailing ring) with hover states, disabled automatically on touch devices.
  - Animated particle network + aurora gradient blobs drifting behind the content.
  - Scroll-triggered reveal animations (fade/slide/scale) powered by `IntersectionObserver`, with staggered delays across grids.
  - Typing-effect role rotator, animated stat counters, and a circular scroll-progress "back to top" button.
  - Full `prefers-reduced-motion` support — every animation gracefully disables itself for users who request it.
- **CSS Grid & Flexbox Layouts**: Flexbox for navigation, icon groups, and tag lists; CSS Grid for card collections and the two-column hero/contact layouts.
- **Responsive Web Design**: Mobile-friendly breakpoints (down to 320px) including a slide-in mobile navigation drawer with animated hamburger icon.
- **Interactive Contact Form**: Client-side validation with inline error states and a simulated send flow (still a static site — no backend — but with real UX feedback).

## Project Structure

```
portfolio-week1/
├── index.html     # Main structural markup
├── style.css      # Core styles, responsiveness, animations, 3D system, and variables
├── script.js      # Cursor, tilt, particles, reveal, counters, nav, and form interactions
└── README.md      # Project overview and run guide (this file)
```

## How to Run the Project Locally

No framework or build tools are required to view this project. Follow these steps:

1. **Clone or download** this repository.
2. Navigate to the `portfolio-week1` folder.
3. Open `index.html` directly in any modern web browser:
   - Double-click the file to open it in your default browser.
   - Or drag and drop the `index.html` file into your browser tab.
4. (Optional) Inspect the responsive viewport by using Chrome Developer Tools:
   - Right-click anywhere on the page and select **Inspect**.
   - Click the **Toggle device toolbar** icon (top left of the inspection panel) or press `Ctrl + Shift + M`.

---
*Created as part of the Web Development Internship Track, upgraded with an advanced 3D/animation pass.*

