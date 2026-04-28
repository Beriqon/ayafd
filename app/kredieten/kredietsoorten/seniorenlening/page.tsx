import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Seniorenlening",
  description:
    "Seniorenlening voor situaties na pensionering, met aandacht voor AOW, pensioeninkomen en betaalbaarheid.",
}

export default function SeniorenleningPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredietsoorten"
        title="Seniorenlening"
        description="Ook op latere leeftijd kunnen er plannen zijn die financiering vragen. Een seniorenlening kan dan een passende oplossing zijn."
      />
      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl border border-border/60 shadow-premium-md">
              <div className="relative aspect-[21/8]">
                <Image
                  src="https://images.unsplash.com/photo-1475503572774-15a45e5d60b9?auto=format&fit=crop&w=1600&q=80"
                  alt="Seniorenlening"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 1100px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-6 sm:p-8">
                  <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Financieren met rust en overzicht
                  </h2>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Wat maakt deze lening anders?
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Bij seniorenfinanciering wegen inkomsten uit AOW en pensioen zwaarder mee. We
                  beoordelen betaalbaarheid op de lange termijn en vermijden overbelasting.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Het doel is niet maximaal lenen, maar verantwoord financieren. Juist in deze
                  levensfase is overzicht belangrijk: wat blijft er over na vaste lasten, zorgkosten
                  en reserveringen voor onverwachte uitgaven?
                </p>
              </div>

              <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Ook voor oversluiten en bundelen
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Heeft u al lopende leningen? Dan kan samenvoegen soms meer rust geven in
                  maandlast en administratie. Wij rekenen uit of dit echt voordeel oplevert.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  We kijken daarbij niet alleen naar rente, maar ook naar resterende looptijden,
                  flexibiliteit en voorwaarden bij extra aflossen. Zo voorkomt u dat een ogenschijnlijk
                  lagere maandlast uiteindelijk duurder uitvalt.
                </p>
              </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Praktische aandachtspunten vooraf
              </h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>Hoe lang wilt en kunt u verantwoord aflossen?</li>
                <li>Wat is uw gewenste maandruimte na alle vaste lasten?</li>
                <li>Is de aanvraag individueel of gezamenlijk, en wat betekent dat voor inkomenstoetsing?</li>
                <li>Wilt u vooral zekerheid of juist extra flexibiliteit in aflossing?</li>
              </ul>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Met deze voorbereiding kunnen we sneller naar een voorstel dat echt bij uw situatie
                en wensen aansluit.
              </p>
            </div>

            <div className="site-section-soft mt-8 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">Seniorenlening bespreken?</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                We nemen rustig de tijd om te bekijken wat haalbaar is in uw situatie en welke
                maandlast ook op langere termijn comfortabel blijft.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="h-11 rounded-xl font-semibold">
                  <Link href="/contact">
                    Seniorenlening bespreken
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
