import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Building2, CircleDollarSign, Handshake, KeyRound } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Zakelijk Financieren",
  description:
    "Zakelijk financieren in Apeldoorn voor ondernemers en MKB. Advies over bedrijfshypotheek, werkkapitaal en investeringsfinanciering.",
}

const financingOptions = [
  {
    title: "Bedrijfspand financieren",
    text: "Financiering voor aankoop, verbouwing of herfinanciering van uw bedrijfspand, met focus op betaalbaarheid en toekomstplannen.",
    icon: Building2,
  },
  {
    title: "Zakelijke hypotheek",
    text: "Een zakelijke hypotheek met duidelijke voorwaarden over looptijd, rente en aflossing, passend bij uw onderneming.",
    icon: CircleDollarSign,
  },
  {
    title: "Zakelijke verhuur",
    text: "Advies voor financiering van zakelijk verhuurd vastgoed met aandacht voor huuropbrengsten, risico en rendement.",
    icon: KeyRound,
  },
] as const

const businessMoneyTopics = [
  {
    title: "Zakelijke betaalrekening",
    text: "Een zakelijke rekening vormt de basis van uw bedrijfsfinancien. We denken mee over een pakket dat past bij uw transacties, betaalpasgebruik en eventuele uitbreiding met creditcard.",
  },
  {
    title: "Zakelijk sparen",
    text: "Wilt u buffers opbouwen voor belasting, investeringen of later? Dan helpt een combinatie van vrij opneembaar en vast sparen om grip te houden op uw liquiditeit.",
  },
  {
    title: "Zakelijk krediet",
    text: "Voor tijdelijke ruimte in uw cashflow kan een zakelijk krediet uitkomst bieden, bijvoorbeeld bij seizoensdrukte of voorfinanciering van opdrachten.",
  },
] as const

export default function ZakelijkFinancierenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Zakelijk Financieren"
        title="Financiering voor ondernemers met groeiplannen"
        description="Wilt u investeren, uitbreiden of meer financiële ruimte creëren? Wij helpen ondernemers in Apeldoorn met onafhankelijk en helder financieringsadvies."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start">
            <FadeIn>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Van financieringsvraag naar concrete oplossing
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Zakelijk financieren draait niet alleen om het laagste rentepercentage. Het gaat
                om een structuur die past bij uw omzet, marges en risico&apos;s. Daarom kijken we
                naar het totaal: looptijd, flexibiliteit en impact op uw maandelijkse ruimte.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                U krijgt een advies dat aansluit op uw onderneming nu en op uw plannen voor de
                komende jaren. Zo houdt u grip op groei zonder onnodige druk op de liquiditeit.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="h-11 rounded-xl font-semibold">
                  <Link href="/contact">
                    Plan zakelijk gesprek
                    <ArrowRight className="ml-1 size-4" />
                  </Link>
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="space-y-5">
                <div className="overflow-hidden rounded-2xl border border-border/70 shadow-premium-md">
                  <Image
                    src="https://images.unsplash.com/photo-1462899006636-339e08d1844e?auto=format&fit=crop&w=1400&q=80"
                    alt="Zakelijke bespreking over financiering"
                    width={1400}
                    height={900}
                    className="h-56 w-full object-cover sm:h-64"
                  />
                </div>
                <div className="surface-elevated rounded-2xl p-6 shadow-premium-md sm:p-7">
                  <h3 className="text-lg font-semibold">Waar we op beoordelen</h3>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                    <li>Betaalbaarheid en cashflow per maand</li>
                    <li>Looptijd en mogelijkheid tot extra aflossen</li>
                    <li>Voorwaarden en flexibiliteit bij verandering</li>
                    <li>Totale kosten over de volledige looptijd</li>
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="site-section-soft relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Basis van uw zakelijke geldzaken
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
              Naast vastgoedfinanciering kijken we ook naar de dagelijkse en strategische
              geldstromen binnen uw bedrijf. Zo sluit uw financiering beter aan op de praktijk.
            </p>
          </FadeIn>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {businessMoneyTopics.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.06}>
                <Card className="h-full rounded-2xl border-border/55 shadow-premium-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section-soft relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Oplossingen voor zakelijk financieren
            </h2>
          </FadeIn>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {financingOptions.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.06}>
                <Card className="h-full rounded-2xl border-border/55 shadow-premium-sm">
                  <CardHeader className="gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <item.icon className="size-5" strokeWidth={1.75} />
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-8 overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
              <Image
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80"
                alt="Ondernemer bekijkt plannen voor bedrijfspand"
                width={1600}
                height={900}
                className="h-56 w-full object-cover sm:h-72"
              />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Waar we specifiek op letten
            </h2>
            <div className="mt-5 space-y-4 text-muted-foreground">
              <p>
                <span className="font-semibold text-foreground">Bedrijfspand:</span> we kijken
                naar aanschafwaarde, eigen inbreng en de impact op uw maandlasten op korte en
                lange termijn.
              </p>
              <p>
                <span className="font-semibold text-foreground">Zakelijke hypotheek:</span> we
                vergelijken rente, looptijd en aflossingsstructuur zodat de financiering past bij
                uw cashflow en groeifase.
              </p>
              <p>
                <span className="font-semibold text-foreground">Zakelijke verhuur:</span> we
                beoordelen huuropbrengst, bezettingsrisico en rendement zodat u verantwoord kunt
                investeren in verhuurd zakelijk vastgoed.
              </p>
              <p>
                <span className="font-semibold text-foreground">Bedrijfshypotheek op maat:</span>{" "}
                wilt u een pand kopen, verbouwen of verduurzamen, dan vergelijken we passende
                hypotheekvormen en rentetypen. We kijken ook of oversluiten interessant is wanneer
                uw huidige rentevaste periode afloopt.
              </p>
              <p>
                <span className="font-semibold text-foreground">Huren of kopen:</span> in sommige
                situaties kan kopen van een bedrijfspand aantrekkelijk zijn omdat u vermogen opbouwt
                binnen uw onderneming. We rekenen voor u door wat dit betekent voor maandlasten,
                flexibiliteit en lange termijn rendement.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="site-section-cool relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col items-start gap-6 rounded-3xl border border-border/60 bg-gradient-to-br from-card via-card to-primary/[0.04] p-8 shadow-premium-lg ring-1 ring-primary/[0.06] sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div className="flex gap-4">
                <Handshake className="size-10 shrink-0 text-primary" strokeWidth={1.5} />
                <div>
                  <h2 className="text-xl font-semibold sm:text-2xl">
                    Zakelijke financiering bespreken?
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Plan een vrijblijvend gesprek. We denken praktisch mee vanuit uw cijfers en
                    ondernemersdoelen.
                  </p>
                </div>
              </div>
              <Button asChild size="lg" className="h-12 w-full rounded-xl font-semibold sm:w-auto sm:px-8">
                <Link href="/contact">Plan gesprek</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
