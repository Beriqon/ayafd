import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Handshake } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Kredietpartners",
  description:
    "Kredietpartners en vergelijking: hoe wij aanbieders beoordelen op rente, voorwaarden en flexibiliteit.",
}

type PartnerLogo = {
  name: string
  src: string
  imageClassName?: string
}

const partnerLogos: readonly PartnerLogo[] = [
  { name: "Nationale Nederlanden", src: "/partners/nationalenederlandenlogo-removebg-preview.png" },
  { name: "Centraal Beheer", src: "/partners/centraalbeheerlogo.png" },
  { name: "ABN AMRO", src: "/partners/abnlogo-removebg-preview.png" },
  { name: "ING", src: "/partners/inglogo-removebg-preview.png", imageClassName: "h-14" },
  { name: "Rabobank", src: "/partners/rabologo-removebg-preview.png", imageClassName: "h-14" },
  { name: "Syntrus Hypotheken", src: "/partners/syntrus-removebg-preview.png" },
  { name: "Attens Hypotheken", src: "/partners/attens-removebg-preview.png" },
  { name: "a.s.r.", src: "/partners/asrverzekering-removebg-preview.png" },
]

export default function KredietpartnersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredieten"
        title="Kredietpartners"
        description="Wij vergelijken kredietaanbieders op meer dan alleen rente. Zo krijgt u een voorstel dat ook op langere termijn past."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-8 overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
              <Image
                src="https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1500&q=80"
                alt="Teamoverleg over kredietpartners en voorwaarden"
                width={1500}
                height={900}
                className="h-56 w-full object-cover sm:h-72"
              />
            </div>
            <div className="surface-elevated rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Handshake className="size-5" strokeWidth={1.75} />
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Hoe wij kredietpartners beoordelen
                  </h2>
                  <p className="leading-relaxed text-muted-foreground">
                    We kijken breder dan alleen de laagste rente. Voor goed kredietadvies tellen
                    ook de voorwaarden, flexibiliteit en totale kosten over de volledige looptijd.
                  </p>
                  <p className="leading-relaxed text-muted-foreground">
                    Daarom vergelijken we niet op een enkel maandbedrag. We beoordelen juist het
                    hele plaatje: wat betaalt u nu, wat betaalt u later en welke ruimte houdt u
                    over als uw situatie verandert.
                  </p>
                  <p className="leading-relaxed text-muted-foreground">
                    Op basis daarvan ontvangt u een voorstel dat past bij uw doel, draagkracht en
                    gewenste zekerheid.
                  </p>
                </div>
              </div>
            </div>

            <div className="surface-elevated mt-8 rounded-2xl p-6 shadow-premium-sm sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Samenwerking met krediet- en financiële partners
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Hieronder ziet u een selectie van partijen waarmee wij samenwerken of die onderdeel
                zijn van ons bredere vergelijkingsnetwerk op het gebied van financiering en
                financiële dienstverlening.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {partnerLogos.map((partner) => (
                  <div
                    key={partner.name}
                    className="flex h-16 items-center justify-center rounded-xl border border-border/70 bg-background/70 px-4"
                  >
                    <Image
                      src={partner.src}
                      alt={partner.name}
                      width={130}
                      height={42}
                      className={`w-auto object-contain ${partner.imageClassName ?? "h-10"}`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="site-section-soft mt-8 rounded-2xl border border-border/55 p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">Wilt u een partnervergelijking op maat?</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                We zetten opties voor u naast elkaar op rente, voorwaarden, maandlast en
                flexibiliteit, zodat u met vertrouwen kunt kiezen.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">
                  Vergelijking aanvragen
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
