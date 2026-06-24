import { BarChart, FileText, Layout, ArrowUpRight } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type Project = {
  title: string
  description: string
  icon: LucideIcon
}

const projects: Project[] = [
  {
    title: "AI Asistent pro CV",
    description: "Analýza životopisů pomocí umělé inteligence.",
    icon: FileText,
  },
  {
    title: "Finanční Dashboard",
    description: "Interaktivní vizualizace firemních dat.",
    icon: BarChart,
  },
  {
    title: "Moderní Kanban Board",
    description: "Správa projektů s funkcí drag & drop.",
    icon: Layout,
  },
]

export function Projects() {
  return (
    <section id="projekty" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Moje interaktivní projekty
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Vybrané aplikace postavené na špičkových AI a moderních
            technologiích.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon
            return (
              <a
                key={project.title}
                href="#kontakt"
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-neon/40 hover:shadow-[0_0_40px_-12px_rgb(57_255_20/45%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-neon/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="mb-6 flex size-12 items-center justify-center rounded-xl border border-border bg-muted text-neon transition-colors duration-300 group-hover:border-neon/40 group-hover:bg-neon/10">
                  <Icon className="size-6" />
                </div>

                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neon" />
                </div>

                <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
