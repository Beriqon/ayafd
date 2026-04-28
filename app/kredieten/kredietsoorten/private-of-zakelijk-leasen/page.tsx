import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Private of zakelijk leasen",
  description:
    "Private lease of zakelijk leasen: wanneer leasen logischer is dan lenen voor mobiliteit.",
}

export default function PrivateOfZakelijkLeasenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredietsoorten"
        title="Private lease of zakelijk leasen"
        description="Voor mobiliteit kan leasen aantrekkelijker zijn dan kopen of lenen. Welke vorm past, hangt af van gebruik, kostenstructuur en flexibiliteit."
      />
      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl border border-border/60 shadow-premium-md">
              <div className="relative aspect-[21/8]">
                <Image
                  src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80"
                  alt="Private en zakelijk leasen"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 1100px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-6 sm:p-8">
                  <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Mobiliteit met voorspelbare kosten
                  </h2>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Private lease
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Vaak kiest u voor een vast maandbedrag met meerdere kosten inbegrepen. Let op
                  kilometrage, contractduur en voorwaarden bij vroegtijdige beeindiging.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Private lease kan aantrekkelijk zijn wanneer u kosten wilt spreiden en vooraf
                  duidelijkheid wilt over veel voorkomende uitgaven. Tegelijk is het belangrijk te
                  controleren wat wel en niet in het maandbedrag zit.
                </p>
              </div>

              <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Zakelijk leasen
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Voor ondernemers kan lease helpen om liquiditeit beschikbaar te houden voor
                  andere bedrijfsdoelen. We kijken naar looptijd, inzet en totale kosten.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Vooral bij startende ondernemers kan leasen helpen om operationeel te blijven
                  zonder direct grote investeringen. Daarbij beoordelen we welke constructie past bij
                  uw omzetritme en groeiambities.
                </p>
              </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Belangrijkste vergelijkpunten
              </h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>Totale kosten over de volledige gebruiksperiode.</li>
                <li>Flexibiliteit bij contractwijziging of vervroegd stoppen.</li>
                <li>Kilometergrenzen en mogelijke nacalculaties.</li>
                <li>Invloed op financieringsruimte voor andere plannen.</li>
              </ul>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Door deze punten vooraf scherp te zetten voorkomt u verrassingen achteraf.
              </p>
            </div>

            <div className="site-section-soft mt-8 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">Lease of financieren?</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                We vergelijken beide routes op maandlast, flexibiliteit en totale kosten, zodat u
                niet alleen op gevoel maar op cijfers beslist.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="h-11 rounded-xl font-semibold">
                  <Link href="/contact">
                    Leaseopties bespreken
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
