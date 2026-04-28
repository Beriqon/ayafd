import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Persoonlijke lening",
  description:
    "Persoonlijke lening met vast leenbedrag, vaste rente en duidelijke looptijd. Geschikt voor grotere uitgaven met voorspelbare maandlasten.",
}

export default function PersoonlijkeLeningPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredietsoorten"
        title="Persoonlijke lening"
        description="Voor grotere plannen zoals een auto, camper of verbouwing. Met een persoonlijke lening krijgt u duidelijkheid vooraf, zonder verrassingen tijdens de looptijd."
      />
      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Duidelijkheid vanaf de eerste dag
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Een persoonlijke lening is bedoeld voor een concreet bestedingsdoel. U leent een
                vast bedrag, spreekt een looptijd af en betaalt iedere maand een vast termijnbedrag.
                Daardoor weet u precies waar u financieel aan toe bent.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Deze vorm wordt vaak gekozen bij uitgaven die u niet in delen wilt financieren,
                zoals een auto, camper, woningverbetering of verduurzaming. Het leenbedrag wordt
                in een keer beschikbaar gesteld, zodat u direct kunt uitvoeren.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Wat kost een persoonlijke lening?
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Uw maandtermijn bestaat uit rente en aflossing. Bij een persoonlijke lening blijft
                de rente doorgaans gelijk gedurende de volledige looptijd. Dat betekent dat uw
                maandlast meestal niet schommelt.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                De exacte kosten hangen af van factoren zoals leenbedrag, looptijd en uw financiële
                profiel. Daarom maken we vooraf een heldere berekening, zodat u niet alleen de
                maandlast ziet, maar ook de totale kosten over de hele looptijd.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Waarom kiezen voor deze kredietvorm?
              </h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>Vast leenbedrag en vaste einddatum</li>
                <li>Duidelijke en voorspelbare maandlast</li>
                <li>Vaak mogelijkheid tot extra aflossen</li>
                <li>Geschikt voor concrete en eenmalige uitgaven</li>
              </ul>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Extra aflossen kan in veel gevallen zonder boete, waardoor u sneller klaar kunt
                zijn. Wel is het goed om te weten dat afgeloste bedragen bij deze vorm meestal niet
                opnieuw kunnen worden opgenomen.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Onafhankelijk advies maakt het verschil
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                We vergelijken meerdere aanbieders en letten daarbij op meer dan alleen rente. Ook
                voorwaarden, flexibiliteit en totale kosten tellen mee in het advies.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Daarbij kijken we expliciet of de looptijd past bij het doel dat u financiert.
                Zo voorkomt u dat u langer aflost dan wenselijk en blijft de lening in balans met
                uw financiële planning.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Vanaf relatief lagere leenbedragen maken we al een complete berekening, zodat u op
                basis van feiten kunt beslissen.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">
                  Persoonlijke lening bespreken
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
          </FadeIn>
        </div>
      </section>
    </>
  )
}
