import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Lening berekenen",
  description:
    "Lening berekenen met inzicht in maandlast, rente en totale kosten. Ontdek wat verantwoord is in uw situatie.",
}

export default function LeningBerekenenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredieten"
        title="Lening berekenen"
        description="Eerst rekenen, dan beslissen. Zo weet u precies wat u per maand betaalt en wat de lening u totaal kost."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-8 overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
              <Image
                src="https://images.unsplash.com/photo-1633158829875-e5316a358c6f?auto=format&fit=crop&w=1500&q=80"
                alt="Laptop met financiële grafieken voor lening berekenen"
                width={1500}
                height={900}
                className="h-56 w-full object-cover sm:h-72"
              />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Wat kost het echt per maand?</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Het bedrag lenen is meestal niet het lastigste. De vraag is: past de maandlast straks
              nog steeds? Ook als er iets verandert in inkomen of vaste kosten.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Daarom kijken we niet alleen naar het leenbedrag. We nemen ook rente, looptijd en
              aflossingsvorm mee. Zo ziet u direct wat de maandtermijn wordt en wat de totale kosten
              over de hele looptijd zijn.
            </p>

            <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
              Welke factoren bepalen uw maandlast?
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              De hoogte van de maandlast hangt vooral af van drie onderdelen: het bedrag dat u
              leent, de rente en de looptijd. Een langere looptijd kan de maandlast verlagen, maar
              zorgt vaak voor hogere totale kosten. Een kortere looptijd doet meestal het omgekeerde.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Daarom zetten we meerdere scenario&apos;s naast elkaar. U ziet dan niet alleen wat
              technisch mogelijk is, maar vooral wat financieel verstandig voelt in uw situatie.
            </p>

            <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
              Verantwoord lenen staat voorop
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Bij de berekening houden we rekening met inkomen, vaste lasten en lopende
              verplichtingen. Daarmee krijgt u een realistischer beeld van uw leenruimte dan met
              een standaard rekentool die alleen op globale aannames werkt.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Ons uitgangspunt is simpel: lenen moet bijdragen aan uw plan, niet aan extra stress.
              Daarom geven we pas advies als de maandlast ook op langere termijn haalbaar blijft.
            </p>

            <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
              Wat levert een goede berekening u op?
            </h3>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>Inzicht in een maandlast die past bij uw budget.</li>
              <li>Duidelijkheid over totale kosten gedurende de looptijd.</li>
              <li>Vergelijking van meerdere looptijden en kredietvormen.</li>
              <li>Meer zekerheid voordat u een aanvraag start.</li>
            </ul>

            <div className="mt-10 overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
              <Image
                src="https://images.unsplash.com/photo-1551281044-8b8d7e4f7f3d?auto=format&fit=crop&w=1500&q=80"
                alt="Financieel dashboard met grafieken en berekeningen"
                width={1500}
                height={900}
                className="h-52 w-full object-cover sm:h-64"
              />
            </div>

            <div className="site-section-soft mt-10 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Wilt u een persoonlijke berekening laten maken?
              </h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                We brengen uw situatie in kaart en laten in een helder overzicht zien welke
                financiering bij uw plannen past en welke maandlast daarbij hoort.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">
                  Berekening aanvragen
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
