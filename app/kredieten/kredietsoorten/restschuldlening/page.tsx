import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Restschuldlening",
  description:
    "Restschuldlening na woningverkoop: mogelijkheden om restschuld gespreid af te lossen onder duidelijke voorwaarden.",
}

export default function RestschuldleningPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredietsoorten"
        title="Restschuldlening"
        description="Bij verkoop met verlies kan restschuld ontstaan. Een restschuldlening kan helpen om die schuld overzichtelijk en beheersbaar af te lossen."
      />
      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl border border-border/60 shadow-premium-md">
              <div className="relative aspect-[21/8]">
                <Image
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80"
                  alt="Restschuldlening"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 1100px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-6 sm:p-8">
                  <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Rust en overzicht bij restschuld
                  </h2>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Wat betekent restschuld?
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Als de verkoopopbrengst lager is dan de openstaande hypotheek, blijft er een
                  bedrag over dat terugbetaald moet worden.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Dat bedrag komt bovenop eventuele kosten van verhuizen en opnieuw inrichten, wat
                  de financiële druk in korte tijd flink kan verhogen.
                </p>
              </div>

              <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Gespreid aflossen
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Met een passende lening kunt u de terugbetaling spreiden, zodat u niet in een
                  keer een groot bedrag hoeft op te brengen.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Een vaste rente en duidelijke looptijd kunnen extra rust geven, omdat u vooraf
                  weet wat de maandlast wordt en wanneer de verplichting eindigt.
                </p>
              </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Waar moet u vooraf op letten?
              </h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>De verhouding tussen nieuwe woonlasten en restschuldlasten.</li>
                <li>De gewenste looptijd en het effect op totale kosten.</li>
                <li>Eventuele fiscale aspecten en actuele regelgeving.</li>
                <li>Hoeveel buffer u nodig heeft na verhuizing of verkoop.</li>
              </ul>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Met een goede analyse voorkomt u dat een tijdelijke oplossing later voor nieuwe
                financiële spanning zorgt.
              </p>
            </div>

            <div className="site-section-soft mt-8 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">Restschuld direct bespreken?</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                Wij kijken naar de haalbaarheid, maandlast en voorwaarden, zodat u weer grip krijgt
                op uw financiële situatie.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="h-11 rounded-xl font-semibold">
                  <Link href="/contact">
                    Restschuldlening bespreken
                    <ArrowRight className="ml-1 size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                  <Link href="/kredieten/kredietsoorten">
                    <ArrowLeft className="mr-1 size-4" />
                    Terug naar kredietsoorten
                  </Link>
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
