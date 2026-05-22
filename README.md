# Penchalajayanthi — Portfolio Website

A modern and responsive personal portfolio website built using React.js to showcase my projects, technical skills, and developer journey.

---

## Features

- Modern Dark UI
- Fully Responsive Design
- Projects Showcase
- Skills Section
- About Me Section
- Contact Information
- Smooth User Experience

---

## Tech Stack

- React.js
- JavaScript
- HTML5
- CSS3

---

## Project Structure

```bash
jayanthi-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx
│   ├── data.js
│   └── index.js
├── package.json
└── README.md
```

---

## Installation & Setup

### Clone Repository

```bash
git clone https://github.com/penchalajayanthi/portfolio-website.git
cd portfolio-website
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm start
```

Open in browser:

```txt
http://localhost:3000
```

---

## Production Build

```bash
npm run build
```

Creates an optimized production build in the `build/` folder.

---

## Deployment

### GitHub Pages

Install gh-pages:

```bash
npm install --save-dev gh-pages
```

Add inside `package.json`:

```json
"homepage": "https://penchalajayanthi.github.io/portfolio-website",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Deploy:

```bash
npm run deploy
```

---

## Featured Projects

| Project | Technology | GitHub |
|---|---|---|
| Foodies Restaurant Web App | React, Node.js, MongoDB | https://github.com/penchalajayanthi/restaurant-web-app |
| AI Chatbot Flask | Flask, Groq API | https://github.com/penchalajayanthi/ai-chatbot-flask |

---

## Author

**Penchala Jayanthi**

GitHub: https://github.com/penchalajayanthi

---

## Future Improvements

- Add animations
- Add blog section
- Add downloadable resume
- Add contact form backend