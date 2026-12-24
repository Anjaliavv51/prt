<div align="center">

<img src="./assets/banner.svg" alt="Pamidi Lakshmi Pavananjali - Portfolio" width="100%"/>

<br/>

[![Live Site](https://img.shields.io/badge/Live-prt--bod5.vercel.app-7c5cff?style=for-the-badge&logo=vercel&logoColor=white)](https://prt-bod5.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-20232a?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

<br/>

**[✨ About](#-about) · [🚀 Features](#-features) · [🛠 Tech Stack](#-tech-stack) · [🗂 Structure](#-project-structure) · [⚡ Getting Started](#-getting-started) · [☁️ Deploy](#%EF%B8%8F-deploy) · [📬 Contact](#-contact)**

<img src="./assets/divider.svg" alt="" width="100%"/>

</div>

## ✨ About

A **modern, minimalist personal portfolio** that brings together my work as a web developer, AIML enthusiast, open-source contributor and photographer, all in one fast, animated, responsive site.

> 🌐 **See it live → [prt-bod5.vercel.app](https://prt-bod5.vercel.app/)**

<table>
<tr>
<td width="50%" valign="top">

### 👩‍💻 What you'll find

- A hero section with a quick intro
- About, tech stack and experience
- Featured projects with live links
- Certificates and photography galleries
- Blog links and a contact section

</td>
<td width="50%" valign="top">

### 🎯 Built to feel

- **Fast**: Next.js App Router + Turbopack in dev
- **Alive**: particles, motion and Lottie animations
- **Clean**: Tailwind-driven, minimal layout
- **Comfortable**: dark / light theme support

</td>
</tr>
</table>

<img src="./assets/divider.svg" alt="" width="100%"/>

## 🚀 Features

| | Feature | Details |
|---|---|---|
| 🎬 | **Smooth animations** | Page and element transitions powered by Framer Motion |
| ✨ | **Particle backgrounds** | Interactive effects using tsParticles |
| 🌗 | **Theme switching** | Dark / light mode via `next-themes` |
| 🧩 | **Lottie illustrations** | Lightweight vector animations with `react-lottie` |
| 📜 | **Certificates page** | Dedicated route to showcase achievements |
| 📸 | **Photography page** | A gallery for my photography work |
| 📝 | **Blog link-out** | Writing shared on Medium |
| 🔐 | **Admin route** | Protected admin area guarded by middleware |
| 📋 | **One-click email copy** | Copy my address straight from the contact section |

## 🛠 Tech Stack

<div align="center">
<img src="./assets/stack.svg" alt="Tech stack marquee" width="100%"/>
</div>

<br/>

| Layer | Tools |
|---|---|
| **Framework** | Next.js 15 (App Router), React 19 |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS, `tailwindcss-animate`, `tailwind-merge`, `clsx` |
| **Motion & visuals** | Framer Motion, tsParticles, react-lottie |
| **Icons** | Tabler Icons, React Icons |
| **Theming** | next-themes |
| **Tooling** | ESLint 9, Turbopack, PostCSS |
| **Hosting** | Vercel |

## 🗂 Project Structure

```bash
prt/
├── app/                  # App Router: pages, layouts and routes
├── components/           # Reusable UI components
├── data/                 # Content and configuration data
├── lib/                  # Helpers and utilities
├── public/               # Static assets (images, SVGs, animations)
├── assets/               # README visuals (animated SVGs)
├── middleware.ts         # Request middleware
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
├── eslint.config.mjs     # Lint rules
├── .env.example          # Environment variable template
└── package.json
```

## ⚡ Getting Started

**Prerequisites:** [Node.js](https://nodejs.org) 20+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/Anjaliavv51/prt.git
cd prt

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# then fill in the values inside .env.local

# 4. Start the dev server
npm run dev
```

Open **http://localhost:3000** and start editing `app/page.tsx`, the page hot-reloads as you save.

### 📜 Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server (with Turbopack) |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## ☁️ Deploy

The easiest way to ship this is on **[Vercel](https://vercel.com/new)**:

1. Push the repo to GitHub.
2. Import it in Vercel.
3. Add the variables from `.env.example` in **Project Settings → Environment Variables**.
4. In Vercel Storage, create a **private Blob store** and connect it to the project serving the production domain, including the Production environment. Keep the provisioned credentials server-only.
5. Deploy. Every push to `main` goes live automatically.

### Owner dashboard

Open `/admin` directly or use **Owner login** in the footer. Set a strong unique `ADMIN_PASSWORD` (or `ADMIN_PASSWORD_HASH`), `ADMIN_USERNAME` and a random `SESSION_SECRET` of at least 32 characters in private Vercel environment settings. Never commit credentials.

The dashboard supports editing projects, certificates, experience and other portfolio content. For certificates, choose **Import PDF** (maximum 4 MB). Extracted text or OCR fills an editable draft, with previews of up to ten pages. Review the fields and selected public preview pages, then publish. The original PDF remains private and can only be downloaded by the authenticated owner. The portfolio will display published certificate metadata and selected previews.

On Vercel, a connected private Blob store is required for persistent uploads and saves; if it is unavailable, publishing fails rather than claiming an update was saved. For local development only, content and uploads are stored under the ignored `vault/portfolio-store` directory.

## 🤝 Featured Projects

A few things I've built (more on the [live site](https://prt-bod5.vercel.app/#projects)):

| Project | What it is |
|---|---|
| [**Retro**](https://github.com/Anjaliavv51/Retro) | A vintage-themed open-source web app and collaborative platform |
| [**Touch-No-Fire-Game**](https://github.com/Anjaliavv51/Touch-No-Fire-Game) | A browser mini-game: dodge obstacles while the fire keeps multiplying |
| [**Heart Disease Prediction**](https://github.com/Anjaliavv51/HeartDisease) | Ensemble classifier evaluation for heart disease prediction (private repository) |

## 📬 Contact

Have an idea, a collaboration, or just want to say hi? Let's talk.

<div align="center">

[![Email](https://img.shields.io/badge/Email-plpanjali05@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:plpanjali05@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pamidi-lakshmi-pavananjali-912a55257/)
[![GitHub](https://img.shields.io/badge/GitHub-Anjaliavv51-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Anjaliavv51)
[![Medium](https://img.shields.io/badge/Medium-Blogs-000000?style=for-the-badge&logo=medium&logoColor=white)](https://medium.com/@plpanjali05)
[![Instagram](https://img.shields.io/badge/Instagram-nameits.any-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/nameits.any)
[![Resume](https://img.shields.io/badge/Resume-View-7c5cff?style=for-the-badge&logo=googledrive&logoColor=white)](https://drive.google.com/file/d/1zY5hGuvC-44b8hQJEn3KXADNNnXyZtI2/view?usp=sharing)

<br/>

⭐ If you like this portfolio, a star on the repo means a lot!

<br/>

<img src="./assets/footer.svg" alt="Thanks for stopping by" width="100%"/>

</div>
