import type { Metadata } from "next"
import Link from "next/link"
import { Award, Target, Users } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Over ons",
  description:
    "AYA Financiele Diensten B.V. — sinds 2013 onafhankelijk financieel advies vanuit ons kantoor in Apeldoorn.",
}

const values = [
  {
    icon: Users,
    title: "Mens centraal",
    text: "Geen standaardplannen — we kijken naar uw wensen, gezin en toekomst.",
  },
  {
    icon: Target,
    title: "Resultaatgericht",
    text: "Heldere opties en advies dat u kunt uitleggen aan huisgenoten of uw accountant.",
  },
  {
    icon: Award,
    title: "Ervaren",
    text: `Sinds ${siteConfig.founded} actief in hypotheken, verzekeringen en kredieten voor particulier en MKB.`,
  },
] as const

export default function OverOnsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Over ons"
        title="Onafhankelijk advies, dichtbij en betrokken"
        description={`${siteConfig.legalName} helpt particulieren en ondernemers met hypotheken, verzekeringen, kredieten en breder financieel inzicht — persoonlijk en transparant.`}
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <FadeIn>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Onze aanpak
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Financiële keuzes beïnvloeden jaren van uw budget en rust. Daarom nemen we
                tijd voor de kennismaking, leggen we uit wat wel en niet kan, en
                vergelijken we meerdere aanbieders waar dat zinvol is. U krijgt geen
                &apos;snelle deal&apos;, maar een onderbouwd advies dat past bij uw
                situatie.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Ons kantoor staat in Apeldoorn; veel gesprekken kunnen ook online of
                telefonisch — wat u het prettigst vindt.
              </p>
            </FadeIn>
            <FadeIn delay={0.08}>
              <div className="rounded-3xl border border-border bg-card p-8 shadow-md">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                  Feiten
                </p>
                <ul className="mt-6 space-y-4 text-muted-foreground">
                  <li className="flex justify-between gap-4 border-b border-border pb-4">
                    <span>Opgericht</span>
                    <span className="font-medium text-foreground">{siteConfig.founded}</span>
                  </li>
                  <li className="flex justify-between gap-4 border-b border-border pb-4">
                    <span>Rechtsvorm</span>
                    <span className="font-medium text-foreground text-right">B.V.</span>
                  </li>
                  <li className="flex justify-between gap-4 border-b border-border pb-4">
                    <span>KvK</span>
                    <span className="font-medium text-foreground">{siteConfig.kvk}</span>
                  </li>
                  <li className="flex justify-between gap-4 border-b border-border pb-4">
                    <span>AFM-nummer</span>
                    <span className="font-medium text-foreground">12041604</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>Kifid-aansluiting</span>
                    <span className="font-medium text-foreground">300.015259</span>
                  </li>
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="site-section-cool relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage: `radial-gradient(circle at 18% 25%, color-mix(in srgb, var(--brand-navy) 12%, transparent), transparent 52%),
              radial-gradient(circle at 88% 78%, color-mix(in srgb, white 35%, transparent), transparent 48%)`,
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.06}>
                <div className="rounded-2xl border border-border/80 bg-card/90 p-6 shadow-md shadow-black/[0.04] ring-1 ring-primary/[0.05] backdrop-blur-sm">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <v.icon className="size-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-4 font-semibold text-lg">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section-soft relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn delay={0.1}>
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-primary via-brand-royal to-brand-navy-deep px-8 py-10 text-primary-foreground shadow-lg sm:flex-row sm:items-center">
              <p className="max-w-xl text-lg font-medium leading-relaxed">
                Wilt u weten wat wij voor u kunnen betekenen? Plan een vrijblijvend
                kennismakingsgesprek.
              </p>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="h-12 rounded-xl bg-white font-semibold text-primary hover:bg-white/95"
              >
                <Link href="/contact">Naar contact</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
