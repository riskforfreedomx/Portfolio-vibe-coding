import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { KanbanBoard } from "@/components/kanban-board"
import { FinanceDashboard } from "@/components/finance-dashboard"
import { CvAssistant } from "@/components/cv-assistant"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Projects />
        <KanbanBoard />
        <FinanceDashboard />
        <CvAssistant />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
