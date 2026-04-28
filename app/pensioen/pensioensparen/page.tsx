import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, PiggyBank } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Pensioensparen",
  description:
    "Pensioensparen voor extra inkomen later. Bouw periodiek of eenmalig vermogen op met aandacht voor fiscale voordelen.",
}

export default function PensioensparenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pensioen"
        title="Pensioensparen"
        description="Stapsgewijs vermogen opbouwen als aanvulling op uw pensioen."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="surface-elevated rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <PiggyBank className="size-5" strokeWidth={1.75} />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Niet iedereen bouwt automatisch pensioen op
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  Voor veel mensen is AOW later niet genoeg om dezelfde levensstijl vast te
                  houden. Dat geldt extra vaak bij zelfstandigen en werknemers zonder
                  pensioenregeling via de werkgever.
                </p>
                <p className="leading-relaxed text-muted-foreground">
                  Met pensioensparen bouwt u stap voor stap extra vermogen op. U kiest zelf of
                  u periodiek inlegt of op specifieke momenten een extra storting doet.
                </p>
              </div>
            </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <div className="relative mb-6 aspect-[21/9] overflow-hidden rounded-xl">
                <Image
                  src="/pensioen/pensioensparen.jpg"
                  alt="Pensioensparen"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 960px, 100vw"
                />
              </div>
              <h3 className="text-xl font-semibold tracking-tight">Waarom op tijd starten helpt</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Hoe eerder u begint, hoe meer ruimte u heeft om rustig op te bouwen. Ook met
                kleinere bedragen kunt u in de loop der jaren een betekenisvolle aanvulling
                creëren voor later.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Wie later start, moet vaak hogere maandbedragen inleggen om hetzelfde doel te
                halen. Op tijd beginnen geeft meer flexibiliteit en voorkomt dat pensioenopbouw
                pas laat prioriteit krijgt.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">Waar kijken we samen naar?</h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>Uw huidige pensioenopbouw en verwachte terugval in inkomen.</li>
                <li>Uw jaarruimte en eventuele reserveringsruimte.</li>
                <li>Het tempo van inleggen dat past bij uw maandbudget.</li>
                <li>De rol van pensioensparen binnen uw totale toekomstplan.</li>
              </ul>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Voor wie is pensioensparen extra belangrijk?
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Pensioensparen is vaak extra relevant voor zelfstandigen, mensen met wisselende
                inkomsten en werknemers zonder volwaardige pensioenregeling via de werkgever.
                Juist in die situaties voorkomt een eigen opbouw dat u later te afhankelijk
                wordt van alleen AOW.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Ook als u al pensioen opbouwt, kan extra sparen zinvol zijn wanneer u eerder wilt
                stoppen met werken of een hogere bestedingsruimte na pensionering wilt
                behouden.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Hoeveel moet u opbouwen?
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Dat hangt af van uw gewenste netto inkomen later, het aantal jaren tot pensioen
                en de opbouw die u al heeft. Daarom starten we met een pensioenscan: wat komt er
                vermoedelijk binnen en welk bedrag wilt u aanvullen?
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Op basis daarvan maken we een concreet voorstel met maandelijkse of periodieke
                inleg die past bij uw budget, zodat het plan haalbaar en vol te houden blijft.
              </p>
              <div className="relative mt-6 aspect-[16/8] overflow-hidden rounded-xl">
                <Image
                  src="/pensioen/pensioensparen.jpg"
                  alt="Voorbeeld pensioenopbouw"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 960px, 100vw"
                />
              </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Fiscale ruimte slim benutten
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                In veel gevallen kunt u gebruikmaken van jaarruimte of reserveringsruimte. Dat
                kan belastingvoordeel opleveren, mits de inleg en productkeuze aansluiten op de
                regels. Goede afstemming voorkomt verrassingen achteraf.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">Van inzicht naar actie</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                U krijgt een helder voorstel met concrete bedragen en vervolgstappen. Zo wordt
                pensioensparen geen vaag voornemen, maar een plan dat u echt kunt volhouden.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                We evalueren periodiek of uw planning nog klopt met uw situatie. Veranderen uw
                inkomsten of doelen, dan sturen we op tijd bij.
              </p>
            </div>

            <div className="site-section-soft mt-8 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">Start met een pensioenscan</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                Met een heldere startanalyse ziet u direct waar u staat en welke opbouw bij uw
                doelen past. Zo maakt u keuzes die nu haalbaar zijn en later het verschil maken.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">
                  Bespreek pensioensparen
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
