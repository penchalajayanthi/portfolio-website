# Penchalajayanthi — Portfolio Website

A modern and responsive personal portfolio website built using React.js to showcase my projects, technical skills, and developer journey.

---

## Features

- Modern Dark-Themed UI
- Fully Responsive Design
- About Me Section
- Technical Skills Showcase
- Featured Projects with GitHub Links
- Education & Certifications
- Contact Information
- Clean and User-Friendly Navigation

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
| Zarvo Store | React.js, Vite, JavaScript | https://github.com/penchalajayanthi/Zarvo-Store |
| Foodies Restaurant Web App | React.js, Node.js, Express.js, MongoDB | https://github.com/penchalajayanthi/restaurant-web-app |
| AI Chatbot Flask | Flask, Groq LLM API, SQLite | https://github.com/penchalajayanthi/ai-chatbot-flask |
---

## Author

**Penchala Jayanthi**

GitHub: https://github.com/penchalajayanthi

---

## Future Improvements

- Add project live demo links
- Add downloadable resume
- Add backend-powered contact form
- Integrate dark/light theme toggle
- Add project filtering by technology
- Include blog and technical articles
- Enhance animations and page transitions