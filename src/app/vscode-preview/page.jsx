import {
  BLOG_URL,
  EMAIL,
  GITHUB_PROFILE,
  GUNS_LOL_URL,
  LINKEDIN_URL,
  TWITTER_URL,
} from "@constants/env";

const projects = [
  {
    name: "BlackBook MCP",
    description: "A cybersecurity knowledge platform for research and technical documentation.",
    label: "Cybersecurity",
  },
  {
    name: "Vanta",
    description: "A security operations platform for monitoring digital assets and threats.",
    label: "Security Operations",
  },
  {
    name: "CyberHub",
    description: "A hub of cybersecurity tools, learning materials, and developer resources.",
    label: "Developer Tools",
  },
  {
    name: "Personal CV",
    description: "A personal resume and portfolio built with Svelte and JSON Resume.",
    label: "Web Development",
  },
];

export const metadata = {
  title: "Portfolio Preview",
  robots: { index: false, follow: false },
};

export default function VSCodePreviewPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] px-6 text-zinc-100 sm:px-10">
      <header className="mx-auto flex max-w-5xl items-center justify-between border-b border-zinc-800 py-5">
        <a href="#home" className="text-sm font-bold tracking-wide text-white">
          DANIEL WAMBUA
        </a>
        <nav className="flex gap-5 text-xs font-medium text-zinc-400">
          <a className="transition-colors hover:text-white" href="#projects">
            Projects
          </a>
          <a className="transition-colors hover:text-white" href="#about">
            About
          </a>
          <a className="transition-colors hover:text-white" href="#contact">
            Contact
          </a>
        </nav>
      </header>

      <section id="home" className="mx-auto max-w-5xl py-14 sm:py-20">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
          Karibu — Software Engineer
        </p>
        <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">
          Building secure, thoughtful digital experiences.
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
          I&apos;m Daniel Wambua, also known as Havoc. I build security-focused software and
          interactive web experiences.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-black transition-colors hover:bg-zinc-200"
          >
            Explore projects
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-lg border border-zinc-700 px-4 py-2.5 text-xs font-bold text-zinc-200 transition-colors hover:border-zinc-500"
          >
            Get in touch
          </a>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-5xl pb-14">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-white">Selected projects</h2>
          <p className="mt-1 text-xs text-zinc-500">A few things I&apos;ve been building.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-5"
            >
              <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                {project.label}
              </p>
              <h3 className="mt-2 text-sm font-bold text-white">{project.name}</h3>
              <p className="mt-2 text-xs leading-5 text-zinc-400">{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer
        id="about"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 border-t border-zinc-800 py-6"
      >
        <p className="text-xs text-zinc-500">© {new Date().getFullYear()} Daniel Wambua</p>
        <nav id="contact" aria-label="Social links" className="flex flex-wrap gap-4 text-xs">
          <a
            className="text-zinc-400 hover:text-white"
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-zinc-400 hover:text-white"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="text-zinc-400 hover:text-white"
            href={TWITTER_URL}
            target="_blank"
            rel="noreferrer"
          >
            X
          </a>
          <a
            className="text-zinc-400 hover:text-white"
            href={GUNS_LOL_URL}
            target="_blank"
            rel="noreferrer"
          >
            Guns.lol
          </a>
          <a
            className="text-zinc-400 hover:text-white"
            href={BLOG_URL}
            target="_blank"
            rel="noreferrer"
          >
            Blog
          </a>
        </nav>
      </footer>
    </main>
  );
}
