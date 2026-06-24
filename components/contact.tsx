import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section id="kontakt" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-16 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-full h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/15 blur-[120px]"
          />
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Máte nápad? Pojďme ho zrealizovat.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Ozvěte se mi a společně proměníme vaši vizi ve funkční aplikaci.
          </p>
          <div className="mt-8 flex justify-center">
            <Button
              size="lg"
              className="h-12 bg-neon px-7 text-base font-semibold text-neon-foreground shadow-[0_0_30px_-5px_rgb(57_255_20/60%)] hover:bg-neon/90"
              nativeButton={false}
              render={<a href="mailto:ahoj@portfolio.cz" />}
            >
              <Mail className="size-4" />
              Napsat e-mail
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
