import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section
      id="o-mne"
      className="relative overflow-hidden border-b border-border/60"
    >
      {/* subtle neon glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-neon/15 blur-[140px]"
      />
      {/* grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(1_0_0/4%)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/4%)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center sm:px-6 md:py-36 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/5 px-4 py-1.5 text-sm font-medium text-neon">
          <Sparkles className="size-4" />
          AI &amp; No-Code Developer
        </div>

        <h1 className="max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Vývoj aplikací pomocí{" "}
          <span className="text-neon [text-shadow:0_0_40px_rgb(57_255_20/45%)]">
            Vibe Codingu
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Měním nápady v realitu 10x rychleji pomocí umělé inteligence a
          moderních technologií.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Button
            size="lg"
            className="h-12 bg-neon px-7 text-base font-semibold text-neon-foreground shadow-[0_0_30px_-5px_rgb(57_255_20/60%)] hover:bg-neon/90"
            nativeButton={false}
            render={<a href="#projekty" />}
          >
            Ukázat projekty
            <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 border-border px-7 text-base font-semibold hover:border-neon/50 hover:text-neon"
            nativeButton={false}
            render={<a href="#kontakt" />}
          >
            Kontaktovat
          </Button>
        </div>
      </div>
    </section>
  )
}
