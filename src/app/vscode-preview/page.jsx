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
    category: "Cybersecurity",
    description:
      "A searchable knowledge platform connecting security research, technical documentation, and intelligence.",
    accent: "#9b8cff",
    mark: "B",
  },
  {
    name: "Vanta",
    category: "Security operations",
    description:
      "A focused workspace for monitoring digital assets, investigating threats, and tracking vulnerabilities.",
    accent: "#ff9b72",
    mark: "V",
  },
  {
    name: "CyberHub",
    category: "Developer tools",
    description:
      "A practical hub for security tools, learning materials, references, and developer workflows.",
    accent: "#58d6c6",
    mark: "C",
  },
  {
    name: "Personal CV",
    category: "Web experience",
    description: "A structured résumé and portfolio experience built with Svelte and JSON Resume.",
    accent: "#f0c66e",
    mark: "D",
  },
];

export const metadata = {
  title: "Portfolio Demo Preview",
  robots: { index: false, follow: false },
};

export default function VSCodePreviewPage() {
  return (
    <main className="relative h-dvh min-h-screen w-full overflow-x-hidden overflow-y-auto bg-[#0b1020] text-slate-100 selection:bg-cyan-300/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-[28rem] h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]"
      />

      <header className="sticky top-0 z-10 border-b border-white/10 bg-[#0b1020]/85 px-6 backdrop-blur-xl sm:px-10">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between">
          <a
            href="#demo-home"
            className="flex items-center gap-2.5 font-bold tracking-tight text-white"
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-blue-500 text-xs font-black text-[#0b1020]">
              H
            </span>
            <span>
              HAVOC<span className="text-cyan-300">.DEV</span>
            </span>
          </a>
          <nav
            aria-label="Main navigation"
            className="flex gap-5 text-xs font-semibold text-slate-400 sm:gap-8"
          >
            <a className="transition-colors hover:text-white" href="#demo-work">
              Work
            </a>
            <a className="transition-colors hover:text-white" href="#demo-about">
              About
            </a>
            <a className="transition-colors hover:text-white" href="#demo-contact">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <div className="relative mx-auto max-w-6xl space-y-20 px-6 py-14 sm:px-10 sm:py-20">
        <section
          id="demo-home"
          className="grid items-center gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Security-minded software engineer
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl">
              Thoughtful software for a more{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
                secure world.
              </span>
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              I&apos;m Daniel Wambua, also known as Havoc. I turn complex ideas into useful security
              tools and polished digital experiences.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#demo-work"
                className="rounded-xl bg-cyan-300 px-5 py-3 text-xs font-extrabold text-[#0b1020] shadow-lg shadow-cyan-950/30 transition-transform hover:-translate-y-0.5"
              >
                Explore selected work
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-white/10"
              >
                Get in touch
              </a>
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#172742] via-[#111a2e] to-[#17162e] p-6 shadow-2xl shadow-black/20">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-cyan-400/15 blur-3xl"
            />
            <div className="relative">
              <div className="mb-8 flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                  Currently building
                </span>
                <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[9px] font-bold text-emerald-200">
                  OPEN TO COLLAB
                </span>
              </div>
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-violet-400 text-2xl font-black text-[#10182a]">
                DW
              </div>
              <h2 className="mt-5 text-lg font-bold text-white">Ideas into impact.</h2>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                Building practical tools at the intersection of cybersecurity, software, and
                thoughtful design.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Security", "Full-stack", "Open source"].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-white/5 px-3 py-1.5 text-[10px] font-semibold text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <section id="demo-work" className="space-y-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                Selected work
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Built to be useful.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-5 text-slate-400">
              Projects exploring security, knowledge, and better developer experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.name}
                className="group rounded-2xl border border-white/10 bg-[#111a2e] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#141f36]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-xl text-lg font-black text-[#0b1020]"
                    style={{ backgroundColor: project.accent }}
                  >
                    {project.mark}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{project.name}</h3>
                <p className="mt-2 min-h-10 text-xs leading-5 text-slate-400">
                  {project.description}
                </p>
                <div className="mt-4 h-px bg-gradient-to-r from-white/15 to-transparent" />
              </article>
            ))}
          </div>
        </section>

        <section
          id="demo-about"
          className="grid gap-8 border-t border-white/10 pt-8 md:grid-cols-[1fr_1fr_0.8fr]"
        >
          <div className="space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">
              A little about me
            </p>
            <h2 className="text-lg font-bold text-white">Curious by nature. Careful by design.</h2>
            <p className="text-xs leading-6 text-slate-400">
              I enjoy making complex systems easier to understand and building software people can
              rely on.
            </p>
          </div>
          <div className="space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
              What I value
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                Clear, maintainable engineering
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
                Security as a foundation
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Accessible, thoughtful design
              </li>
            </ul>
          </div>
          <div id="demo-contact" className="space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-300">
              Say hello
            </p>
            <h2 className="text-lg font-bold text-white">Let&apos;s make something matter.</h2>
            <nav aria-label="Social links" className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-xs">
              <a
                className="text-slate-300 transition-colors hover:text-cyan-300"
                href={`mailto:${EMAIL}`}
              >
                Email
              </a>
              <a
                className="text-slate-300 transition-colors hover:text-cyan-300"
                href={GITHUB_PROFILE}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="text-slate-300 transition-colors hover:text-cyan-300"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="text-slate-300 transition-colors hover:text-cyan-300"
                href={TWITTER_URL}
                target="_blank"
                rel="noreferrer"
              >
                X
              </a>
              <a
                className="text-slate-300 transition-colors hover:text-cyan-300"
                href={GUNS_LOL_URL}
                target="_blank"
                rel="noreferrer"
              >
                Guns.lol
              </a>
              <a
                className="text-slate-300 transition-colors hover:text-cyan-300"
                href={BLOG_URL}
                target="_blank"
                rel="noreferrer"
              >
                Blog
              </a>
            </nav>
          </div>
        </section>
      </div>

      <footer className="relative border-t border-white/10 px-6 py-7 text-center text-xs text-slate-500">
        © Daniel Wambua · Built with care.
      </footer>
    </main>
  );
}
