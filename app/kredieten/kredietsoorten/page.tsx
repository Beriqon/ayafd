import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, CreditCard } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Kredietsoorten",
  description:
    "Welke kredietsoort past bij u? Ontdek de verschillen tussen persoonlijke lening, doorlopend krediet, seniorenlening, lease, zzp-lening en restschuldlening.",
}

const creditTypes = [
  {
    title: "Persoonlijke lening",
    text: "Vast leenbedrag, vaste rente en vaste looptijd. Geschikt voor een duidelijk doel zoals verbouwen of auto kopen.",
    href: "/kredieten/kredietsoorten/persoonlijke-lening",
  },
  {
    title: "Doorlopend krediet",
    text: "Meer flexibiliteit als u ruimte wilt achter de hand houden en nog niet exact weet welk bedrag u nodig heeft.",
    href: "/kredieten/kredietsoorten/doorlopend-krediet",
  },
  {
    title: "Seniorenlening",
    text: "Voor situaties waarin inkomen na pensionering centraal staat, bijvoorbeeld bij woningaanpassing of extra bestedingsruimte.",
    href: "/kredieten/kredietsoorten/seniorenlening",
  },
  {
    title: "Private lease of zakelijk leasen",
    text: "Voor mobiliteit met voorspelbare maandkosten. Interessant als u liever betaalt voor gebruik dan voor bezit.",
    href: "/kredieten/kredietsoorten/private-of-zakelijk-leasen",
  },
  {
    title: "ZZP-lening",
    text: "Financiering voor ondernemers op basis van inkomsten, stabiliteit en toekomstperspectief van uw bedrijf.",
    href: "/kredieten/kredietsoorten/zzp-lening",
  },
  {
    title: "Restschuldlening",
    text: "Een oplossing om restschuld na verkoop van een woning gespreid af te lossen in plaats van ineens.",
    href: "/kredieten/kredietsoorten/restschuldlening",
  },
] as const

export default function KredietsoortenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredieten"
        title="Kredietsoorten uitgelegd"
        description="Niet elke lening werkt hetzelfde. We helpen u kiezen welke kredietvorm past bij uw doel, budget en gewenste looptijd."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-8 grid gap-4 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
              <div className="overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
                <Image
                  src="https://images.unsplash.com/photo-1604594849809-dfedbc827105?auto=format&fit=crop&w=1500&q=80"
                  alt="Financiele documenten en pinpas voor kredietkeuze"
                  width={1500}
                  height={900}
                  className="h-56 w-full object-cover sm:h-72"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
                <Image
                  src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1200&q=80"
                  alt="Rekenmachine en eurobiljetten voor leningvergelijking"
                  width={1200}
                  height={900}
                  className="h-56 w-full object-cover sm:h-72"
                />
              </div>
            </div>
            <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <CreditCard className="size-5" strokeWidth={1.75} />
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Welke kredietsoort past bij uw plannen?
                  </h2>
                  <p className="leading-relaxed text-muted-foreground">
                    Soms wilt u niet jarenlang sparen voordat u kunt starten met een verbouwing,
                    verduurzaming of mobiliteitsoplossing. Dan kan een lening uitkomst bieden, mits
                    die goed aansluit op uw inkomen en maandbudget.
                  </p>
                  <p className="leading-relaxed text-muted-foreground">
                    Vergeleken met het verhogen van een hypotheek is consumptief krediet vaak
                    eenvoudiger in aanvraag en meestal zonder taxatie- en notariskosten. Welke
                    vorm past, hangt af van uw doel, gewenste zekerheid en flexibiliteit.
                  </p>
                  <p className="leading-relaxed text-muted-foreground">
                    Daarom zetten we alle opties voor u naast elkaar: maandlast, rente, looptijd
                    en totale kosten. Zo weet u vooraf exact waar u financieel aan toe bent en
                    kiest u met vertrouwen.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Welke kredietsoorten zijn er?
              </h3>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {creditTypes.map((type, index) => (
                  <FadeIn key={type.title} delay={index * 0.04}>
                    <Card className="h-full rounded-2xl border-border/80 shadow-sm">
                      <CardHeader>
                        <CardTitle className="text-lg">{type.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-relaxed text-muted-foreground">{type.text}</p>
                        <Link
                          href={type.href}
                          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                        >
                          Meer informatie
                          <ArrowRight className="size-4" />
                        </Link>
                      </CardContent>
                    </Card>
                  </FadeIn>
                ))}
              </div>
            </div>

            <div className="surface-elevated mt-10 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Geld lenen zonder onnodige zorgen
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Met een goede voorbereiding voorkomt u verrassingen. We helpen u snel inzicht te
                krijgen in wat verantwoord is, welk leenbedrag past en welke kredietvorm het beste
                aansluit op uw situatie.
              </p>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>Inzicht in uw maandlasten</li>
                <li>Reeel beeld van wat verantwoord te lenen is</li>
                <li>Duidelijkheid over totale kosten en looptijd</li>
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">
                  Vraag direct een offerte aan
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
