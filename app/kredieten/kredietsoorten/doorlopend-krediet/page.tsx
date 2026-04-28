import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Doorlopend krediet",
  description:
    "Doorlopend krediet biedt flexibiliteit wanneer u financieringsruimte wilt die u niet in een keer gebruikt.",
}

export default function DoorlopendKredietPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredietsoorten"
        title="Doorlopend krediet"
        description="Zoekt u ruimte en flexibiliteit tegelijk? Met doorlopend krediet bepaalt u binnen een kredietlimiet zelf wanneer u opneemt en aflost."
      />
      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl border border-border/60 shadow-premium-md">
              <div className="relative aspect-[21/8]">
                <Image
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80"
                  alt="Doorlopend krediet"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 1100px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-6 sm:p-8">
                  <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Financiele ruimte wanneer u die nodig heeft
                  </h2>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Waarom deze vorm?
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  U spreekt een kredietlimiet af en neemt op wat op dat moment nodig is. Dat past
                  bij uitgaven die niet in een keer komen.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  U houdt meer flexibiliteit dan bij een volledig vastgestelde lening, zolang u
                  binnen de afgesproken grenzen blijft.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Denk bijvoorbeeld aan een gezin dat de verbouwing in fases uitvoert: eerst de
                  badkamer, later de keuken. U hoeft dan niet direct het hele bedrag op te nemen,
                  maar kunt in stappen werken binnen de afgesproken limiet.
                </p>
              </div>

              <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Kosten en aandachtspunten
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  U betaalt rente over het opgenomen bedrag. Bij variabele rente kunnen lasten in
                  de tijd bewegen, daarom rekenen we altijd meerdere scenario&apos;s door.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Extra aflossen kan vaak boetevrij; opnieuw opnemen kan de looptijd verlengen.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Bij stijgende rente kan het voordeel van flexibiliteit kleiner worden. Daarom is
                  het verstandig om vooraf te bepalen hoeveel ruimte u wilt en hoe snel u weer wilt
                  terugbrengen naar een lagere schuldpositie.
                </p>
              </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Wanneer is doorlopend krediet vaak passend?
              </h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>Wanneer uitgaven in meerdere fases plaatsvinden.</li>
                <li>Als u een flexibele buffer wilt voor tijdelijke pieken.</li>
                <li>Wanneer u verwacht tussentijds af te lossen en mogelijk later opnieuw op te nemen.</li>
                <li>Als u bewust kunt omgaan met variabele rente en langere looptijdrisico&apos;s.</li>
              </ul>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Past dit niet bij uw profiel? Dan bekijken we alternatieven met meer
                voorspelbaarheid, zoals een persoonlijke lening met vaste einddatum.
              </p>
            </div>

            <div className="site-section-soft mt-8 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">Past doorlopend krediet bij u?</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                In een gesprek kijken we naar kredietlimiet, maandlast en flexibiliteit. Zo krijgt
                u een oplossing die financieel werkbaar blijft.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="h-11 rounded-xl font-semibold">
                  <Link href="/contact">
                    Doorlopend krediet bespreken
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
