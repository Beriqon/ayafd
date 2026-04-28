import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  CheckCircle2,
  FileText,
  Handshake,
  SearchCheck,
} from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PhotoPlaceholder } from "@/components/insurance/photo-placeholder"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Hypotheken",
  description:
    "Onafhankelijk hypotheekadvies in Apeldoorn voor aankoop, oversluiten of verbouwen. AYA Financiele Diensten begeleidt u van vergelijken tot notaris.",
}

const uspItems = [
  {
    icon: Calculator,
    title: "Kosteloos eerste oriëntatiegesprek",
    text: "U krijgt direct inzicht in mogelijkheden, maandlasten en aandachtspunten.",
  },
  {
    icon: SearchCheck,
    title: "Onafhankelijk vergelijken",
    text: "Wij vergelijken aanbieders op rente en voorwaarden, niet alleen op maandbedrag.",
  },
  {
    icon: Handshake,
    title: "Van advies tot geregeld",
    text: "Van eerste berekening tot akkoord en notaris: wij begeleiden het hele traject.",
  },
] as const

const possibilities = [
  "Welke hypotheekvorm past bij uw plannen?",
  "Meenemen, oversluiten of verhogen: wat is slim?",
  "Hoe zet u overwaarde verstandig in?",
  "Welke subsidies of regelingen kunt u benutten?",
  "Wat betekent verbouwen of verduurzamen voor uw maandlast?",
] as const

const processSteps = [
  {
    title: "Kennismaking",
    text: "We bespreken uw woonwensen, inkomsten en mogelijkheden in duidelijke taal.",
  },
  {
    title: "Vergelijken",
    text: "U ontvangt een helder advies op basis van rente, voorwaarden en flexibiliteit.",
  },
  {
    title: "Aanvraag",
    text: "Wij verzorgen de stukken, stemmen af met partijen en houden grip op de planning.",
  },
] as const

export default function HypothekenPage() {
  const mortgageCard = siteConfig.comparisonCards.mortgage

  return (
    <>
      <PageHeader
        eyebrow="Hypotheken"
        title="Compleet advies voor uw woonwensen"
        description="Een huis kopen of uw hypotheek aanpassen is een grote beslissing. Wij helpen u met persoonlijk en onafhankelijk advies, zodat u zeker weet dat de keuzes passen bij uw situatie."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
            <FadeIn>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Zeker weten waar u aan toe bent
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                U wilt niet alleen de laagste rente, maar vooral een hypotheek die op
                lange termijn past bij uw leven. Daarom kijken wij verder dan het
                maandbedrag en vergelijken we op voorwaarden, flexibiliteit en risico&apos;s.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Of u nu starter bent, wilt doorstromen, oversluiten of verbouwen: wij
                begeleiden u stap voor stap. U houdt overzicht, wij regelen de details.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="h-11 rounded-xl font-semibold">
                  <Link href="/contact">
                    Plan gratis kennismaking
                    <ArrowRight className="ml-1 size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                  <Link href="/contact">Maximale hypotheek bespreken</Link>
                </Button>
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <div className="surface-elevated rounded-3xl p-5 shadow-premium-lg sm:p-6">
                <PhotoPlaceholder
                  title="Hypotheekgesprek aan tafel"
                  imageSrc="/hypotheken/hypotheken1.png"
                  className="min-h-56"
                />
                <div className="mt-5 rounded-xl border border-border/70 bg-background/70 p-4">
                  <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                    Waarom klanten voor ons kiezen
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {uspItems.map((item) => (
                      <li key={item.title} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {uspItems.map((h, i) => (
              <FadeIn key={h.title} delay={i * 0.06}>
                <div className="h-full border-t border-border/70 pt-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <h.icon className="size-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold">{h.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{h.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section-cool relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
            <FadeIn>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Inzicht in mogelijkheden
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Financieel overzicht voordat u beslist
              </h2>
              <ul className="mt-5 space-y-3">
                {possibilities.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-muted-foreground">
                    <BadgeCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
            <FadeIn delay={0.08}>
              <PhotoPlaceholder
                title="Woonwensen en hypotheekplan"
                imageSrc="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80"
                className="min-h-72"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="site-section-soft relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Zo begeleiden wij uw hypotheektraject
            </h2>
          </FadeIn>
          <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
            {processSteps.map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.05}>
                <div className="surface-elevated group h-full rounded-2xl p-5 shadow-premium-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-premium-md md:p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-brand-royal-deep text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 ring-2 ring-white/80">
                      {i + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                        Stap {i + 1}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                      <p className="mt-2 text-muted-foreground leading-relaxed">{step.text}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section-soft relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="surface-elevated rounded-2xl p-6 shadow-premium-md sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex gap-4">
                  <FileText className="mt-0.5 size-9 shrink-0 text-primary" strokeWidth={1.5} />
                  <div>
                    <h2 className="text-lg font-semibold sm:text-xl">
                      Vergelijk onze dienstverlening (hypotheken)
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      De AFM-vergelijkingskaart beschrijft hoe wij hypotheekadvies en bemiddeling
                      uitvoeren en welke vergoedingen daarbij kunnen horen. Zo kunt u ons
                      vergelijken met andere adviseurs.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 lg:shrink-0">
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <Button asChild className="h-11 rounded-xl font-semibold">
                      <a href={mortgageCard.href} download>
                        Download vergelijkingskaart
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                      <a href={mortgageCard.href} target="_blank" rel="noopener noreferrer">
                        Open PDF
                      </a>
                    </Button>
                  </div>
                  <Link
                    href="/dienstverleningsdocumenten"
                    className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    Bekijk alle dienstverleningsdocumenten
                  </Link>
                </div>
              </div>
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
                    Klaar om uw woonplannen concreet te maken?
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Plan een vrijblijvend gesprek. We nemen de tijd en geven helder
                    advies zonder ingewikkeld jargon.
                  </p>
                </div>
              </div>
              <Button
                asChild
                size="lg"
                className="h-12 w-full rounded-xl font-semibold sm:w-auto sm:px-8"
              >
                <Link href="/contact">Gratis adviesgesprek</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
