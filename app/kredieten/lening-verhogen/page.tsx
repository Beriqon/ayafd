import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Lening verhogen",
  description:
    "Lening verhogen: wat is mogelijk, welke voorwaarden gelden en hoe voorkomt u te hoge maandlasten.",
}

export default function LeningVerhogenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredieten"
        title="Lening verhogen"
        description="Extra geld nodig? We kijken eerlijk of verhogen slim is, of dat een andere route beter uitpakt."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-8 overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
              <Image
                src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1500&q=80"
                alt="Persoon bekijkt extra financieringsruimte op tablet"
                width={1500}
                height={900}
                className="h-56 w-full object-cover sm:h-72"
              />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Lening verhogen: wanneer wel, wanneer niet?</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Plannen lopen soms anders dan verwacht. Een verbouwing wordt duurder of er komt een
              extra uitgave bij. Dan kan verhogen helpen, maar niet in elke situatie.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Verhogen is echter niet automatisch de beste keuze. Het is belangrijk om te kijken
              welke route financieel het meest verstandig is: uw huidige lening aanpassen, een
              lening oversluiten of een nieuwe constructie kiezen die beter past bij uw huidige
              situatie.
            </p>

            <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
              Persoonlijke lening verhogen
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Bij een persoonlijke lening zijn rente en looptijd in de basis vastgelegd. Dat geeft
              duidelijkheid, maar maakt rechtstreeks verhogen niet altijd mogelijk binnen dezelfde
              voorwaarden. In de praktijk wordt daarom vaak gekeken naar herstructureren of
              vervangen van de bestaande lening.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Afhankelijk van de voorwaarden van uw huidige contract kan dit zonder extra boetes
              of juist met aandachtspunten gebeuren. Wij rekenen vooraf door of een wijziging
              daadwerkelijk voordeel geeft op maandlast en totale kosten.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Soms blijkt een hoger bedrag zelfs een gunstiger renteklasse op te leveren; in andere
              situaties is het slimmer om juist de looptijd anders in te richten. Daarom werken we
              altijd met scenario&apos;s in plaats van aannames.
            </p>

            <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
              Limiet verhogen bij doorlopend krediet
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Bij een doorlopend krediet is flexibiliteit onderdeel van de constructie. Verhogen
              van de limiet kan daardoor in veel gevallen eenvoudiger geregeld worden, mits uw
              inkomen en draagkracht dat toelaten.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Belangrijk om te onthouden: flexibiliteit is prettig, maar kan de looptijd verlengen
              als u tussentijds weer opnieuw opneemt. Daarom beoordelen we niet alleen wat kan,
              maar vooral wat financieel gezond blijft op langere termijn.
            </p>

            <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
              Eerst vergelijken, dan verhogen
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Wilt u uw lening verhogen of juist alternatieven naast elkaar zien? Dan is vergelijken
              essentieel. We kijken naar rente, looptijd, maandlast en totale kosten, maar ook naar
              praktische punten zoals flexibiliteit bij extra aflossen of tussentijds aanpassen.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Zo voorkomt u dat een snelle oplossing nu prettig lijkt, maar later te zwaar wordt.
              Ons advies is altijd gericht op een oplossing die ook over enkele jaren nog haalbaar
              en verantwoord is.
            </p>

            <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
              Wat heeft u nodig voor een goede beoordeling?
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Voor een realistische beoordeling hebben we actuele gegevens nodig over uw inkomen,
              vaste lasten en bestaande verplichtingen. Bij woninggerelateerde verhogingen kan
              aanvullende documentatie nodig zijn, afhankelijk van de gekozen financieringsvorm.
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>Actueel inkomen en eventueel partnerinkomen</li>
              <li>Overzicht van vaste lasten en lopende leningen</li>
              <li>Doel van de verhoging en gewenste maandruimte</li>
              <li>Bij woninggebonden oplossingen: waardebepaling en relevante woondocumenten</li>
            </ul>

            <div className="mt-10 overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
              <Image
                src="https://images.unsplash.com/photo-1554224155-1696413565d3?auto=format&fit=crop&w=1500&q=80"
                alt="Adviseur bespreekt verhoogde lening met klant"
                width={1500}
                height={900}
                className="h-52 w-full object-cover sm:h-64"
              />
            </div>

            <div className="site-section-soft mt-10 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Wilt u weten of verhogen in uw situatie slim is?
              </h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                We beoordelen uw huidige lening, rekenen alternatieven door en laten helder zien
                welke keuze het beste past bij uw maandlasten en toekomstplannen.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">
                  Mogelijkheden bespreken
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
