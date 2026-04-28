import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Lijfrenteverzekering",
  description:
    "Lijfrenteverzekering als aanvulling op uw pensioen: bouw nu op en laat later periodiek uitkeren op een moment dat u kiest.",
}

export default function LijfrenteverzekeringPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pensioen"
        title="Lijfrenteverzekering"
        description="Een gerichte manier om inkomen voor later aan te vullen."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="surface-elevated rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="size-5" strokeWidth={1.75} />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Uw lijfrente komt vrij, wat nu?
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  Als een lijfrente afloopt, moet u een keuze maken. Dat is een belangrijk
                  moment: de beslissing die u nu neemt, heeft direct invloed op uw inkomen van
                  straks en op de belasting die u betaalt.
                </p>
                <p className="leading-relaxed text-muted-foreground">
                  In de praktijk kiest u meestal tussen uitkeren, doorstorten of tijdelijk
                  uitstellen. Welke optie past, hangt af van uw leeftijd, overige inkomsten en
                  de periode waarin u extra inkomen nodig heeft.
                </p>
              </div>
            </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <div className="relative mb-6 aspect-[21/9] overflow-hidden rounded-xl">
                <Image
                  src="/pensioen/lijfrenteverzekering.jpg"
                  alt="Lijfrenteverzekering"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 960px, 100vw"
                />
              </div>
              <h3 className="text-xl font-semibold tracking-tight">Drie routes bij vrijkomende lijfrente</h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>Omzetten naar periodieke uitkeringen (tijdelijk of levenslang).</li>
                <li>Uitstellen binnen de geldende termijnen.</li>
                <li>Afkopen in een keer (vaak fiscaal ongunstig).</li>
              </ul>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Welke route aantrekkelijk is, verschilt sterk per situatie. Iemand met voldoende
                inkomen uit andere bronnen maakt vaak een andere keuze dan iemand die direct
                extra maandinkomen nodig heeft.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Wanneer is periodiek uitkeren logisch?
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Wilt u stabiele aanvulling op uw maandinkomen, dan is periodieke uitkering vaak
                de meest voorspelbare optie. Daarbij gelden wel regels voor startmoment,
                minimale looptijd en maximale jaarbedragen.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Een kortere uitkeringsduur geeft meestal hogere maandelijkse bedragen, maar
                betekent ook dat de uitkering eerder stopt. Bij een langere looptijd ontvangt u
                vaak per maand minder, met meer spreiding over de tijd.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Lijfrente uitstellen: wanneer interessant?
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Uitstellen kan verstandig zijn wanneer u nog doorwerkt, binnenkort andere
                inkomsten verwacht of pas later extra uitkering nodig heeft. Zo houdt u het
                kapitaal langer beschikbaar voor een later moment.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Wel is het belangrijk om op tijd te controleren welke einddata en fiscale
                voorwaarden voor uw product gelden, zodat u geen mogelijkheden mist.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Waarom afkopen vaak niet de beste optie is
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Een directe uitbetaling lijkt simpel, maar kan fiscaal zwaar uitpakken. In veel
                gevallen wordt de uitkering dan belast in box 1 en valt u mogelijk in een hoger
                tarief. Daardoor blijft netto vaak minder over dan verwacht.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Daarom loont het om eerst te berekenen wat het verschil is tussen afkopen,
                periodiek uitkeren en uitstellen.
              </p>
              <div className="relative mt-6 aspect-[16/8] overflow-hidden rounded-xl">
                <Image
                  src="/pensioen/lijfrenteverzekering.jpg"
                  alt="Vergelijking lijfrente uitkeren of uitstellen"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 960px, 100vw"
                />
              </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Maak de keuze op basis van uw totaalplaatje
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Wij brengen uw inkomsten nu en later in beeld en rekenen meerdere scenario's
                door. Zo ziet u vooraf het effect op netto besteedbaar inkomen, zodat u met
                vertrouwen kunt kiezen.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Daarbij kijken we ook naar uw andere pensioenpotten, eventuele hypotheeklasten
                en persoonlijke plannen. Zo ontstaat een keuze die niet alleen fiscaal klopt,
                maar ook past bij hoe u wilt leven.
              </p>
            </div>

            <div className="site-section-soft mt-8 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">Beslissen met een helder plan</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                Twijfelt u tussen uitkeren, uitstellen of doorstorten? Wij maken de verschillen
                inzichtelijk op basis van uw situatie, zodat u een keuze maakt die financieel en
                fiscaal goed uitpakt.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">
                  Lijfrente laten berekenen
                  <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                <Link href="/pensioen">
                  <ArrowLeft className="mr-1 size-4" />
                  Terug naar pensioen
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
