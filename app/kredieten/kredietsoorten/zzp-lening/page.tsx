import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "ZZP-lening",
  description:
    "ZZP-lening voor ondernemers: financiering met beoordeling op omzet, stabiliteit en toekomstperspectief.",
}

export default function ZzpLeningPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredietsoorten"
        title="ZZP-lening"
        description="Als zelfstandige kunt u financieren voor groei, investeringen of priveplannen. De juiste vorm hangt af van uw cijfers en doel."
      />
      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl border border-border/60 shadow-premium-md">
              <div className="relative aspect-[21/8]">
                <Image
                  src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1600&q=80"
                  alt="ZZP lening"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 1100px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-6 sm:p-8">
                  <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Financiering die met uw onderneming meebeweegt
                  </h2>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Voor welke doelen?
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Van startkapitaal tot apparatuur of tijdelijke cashflowruimte: we bepalen eerst
                  het doel en kiezen daarna de vorm die daarbij past.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Ook combinaties komen voor: bijvoorbeeld zakelijke investering naast een private
                  verbouwing. Dan is het extra belangrijk dat uw totale maandlast als ondernemer
                  beheersbaar blijft.
                </p>
              </div>

              <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Hoe wordt beoordeeld?
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  We kijken naar omzet, winst, continuiteit en toekomstperspectief. Met goede
                  voorbereiding vergroot u de kans op passende voorwaarden.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Denk aan recente cijfers, belastingaangiften en een heldere toelichting op het
                  leendoel. Met een sterke onderbouwing kunt u vaak beter onderhandelen over
                  looptijd en voorwaarden.
                </p>
              </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Waar wij extra op letten voor ZZP&apos;ers
              </h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>Hoe stabiel zijn uw inkomsten over meerdere periodes?</li>
                <li>Past de financiering bij uw ondernemersplan en groeifase?</li>
                <li>Houdt u voldoende buffer over voor tegenvallers?</li>
                <li>Welke kredietvorm geeft de beste balans tussen flexibiliteit en kosten?</li>
              </ul>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Zo kiest u een financiering die uw ondernemerschap ondersteunt in plaats van beperkt.
              </p>
            </div>

            <div className="site-section-soft mt-8 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">ZZP-lening aanvragen?</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                We helpen u met een realistische opzet en vergelijken aanbieders op rente,
                voorwaarden en flexibiliteit voor uw bedrijfsfase.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="h-11 rounded-xl font-semibold">
                  <Link href="/contact">
                    ZZP-lening bespreken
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
