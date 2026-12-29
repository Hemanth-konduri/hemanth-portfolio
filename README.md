# Hemanth Konduri · Developer portfolio

A personal portfolio built with HTML, CSS and JavaScript. Explore my work, open individual case studies and download my résumé. The site runs directly from a browser with no build step.

![Portfolio homepage with the Hemanth Konduri introduction](docs/screenshots/home.png)

## Selected projects

| Project | What it does | Source |
| --- | --- | --- |
| [Turno](https://turno-three-ecru.vercel.app/) | Appointment booking and live queues for clinics, salons and gyms | [Repository](https://github.com/Hemanth-konduri/turno) |
| [Breev](https://breev-chat.vercel.app/) | Real-time messaging, voice and video calls, and digital letters | [Repository](https://github.com/Hemanth-konduri/breev) |
| [The Q Bowl](https://the-q-bowl-qjcg.vercel.app/) | Cloud kitchen ordering, meal subscriptions and delivery | [Repository](https://github.com/Hemanth-konduri/the-q-bowl) |
| [HR Portal](https://hr-portal-wvzh.onrender.com/) | Attendance, leave, payroll and performance reviews | [Repository](https://github.com/Hemanth-konduri/hr-portal) |

![Featured project grid with four project previews](docs/screenshots/selected-work.png)

The Work page also includes Zentry Showcase, SpendSmart and my earlier portfolio. HR Portal previews use sample data.

## Run it

Open [index.html](index.html) in a browser, or run `python -m http.server 8000` in the repository root and visit [localhost:8000](http://localhost:8000). No API keys or database are required.

## How it is built

- [index.html](index.html) contains the main views, project cards and résumé.
- [js/router.js](js/router.js) maps URL fragments to project descriptions, galleries and live demos. Try `#project-turno` or `#project-hr-portal`.
- [css/style.css](css/style.css) handles responsive layouts, dark mode and reduced motion.
- [js/main.js](js/main.js) manages navigation and optional motion with GSAP and Lenis.
- [Project images](assets/images) use responsive WebP sizes. Fonts and scripts are served locally.

## Contact

[LinkedIn](https://www.linkedin.com/in/hemanth-konduri/) · [GitHub](https://github.com/Hemanth-konduri) · [Download résumé](assets/Hemanth_Konduri_Resume-2027.pdf)
