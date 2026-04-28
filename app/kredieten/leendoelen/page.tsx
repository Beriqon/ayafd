import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Target } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Leendoelen",
  description:
    "Leendoelen uitgelegd: verbouwen, verduurzamen, auto financieren of leningen samenvoegen met passend advies.",
}

export default function LeendoelenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredieten"
        title="Leendoelen"
        description="Waar heeft u het geld voor nodig? Dat bepaalt welke lening het beste bij u past."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-8 overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
              <Image
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1500&q=80"
                alt="Mensen bespreken plannen en financiële doelen"
                width={1500}
                height={900}
                className="h-56 w-full object-cover sm:h-72"
              />
            </div>
            <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Target className="size-5" strokeWidth={1.75} />
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Welke plannen heeft u?</h2>
                  <p className="leading-relaxed text-muted-foreground">
                    Een lening wordt meestal afgesloten voor een concreet plan: iets aanschaffen,
                    verbeteren of vervangen zonder jarenlang te hoeven wachten tot het volledige
                    bedrag is gespaard. Denk aan mobiliteit, woningverbetering of duurzame
                    investeringen.
                  </p>
                  <p className="leading-relaxed text-muted-foreground">
                    Het doel bepaalt welke lening logisch is. Daarom beginnen we altijd met uw plan
                    en pas daarna met rente, looptijd en maandlast.
                  </p>
                  <p className="leading-relaxed text-muted-foreground">
                    Zo zorgt u dat de financiering uw plannen ondersteunt, in plaats van uw budget
                    onnodig te belasten.
                  </p>
                </div>
              </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Veelgekozen leendoelen
              </h3>
              <ul className="mt-4 grid gap-2 text-muted-foreground sm:grid-cols-2">
                <li>Aanleg of renovatie van de tuin</li>
                <li>Auto financieren</li>
                <li>Boot financieren</li>
                <li>Camper financieren</li>
                <li>Caravan financieren</li>
                <li>Elektrische fiets financieren</li>
                <li>Motor financieren</li>
                <li>Openhaard of kachel plaatsen</li>
                <li>Verbouwing financieren</li>
                <li>Stacaravan financieren</li>
                <li>Zonnepanelen financieren</li>
                <li>Leningen samenvoegen</li>
              </ul>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Staat uw doel er niet tussen? Geen probleem. We beoordelen ook minder standaard
                aanvragen en denken mee over een passende, verantwoorde opzet.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Eerst vergelijken, dan beslissen
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Welke lening het beste past, hangt af van meer dan alleen de rente. We kijken ook
                naar flexibiliteit, aflossingsmogelijkheden, looptijd en de totale kosten over de
                volledige periode.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Daardoor krijgt u niet alleen een aanbod, maar een advies dat aansluit op uw
                financiële ruimte nu en op uw plannen voor de komende jaren.
              </p>
            </div>

            <div className="site-section-soft mt-8 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Ander leendoel of direct advies nodig?
              </h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                Neem contact op met AYA Financiele Diensten voor een vrijblijvende beoordeling.
                We helpen u snel met inzicht in mogelijkheden, maandlasten en een route die bij u
                past.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">
                  Vraag een lening aan
                  <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                <Link href="/kredieten">
                  <ArrowLeft className="mr-1 size-4" />
                  Terug naar kredieten
                </Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
