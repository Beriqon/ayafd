import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Lening oversluiten",
  description:
    "Lening oversluiten: wanneer is het interessant en waar moet u op letten bij rente, looptijd en totale kosten.",
}

export default function LeningOversluitenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredieten"
        title="Lening oversluiten"
        description="Twijfelt u of u te veel betaalt? We bekijken snel of oversluiten u echt lagere kosten en meer rust geeft."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-8 overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
              <Image
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1500&q=80"
                alt="Rekenmachine en documenten voor lening oversluiten"
                width={1500}
                height={900}
                className="h-56 w-full object-cover sm:h-72"
              />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Betaalt u nu te veel?</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Dat komt vaker voor dan u denkt. De rente verandert, uw situatie verandert en dan kan
              een oude lening ineens niet meer logisch zijn. Oversluiten kan dan een simpele manier
              zijn om weer grip te krijgen.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              U vervangt uw huidige lening door een nieuwe met betere voorwaarden. Bijvoorbeeld een
              lagere rente of een looptijd die beter bij uw budget past.
            </p>

            <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
              Wanneer is oversluiten interessant?
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Oversluiten is vaak het overwegen waard wanneer u een persoonlijke lening of
              doorlopend krediet heeft met een relatief hoog tarief, wanneer u meerdere lopende
              leningen heeft, of wanneer de maandlast niet meer goed past bij uw budget van nu.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Het doel is niet alleen een lagere termijn op korte termijn. Het gaat vooral om het
              totaalplaatje: hoeveel betaalt u uiteindelijk, welke flexibiliteit houdt u over, en
              hoe stabiel is de gekozen oplossing richting de komende jaren.
            </p>

            <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
              Bestaande leningen samenvoegen
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Heeft u meerdere leningen naast elkaar? Dan kan bundelen zorgen voor rust en
              duidelijkheid. In plaats van meerdere incassomomenten en verschillende voorwaarden,
              krijgt u vaak een overzichtelijkere structuur met een heldere maandlast.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We rekenen vooraf uit wat bundelen in uw situatie betekent. Soms levert het direct
              voordeel op, soms niet. Daarom adviseren we pas na een objectieve vergelijking van de
              totale kosten, niet op basis van alleen een eerste maandbedrag.
            </p>

            <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
              Besparen, wijzigen of sneller aflossen
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Oversluiten kan verschillende doelen hebben: lagere rente, meer overzicht, aangepaste
              looptijd of juist sneller aflossen. Welke route verstandig is, hangt af van uw
              inkomensruimte, vaste lasten en plannen op middellange termijn.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Daarom kijken we altijd naar de vraag: draagt deze wijziging echt bij aan financiële
              rust? Als het antwoord ja is, maken we de vervolgstappen concreet en praktisch.
            </p>

            <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
              Verantwoord lenen blijft het uitgangspunt
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We kijken niet alleen naar wat maximaal kan, maar vooral naar wat bij u past. Daarbij
              nemen we inkomen, vaste uitgaven, bestaande verplichtingen en uw toekomstige plannen
              mee in de beoordeling. Zo voorkomt u dat een oplossing vandaag prettig voelt, maar
              later te zwaar blijkt.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Met een goede berekening vooraf weet u precies waar u aan toe bent, nu en op langere
              termijn.
            </p>

            <div className="mt-10 overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
              <Image
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1500&q=80"
                alt="Overzicht van contracten en financiële planning"
                width={1500}
                height={900}
                className="h-52 w-full object-cover sm:h-64"
              />
            </div>

            <div className="site-section-soft mt-10 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">
                Wilt u weten of oversluiten voor u voordeel oplevert?
              </h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                We vergelijken uw huidige lening met actuele mogelijkheden en laten duidelijk zien
                wat het effect is op rente, maandlast en totale kosten.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">
                  Laat oversluiten berekenen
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
