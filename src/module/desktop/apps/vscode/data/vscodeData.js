import {
  BLOG_URL,
  EMAIL,
  GITHUB_PROFILE,
  GUNS_LOL_URL,
  LINKEDIN_URL,
  TWITTER_URL,
} from "@constants/env";

export const INITIAL_FILES = {
  "src/App.jsx": `import React from 'react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import AboutMe from './components/AboutMe';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#0b1020] text-slate-100 font-sans selection:bg-cyan-300/30">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1020]/85 px-6 py-4 backdrop-blur-xl sm:px-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 font-bold tracking-tight text-white">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-blue-500 text-xs font-black text-[#0b1020]">H</span>
            <span>HAVOC<span className="text-cyan-300">.DEV</span></span>
          </a>
          <nav className="flex gap-5 text-xs font-semibold text-slate-400 sm:gap-8">
            <a href="#work" className="transition-colors hover:text-white">Work</a>
            <a href="#about" className="transition-colors hover:text-white">About</a>
            <a href="#contact" className="transition-colors hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <main id="home" className="mx-auto max-w-6xl space-y-20 px-6 py-14 sm:px-10 sm:py-20">
        <Hero />
        <Projects />
        <AboutMe />
      </main>

      <footer className="border-t border-white/10 px-6 py-7 text-center text-xs text-slate-500">
        <p>© Daniel Wambua · Built with care in Kenya.</p>
      </footer>
    </div>
  );
}`,
  "src/components/Hero.jsx": `import React from 'react';

export default function Hero() {
  return (
    <section className="grid items-center gap-10 py-8 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
          Security-minded software engineer
        </div>
        <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl">
          Thoughtful software for a more <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">secure world.</span>
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
          I&apos;m Daniel Wambua, also known as Havoc. I turn complex ideas into useful security tools and polished digital experiences.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a href="#work" className="rounded-xl bg-cyan-300 px-5 py-3 text-xs font-extrabold text-[#0b1020] shadow-lg shadow-cyan-950/30 transition-transform hover:-translate-y-0.5">
            Explore selected work
          </a>
          <a href="mailto:${EMAIL}" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-white/10">
            Get in touch
          </a>
        </div>
      </div>
      <aside className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#172742] via-[#111a2e] to-[#17162e] p-6 shadow-2xl shadow-black/20">
        <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="relative">
          <div className="mb-8 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Currently building</span>
            <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[9px] font-bold text-emerald-200">OPEN TO COLLAB</span>
          </div>
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-violet-400 text-2xl font-black text-[#10182a]">DW</div>
          <h2 className="mt-5 text-lg font-bold text-white">Ideas into impact.</h2>
          <p className="mt-2 text-xs leading-6 text-slate-400">Building practical tools at the intersection of cybersecurity, software, and thoughtful design.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/5 px-3 py-1.5 text-[10px] font-semibold text-slate-300">Security</span>
            <span className="rounded-full bg-white/5 px-3 py-1.5 text-[10px] font-semibold text-slate-300">Full-stack</span>
            <span className="rounded-full bg-white/5 px-3 py-1.5 text-[10px] font-semibold text-slate-300">Open source</span>
          </div>
        </div>
      </aside>
    </section>
  );
}`,
  "src/components/Projects.jsx": `import React from 'react';

const SELECTED_PROJECTS = [
  {
    title: "BlackBook MCP",
    desc: "A searchable cybersecurity knowledge platform connecting research, technical documentation, and security intelligence.",
    tech: ["Cybersecurity", "MCP"],
    tone: "#8b7bff",
  },
  {
    title: "Vanta",
    desc: "A security operations workspace for monitoring digital assets, investigating threats, and tracking vulnerabilities.",
    tech: ["Security operations", "Monitoring"],
    tone: "#ff9b72",
  },
  {
    title: "CyberHub",
    desc: "A practical resource hub for security tools, learning materials, references, and developer workflows.",
    tech: ["Developer tools", "Learning"],
    tone: "#58d6c6",
  },
  {
    title: "Personal CV",
    desc: "A structured résumé and portfolio experience built with Svelte and JSON Resume.",
    tech: ["Svelte", "JSON Resume"],
    tone: "#f0c66e",
  },
];

export default function Projects() {
  return (
    <section id="work" className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">Selected work</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Built to be useful.</h2>
        </div>
        <p className="max-w-sm text-xs leading-5 text-slate-400">A few projects exploring security, knowledge, and better developer experiences.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SELECTED_PROJECTS.map((project) => (
          <article key={project.title} className="group rounded-2xl border border-white/10 bg-[#111a2e] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#141f36]">
            <div className="mb-5 flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl text-lg font-black text-[#0b1020]" style={{ backgroundColor: project.tone }}>
                {project.title.slice(0, 1)}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Featured project</span>
            </div>
            <h3 className="text-base font-bold text-white">{project.title}</h3>
            <p className="mt-2 min-h-10 text-xs leading-5 text-slate-400">{project.desc}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <span key={technology} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-300">{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}`,
  "src/components/AboutMe.jsx": `import React from 'react';

export default function AboutMe() {
  return (
    <section id="about" className="grid gap-8 border-t border-white/10 pt-8 md:grid-cols-[1fr_1fr_0.8fr]">
      <div className="space-y-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">A little about me</p>
        <h3 className="text-lg font-bold text-white">Curious by nature. Careful by design.</h3>
        <p className="text-xs leading-6 text-slate-400">I enjoy making complex systems easier to understand and building software people can rely on.</p>
      </div>

      <div className="space-y-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">What I value</p>
        <ul className="space-y-2 text-xs text-slate-300">
          <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />Clear, maintainable engineering</li>
          <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-violet-300" />Security as a foundation</li>
          <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />Accessible, thoughtful design</li>
        </ul>
      </div>

      <div id="contact" className="space-y-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-300">Say hello</p>
        <h3 className="text-lg font-bold text-white">Let&apos;s make something matter.</h3>
        <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-xs">
          <a href="mailto:${EMAIL}" className="text-slate-300 transition-colors hover:text-cyan-300">Email</a>
          <a href="${GITHUB_PROFILE}" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition-colors hover:text-cyan-300">GitHub</a>
          <a href="${LINKEDIN_URL}" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition-colors hover:text-cyan-300">LinkedIn</a>
          <a href="${TWITTER_URL}" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition-colors hover:text-cyan-300">X</a>
          <a href="${GUNS_LOL_URL}" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition-colors hover:text-cyan-300">Guns.lol</a>
          <a href="${BLOG_URL}" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition-colors hover:text-cyan-300">Blog</a>
        </div>
      </div>
    </section>
  );
}`,
  "src/index.css": `:root {
  --primary: #67e8f9;
  --background: #0b1020;
}

body {
  margin: 0;
  font-family: 'Geist', -apple-system, sans-serif;
  background-color: var(--background);
  color: #f1f5f9;
}`,
  "tailwind.config.js": `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        vscode: "#007acc"
      }
    }
  },
  plugins: [],
}`,
  "package.json": `{
  "name": "daniel-wambua-portfolio",
  "private": true,
  "version": "2.0.0",
  "type": "module",
  "scripts": {
    "dev": "next dev",
    "build": "next build"
  },
  "dependencies": {
    "react": "^19.2.0",
    "tailwindcss": "^4.1.17",
    "lucide-react": "^0.400.0"
  }
}`,
  "jsconfig.json": `{
  "compilerOptions": {
    "target": "ES6",
    "module": "commonjs",
    "baseUrl": "./src",
    "paths": {
      "@components/*": ["components/*"]
    }
  }
}`,
  ".env": `NEXT_PUBLIC_GROQ_API_KEY=gsk_mock_key_12345
PORT=3000
NODE_ENV=development`,
  "README.md": `# Daniel Wambua - Portfolio

This is my personal developer portfolio built with React, Next.js, and Tailwind CSS. It highlights my full-stack web applications, tech stack, and digital writing.

## Tech Stack
- **Frontend Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS (Vanilla styling)
- **AI Integrations:** Gemini & OpenAI SDKs
- **Deployment:** Vercel

## Run Project Locally
Install dependencies:
\`\`\`bash
npm install
\`\`\`

Run local dev server:
\`\`\`bash
npm run dev
\`\`\`
`,
};

export const extensionsList = [
  {
    name: "GitHub Copilot",
    desc: "Your AI pair programmer",
    publisher: "GitHub",
    version: "v1.254",
  },
  { name: "Prettier", desc: "Opinionated code formatter", publisher: "Prettier", version: "v10.2" },
  {
    name: "Tailwind CSS IntelliSense",
    desc: "Intelligent Tailwind CSS tooling",
    publisher: "Tailwind Labs",
    version: "v0.11",
  },
  {
    name: "GitLens",
    desc: "Supercharge Git within VS Code",
    publisher: "GitKraken",
    version: "v15.0",
  },
  {
    name: "ESLint",
    desc: "Integrates ESLint into VS Code",
    publisher: "Microsoft",
    version: "v2.4",
  },
  {
    name: "Dracula Theme",
    desc: "A dark theme for many editors",
    publisher: "Dracula",
    version: "v2.24",
  },
];
