import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Home } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Overwaarde eigen huis",
  description:
    "Overwaarde van uw woning inzetten als aanvulling op uw pensioen. Krijg inzicht in mogelijkheden, gevolgen en maandlasten.",
}

export default function OverwaardeEigenHuisPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pensioen"
        title="Overwaarde eigen huis"
        description="Uw woningwaarde benutten om uw inkomen later aan te vullen."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="surface-elevated rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Home className="size-5" strokeWidth={1.75} />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Overwaarde benutten zonder direct te verhuizen
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  Overwaarde ontstaat wanneer uw woning meer waard is dan de openstaande
                  hypotheek. Dat bedrag zit vaak "vast" in de woning, maar er zijn manieren om
                  het toch in te zetten terwijl u gewoon blijft wonen.
                </p>
                <p className="leading-relaxed text-muted-foreground">
                  Of het nu gaat om extra maandelijkse ruimte, een verbouwing of aanvulling op
                  uw pensioen: de juiste route hangt af van uw inkomen, leeftijd en plannen voor
                  de komende jaren.
                </p>
              </div>
            </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <div className="relative mb-6 aspect-[21/9] overflow-hidden rounded-xl">
                <Image
                  src="/pensioen/overwaardeeigenhuis1.webp"
                  alt="Overwaarde eigen huis"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 960px, 100vw"
                />
              </div>
              <h3 className="text-xl font-semibold tracking-tight">Zo berekent u overwaarde</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Een eerste inschatting maakt u met deze som: actuele woningwaarde min
                openstaande hypotheekschuld. Voor de woningwaarde kunt u starten met de
                WOZ-waarde en deze waar nodig laten aanvullen met een recente taxatie.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Houd er rekening mee dat de WOZ-waarde niet altijd gelijkloopt met de meest
                actuele marktwaarde. In een snel stijgende of dalende markt geeft een taxatie
                vaak een realistischer beeld van uw mogelijkheden.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Waarvoor kunt u overwaarde gebruiken?
              </h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>Verbouwen of verduurzamen van uw woning.</li>
                <li>Aanvulling op inkomen rond of na pensionering.</li>
                <li>Herstructureren van bestaande leningen.</li>
                <li>Financiele ondersteuning van kinderen, binnen de geldende regels.</li>
              </ul>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Niet iedere besteding heeft dezelfde fiscale gevolgen. Als u de opname gebruikt
                voor uw eigen woning kan de behandeling anders zijn dan bij vrije besteding.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Overwaarde gebruiken voor verbouwen of verduurzamen
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Veel huiseigenaren kiezen ervoor om overwaarde opnieuw in de woning te steken.
                Denk aan een uitbouw, dakkapel, nieuwe keuken of energiebesparende maatregelen
                zoals isolatie, zonnepanelen of een warmtepomp. Dat kan extra wooncomfort
                opleveren en in sommige gevallen ook een lagere energierekening.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Daarnaast kan een investering in de woning de verkoopbaarheid en waarde op
                langere termijn verbeteren. Welke vorm verstandig is, hangt af van uw budget en
                hoe lang u nog in de woning wilt blijven.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Overwaarde als aanvulling op uw pensioen
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Rond uw pensioen kan overwaarde een oplossing zijn om maandelijks meer ruimte te
                creëren. Soms kiest iemand voor een eenmalige opname, soms voor een oplossing
                waarbij het bedrag in termijnen beschikbaar komt. Dit hangt samen met uw
                inkomensbehoefte en de gewenste zekerheid.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Belangrijk is dat de oplossing past bij de langere termijn: wat blijft er over
                aan woonlasten, hoe ontwikkelt uw inkomen en welke buffer wilt u achter de hand
                houden voor onverwachte kosten?
              </p>
              <div className="relative mt-6 aspect-[16/8] overflow-hidden rounded-xl">
                <Image
                  src="/pensioen/overwaardeeigenhuis1.webp"
                  alt="Overwaarde als pensioenaanvulling"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 960px, 100vw"
                />
              </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Wat verandert er in uw maandlasten?
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Als u overwaarde opneemt via een hogere of nieuwe lening, nemen de maandlasten
                meestal toe. De hoogte daarvan wordt bepaald door rente, looptijd, aflosvorm en
                eventuele advies- en afsluitkosten. Daarom is het verstandig om meerdere
                scenario's naast elkaar te zetten voordat u beslist.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Wij maken inzichtelijk wat een keuze betekent voor nu en later, zodat u niet
                alleen naar de maximale leenruimte kijkt, maar vooral naar wat duurzaam
                betaalbaar blijft.
              </p>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl border border-border/50 p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">Eerst rekenen, dan beslissen</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Wij zetten de opties naast elkaar en kijken naar maandlasten, looptijd,
                renterisico en uw gewenste bestedingsruimte. Zo kiest u een oplossing die nu
                werkbaar is en later ook past.
              </p>
            </div>

            <div className="site-section-soft mt-8 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">Persoonlijk advies over uw overwaarde</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                Wilt u weten welke optie het beste aansluit op uw situatie? We brengen uw
                mogelijkheden overzichtelijk in beeld en begeleiden u van eerste berekening tot
                concrete keuze.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">
                  Overwaarde bespreken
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
