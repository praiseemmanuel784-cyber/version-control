import Link from "next/link"
import {
  PiSparkleDuotone,
  PiArrowRight,
  PiGithubLogo,
  PiLinkedinLogo,
  PiTwitterLogo,
  PiEnvelopeSimple,
  PiMapPin,
  PiBriefcase,
  PiCalendarBlank,
  PiCaretRight,
  PiGlobe,
} from "react-icons/pi"
import { ThemeToggle } from "@/components/theme-toggle"

const skills = [
  { name: "TypeScript", level: 95 },
  { name: "React", level: 92 },
  { name: "Next.js", level: 90 },
  { name: "Node.js", level: 88 },
  { name: "PostgreSQL", level: 85 },
  { name: "Tailwind CSS", level: 92 },
  { name: "Prisma", level: 85 },
  { name: "Docker", level: 78 },
  { name: "GraphQL", level: 75 },
  { name: "Python", level: 80 },
  { name: "AWS", level: 72 },
  { name: "Figma", level: 70 },
]

const projects = [
  {
    title: "Praiseken",
    description:
      "A modern social platform with real-time interactions, dark/light theme, and a sleek glassmorphism design system. Built with Next.js 16, Auth.js, and PostgreSQL.",
    tags: ["Next.js", "TypeScript", "Auth.js", "Prisma", "PostgreSQL"],
    url: "https://github.com",
    icon: PiSparkleDuotone,
  },
  {
    title: "Project Atlas",
    description:
      "Open-source analytics dashboard for SaaS businesses. Features real-time metrics, team collaboration, and custom report builders.",
    tags: ["React", "Node.js", "PostgreSQL", "WebSocket"],
    url: "https://github.com",
    icon: PiGlobe,
  },
  {
    title: "Flux Design System",
    description:
      "A comprehensive React component library with 40+ components, dark/light mode, accessibility-first design, and Figma integration.",
    tags: ["React", "TypeScript", "Storybook", "Figma"],
    url: "https://github.com",
    icon: PiSparkleDuotone,
  },
]

const experience = [
  {
    role: "Senior Frontend Engineer",
    company: "TechCorp Inc.",
    period: "2024 — Present",
    description:
      "Leading the frontend architecture for a suite of enterprise products. Migrated legacy codebase to Next.js 16, improving performance by 40%.",
  },
  {
    role: "Full-Stack Developer",
    company: "StartupXYZ",
    period: "2022 — 2024",
    description:
      "Built and shipped 3 products from scratch. Designed the design system, implemented CI/CD pipelines, and mentored junior developers.",
  },
  {
    role: "Junior Developer",
    company: "WebAgency Co.",
    period: "2020 — 2022",
    description:
      "Developed responsive web applications for 15+ clients. Specialized in React, performance optimization, and cross-browser compatibility.",
  },
]

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <header className="fixed top-0 z-50 w-full border-b border-border-subtle bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/portfolio" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <PiSparkleDuotone size={18} className="text-primary" />
            </div>
            <span className="text-base font-semibold text-text-primary">Your Name</span>
          </Link>
          <nav className="flex items-center gap-1">
            <ThemeToggle />
            <a
              href="#projects"
              className="hidden rounded-lg px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary sm:block"
            >
              Work
            </a>
            <a
              href="#contact"
              className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-white shadow-glow transition-all hover:bg-primary-hover"
            >
              Get in touch
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,92,255,0.08)_0%,transparent_50%)]" />
          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 shadow-glow ring-2 ring-primary/20">
                  <span className="text-3xl font-bold text-primary">A</span>
                </div>
                <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-success shadow-soft">
                  <div className="h-3 w-3 rounded-full bg-white" />
                </div>
              </div>
            </div>
            <h1 className="mb-4 text-5xl font-bold leading-tight tracking-tight text-text-primary sm:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-primary to-accent-cyan bg-clip-text text-transparent">
                Alex Morgan
              </span>
            </h1>
            <p className="mx-auto mb-4 max-w-xl text-lg text-text-secondary">
              Full-stack developer &amp; product designer. I build beautiful, performant web
              applications that people love to use.
            </p>
            <div className="mb-2 flex items-center justify-center gap-2 text-sm text-text-muted">
              <PiMapPin size={14} />
              <span>San Francisco, CA</span>
              <span className="mx-2">&middot;</span>
              <PiBriefcase size={14} />
              <span>Open to work</span>
            </div>
            <div className="mt-8 flex items-center justify-center gap-3">
              <a
                href="#contact"
                className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-white shadow-glow transition-all hover:bg-primary-hover"
              >
                Get in touch
                <PiArrowRight size={16} className="ml-1.5 inline" />
              </a>
              <a
                href="#projects"
                className="rounded-full border border-border-subtle bg-surface-glass px-6 py-3 text-sm font-medium text-text-primary backdrop-blur-md transition-all hover:bg-surface-elevated"
              >
                View my work
              </a>
            </div>
            <div className="mt-8 flex items-center justify-center gap-5">
              <a href="https://github.com" className="text-text-muted transition-colors hover:text-text-primary" target="_blank" rel="noopener noreferrer">
                <PiGithubLogo size={22} />
              </a>
              <a href="https://linkedin.com" className="text-text-muted transition-colors hover:text-text-primary" target="_blank" rel="noopener noreferrer">
                <PiLinkedinLogo size={22} />
              </a>
              <a href="https://twitter.com" className="text-text-muted transition-colors hover:text-text-primary" target="_blank" rel="noopener noreferrer">
                <PiTwitterLogo size={22} />
              </a>
            </div>
          </div>
        </section>

        <section className="border-t border-border-subtle px-6 py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-2 text-3xl font-bold text-text-primary">About me</h2>
            <div className="mb-4 h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent-cyan" />
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                I&apos;m a full-stack developer with 5+ years of experience building web applications
                that balance beautiful design with rock-solid engineering. I specialize in the React
                ecosystem — TypeScript, Next.js, Node.js — and love crafting products that feel
                polished from every angle.
              </p>
              <p>
                Currently, I&apos;m a Senior Frontend Engineer at TechCorp, where I lead the frontend
                architecture for a suite of enterprise products. Previously, I built and shipped
                products at StartupXYZ and cut my teeth at a fast-paced web agency.
              </p>
              <p>
                Outside of code, I&apos;m into typography, coffee, and open-source. I believe the best
                products come from teams that care deeply about craft and user experience.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-border-subtle px-6 py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-2 text-3xl font-bold text-text-primary">Skills</h2>
            <div className="mb-10 h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent-cyan" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl border border-border-subtle bg-surface-glass p-4 backdrop-blur-md transition-all hover:border-primary/30 hover:shadow-soft"
                >
                  <p className="mb-2 text-sm font-medium text-text-primary">{skill.name}</p>
                  <div className="h-1.5 overflow-hidden rounded-full bg-background-tertiary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent-cyan transition-all"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="border-t border-border-subtle px-6 py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-2 text-3xl font-bold text-text-primary">Projects</h2>
            <div className="mb-10 h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent-cyan" />
            <div className="space-y-6">
              {projects.map((project) => (
                <a
                  key={project.title}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden rounded-2xl border border-border-subtle bg-surface-glass p-6 backdrop-blur-md transition-all hover:border-primary/30 hover:shadow-elevated sm:p-8"
                >
                  <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/5 blur-3xl transition-all group-hover:bg-primary/10" />
                  <div className="relative flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <project.icon size={22} className="text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <h3 className="text-lg font-semibold text-text-primary">{project.title}</h3>
                        <PiCaretRight size={14} className="text-text-muted transition-transform group-hover:translate-x-0.5" />
                      </div>
                      <p className="mb-4 text-sm leading-relaxed text-text-secondary">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-background-tertiary px-3 py-1 text-xs font-medium text-text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border-subtle px-6 py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-2 text-3xl font-bold text-text-primary">Experience</h2>
            <div className="mb-10 h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent-cyan" />
            <div className="relative space-y-8 pl-8 before:absolute before:left-3 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-border-subtle">
              {experience.map((item) => (
                <div key={item.role} className="relative">
                  <div className="absolute -left-8 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-border-subtle bg-background">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div className="rounded-2xl border border-border-subtle bg-surface-glass p-6 backdrop-blur-md">
                    <div className="mb-1 flex items-center gap-2 text-xs text-text-muted">
                      <PiCalendarBlank size={12} />
                      <span>{item.period}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary">{item.role}</h3>
                    <p className="mb-2 text-sm font-medium text-primary">{item.company}</p>
                    <p className="text-sm leading-relaxed text-text-secondary">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative border-t border-border-subtle px-6 py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(124,92,255,0.06)_0%,transparent_50%)]" />
          <div className="relative mx-auto max-w-2xl text-center">
            <div className="mb-6 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <PiEnvelopeSimple size={24} className="text-primary" />
              </div>
            </div>
            <h2 className="mb-4 text-3xl font-bold text-text-primary">Let&apos;s work together</h2>
            <p className="mb-10 text-text-secondary">
              I&apos;m always open to new opportunities, collaborations, and interesting projects.
              Whether you have a question or just want to say hi, I&apos;ll get back to you.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="mailto:hello@alexmorgan.dev"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-white shadow-glow transition-all hover:bg-primary-hover sm:w-auto"
              >
                <PiEnvelopeSimple size={16} />
                hello@alexmorgan.dev
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface-glass px-6 py-3.5 text-sm font-medium text-text-primary backdrop-blur-md transition-all hover:bg-surface-elevated sm:w-auto"
              >
                <PiGithubLogo size={16} />
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface-glass px-6 py-3.5 text-sm font-medium text-text-primary backdrop-blur-md transition-all hover:bg-surface-elevated sm:w-auto"
              >
                <PiLinkedinLogo size={16} />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border-subtle py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <PiSparkleDuotone size={16} className="text-primary" />
            <span className="text-sm text-text-muted">&copy; 2026 Alex Morgan</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted transition-colors hover:text-text-primary">
              <PiGithubLogo size={16} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted transition-colors hover:text-text-primary">
              <PiLinkedinLogo size={16} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted transition-colors hover:text-text-primary">
              <PiTwitterLogo size={16} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
