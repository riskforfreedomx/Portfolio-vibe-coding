"use client"

import { useState } from "react"
import {
  Sparkles,
  Loader2,
  FileSearch,
  CheckCircle2,
  AlertTriangle,
  MessageSquareQuote,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

type Status = "idle" | "loading" | "done"

const KEY_MATCHES = [
  "Zkušenosti s React a moderním frontend vývojem",
  "Silné znalosti TypeScriptu a tvorby komponent",
  "Prokazatelná praxe v agilním (Scrum) prostředí",
]

const MISSING_KEYWORDS = [
  "Chybí zmínka o zkušenostech s CI/CD a nasazením",
  "Není uvedena znalost testovacích frameworků (Jest, Playwright)",
]

const SCORE = 85

export function CvAssistant() {
  const [cv, setCv] = useState("")
  const [job, setJob] = useState("")
  const [status, setStatus] = useState<Status>("idle")

  function handleAnalyze() {
    setStatus("loading")
    setTimeout(() => setStatus("done"), 2000)
  }

  return (
    <section id="cv-asistent" className="border-t border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/5 px-3 py-1 text-xs font-medium text-neon">
            <Sparkles className="h-3.5 w-3.5" />
            AI Asistent
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Ukázka: AI Asistent pro CV
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Vložte svůj životopis a popis pracovní pozice. Umělá inteligence vyhodnotí
            míru shody a navrhne, jak vaše CV vylepšit.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Inputs */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="cv-text" className="text-sm font-medium">
                  Zkopírujte text životopisu (CV)
                </Label>
                <Textarea
                  id="cv-text"
                  value={cv}
                  onChange={(e) => setCv(e.target.value)}
                  placeholder="Vložte sem text vašeho životopisu..."
                  className="min-h-44 resize-none border-border bg-secondary/40 focus-visible:border-neon/50 focus-visible:ring-neon/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="job-text" className="text-sm font-medium">
                  Zkopírujte text pracovní nabídky (Job Description)
                </Label>
                <Textarea
                  id="job-text"
                  value={job}
                  onChange={(e) => setJob(e.target.value)}
                  placeholder="Vložte sem text pracovní nabídky..."
                  className="min-h-44 resize-none border-border bg-secondary/40 focus-visible:border-neon/50 focus-visible:ring-neon/20"
                />
              </div>
              <Button
                onClick={handleAnalyze}
                disabled={status === "loading"}
                className="h-12 w-full bg-neon text-base font-semibold text-neon-foreground shadow-[0_0_30px_-5px_rgb(57_255_20/60%)] transition-all hover:bg-neon/90 disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Analyzuji...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Analyzovat shodu pomocí AI
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Results */}
          <div className="rounded-2xl border border-border bg-card p-6">
            {status === "idle" && (
              <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-secondary/50">
                  <FileSearch className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Vložte texty a spusťte analýzu
                </p>
              </div>
            )}

            {status === "loading" && (
              <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
                <Loader2 className="h-10 w-10 animate-spin text-neon" />
                <p className="mt-4 text-sm text-muted-foreground">
                  Probíhá analýza shody...
                </p>
              </div>
            )}

            {status === "done" && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-6">
                {/* Score */}
                <div className="flex items-center gap-5 rounded-xl border border-neon/30 bg-neon/5 p-5">
                  <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                    <svg className="h-20 w-20 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-border"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="var(--neon)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={`${(SCORE / 100) * 264} 264`}
                      />
                    </svg>
                    <span className="absolute text-lg font-bold text-neon">{SCORE}%</span>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-neon">{SCORE}% Shoda</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Vaše CV velmi dobře odpovídá této pozici.
                    </p>
                  </div>
                </div>

                {/* Key matches */}
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold">
                    <CheckCircle2 className="h-4 w-4 text-neon" />
                    Klíčová shoda
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {KEY_MATCHES.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Missing keywords */}
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Co v CV chybí
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {MISSING_KEYWORDS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-amber-200/70">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cover message */}
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold">
                    <MessageSquareQuote className="h-4 w-4 text-neon" />
                    Návrh motivační zprávy
                  </h3>
                  <p className="mt-3 rounded-xl border border-border bg-secondary/40 p-4 text-sm leading-relaxed text-muted-foreground">
                    {"Dobrý den, se zájmem reaguji na vaši nabídku. Mé zkušenosti s Reactem a "}
                    {"TypeScriptem v agilním prostředí přesně odpovídají vašim požadavkům. "}
                    {"Rád/a bych svými dovednostmi přispěl/a k úspěchu vašeho týmu a věřím, "}
                    {"že vám mohu nabídnout okamžitý přínos."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
