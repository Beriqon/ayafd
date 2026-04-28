import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  BriefcaseBusiness,
  CreditCard,
  FileCheck2,
  Gauge,
  HelpCircle,
  RefreshCcw,
} from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Kredieten",
  description:
    "Kredietadvies in Apeldoorn: verantwoord lenen voor verbouwen, verduurzamen, auto of oversluiten. Heldere maandlasten en persoonlijk advies.",
}

const advantages = [
  {
    icon: FileCheck2,
    title: "Persoonlijk en helder advies",
    text: "We rekenen door wat in uw situatie verantwoord is, met duidelijke uitleg zonder moeilijke voorwaarden.",
  },
  {
    icon: Gauge,
    title: "Geen verrassingen in maandlasten",
    text: "U ziet vooraf wat u per maand betaalt en hoe looptijd en rente uw totale kosten beinvloeden.",
  },
  {
    icon: CreditCard,
    title: "Snel en praktisch geregeld",
    text: "In veel gevallen is geen taxatie of notaris nodig en kan de aanvraag binnen enkele dagen rond zijn.",
  },
  {
    icon: RefreshCcw,
    title: "Flexibel aflossen waar mogelijk",
    text: "Bij veel kredietvormen kunt u extra aflossen zonder boete. Dat geeft ruimte als uw situatie verandert.",
  },
] as const

const processSteps = [
  {
    step: "1",
    title: "Aanvraag en inventarisatie",
    text: "U geeft aan wat u wilt financieren en we verzamelen de benodigde gegevens voor een eerste beoordeling.",
  },
  {
    step: "2",
    title: "Vrijblijvend voorstel",
    text: "U ontvangt een helder voorstel met leenbedrag, rente, looptijd en maandlasten zodat u rustig kunt vergelijken.",
  },
  {
    step: "3",
    title: "Digitaal afronden",
    text: "Na akkoord levert u documenten digitaal aan. Daarna wordt de aanvraag verwerkt en kan uitbetaling volgen.",
  },
] as const

const guidance = [
  "Inkomen en vaste lasten",
  "Bestaande kredieten en BKR-registraties",
  "Doel van de lening en gewenste looptijd",
  "Ruimte voor onvoorziene uitgaven naast uw maandlast",
] as const

const fitPlanPoints = [
  "Een vaste adviseur die uw dossier kent",
  "Periodieke check of uw krediet nog bij u past",
  "Inzicht in mogelijke bijsturing bij veranderende situatie",
  "Digitale ondersteuning voor documenten en overzicht",
] as const

const subpages = [
  {
    href: "/kredieten/kredietsoorten",
    title: "Kredietsoorten",
    text: "Overzicht van veelgekozen leenopties en wanneer welke vorm past.",
  },
  {
    href: "/kredieten/lening-oversluiten",
    title: "Lening oversluiten",
    text: "Wanneer oversluiten slim kan zijn en hoe u kosten kunt verlagen.",
  },
  {
    href: "/kredieten/lening-berekenen",
    title: "Lening berekenen",
    text: "Inzicht in maandlast, looptijd en totale kosten voordat u beslist.",
  },
  {
    href: "/kredieten/lening-verhogen",
    title: "Lening verhogen",
    text: "Wat er mogelijk is als u extra financieringsruimte nodig heeft.",
  },
  {
    href: "/kredieten/leendoelen",
    title: "Leendoelen",
    text: "Veelvoorkomende doelen zoals verbouwen, auto, verduurzamen of samenvoegen.",
  },
  {
    href: "/kredieten/kredietpartners",
    title: "Kredietpartners",
    text: "Hoe wij aanbieders vergelijken op voorwaarden, rente en flexibiliteit.",
  },
] as const

const faqs = [
  {
    q: "Hoe werkt een lening aanvragen?",
    a: "Na uw aanvraag ontvangt u een voorstel op basis van uw gegevens. Gaat u akkoord, dan levert u documenten aan en wordt de aanvraag afgerond.",
  },
  {
    q: "Wat kost een lening?",
    a: "Dat hangt af van leenbedrag, rente en looptijd. U krijgt vooraf een duidelijke berekening van maandlast en totale kosten.",
  },
  {
    q: "Hoe snel staat het geld op mijn rekening?",
    a: "Dat verschilt per aanvraag en aanbieder. Als documenten compleet zijn, kan uitbetaling in veel situaties binnen enkele werkdagen plaatsvinden.",
  },
] as const

export default function KredietenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kredieten"
        title="Kredietadvies: lenen zonder onnodig gedoe"
        description="Wilt u verbouwen, verduurzamen, een auto financieren of leningen samenvoegen? Wij helpen u verantwoord lenen met heldere maandlasten die ook later betaalbaar blijven."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <FadeIn>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Verstandig lenen begint met goed inzicht
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Geld lenen doet u niet iedere maand. Daarom is het belangrijk dat een lening past
                bij uw huidige budget en bij uw plannen voor de komende jaren. {siteConfig.name}
                helpt u met onafhankelijk advies, duidelijke vergelijkingen en realistische
                maandlasten.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                U krijgt helder wat verantwoord is, welke kredietvorm logisch is voor uw doel en
                waar verschillen zitten in rente, looptijd en flexibiliteit.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="h-11 rounded-xl font-semibold">
                  <Link href="/contact">
                    Vraag vrijblijvend een lening aan
                    <ArrowRight className="ml-1 size-4" />
                  </Link>
                </Button>
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <div className="space-y-5">
                <div className="overflow-hidden rounded-2xl border border-border/70 shadow-premium-md">
                  <Image
                    src="https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1400&q=80"
                    alt="Adviseur bespreekt kredietopties met klant"
                    width={1400}
                    height={900}
                    className="h-56 w-full object-cover sm:h-64"
                  />
                </div>
                <Card className="rounded-2xl border-border/80 shadow-md">
                  <CardHeader>
                    <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Banknote className="size-6" strokeWidth={1.75} />
                    </div>
                    <CardTitle className="text-xl">Waarom kredietadvies via AYA?</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      U wilt zekerheid vooraf, geen onverwachte kosten achteraf. Daarom begeleiden
                      we u van eerste vraag tot afronding met een advies dat praktisch uitvoerbaar
                      blijft.
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </FadeIn>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {advantages.map((h, i) => (
              <FadeIn key={h.title} delay={i * 0.05}>
                <Card className="h-full rounded-2xl border-border/80 shadow-sm transition-shadow hover:shadow-md">
                  <CardHeader className="gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <h.icon className="size-5" strokeWidth={1.75} />
                    </div>
                    <CardTitle className="text-base">{h.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {h.text}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section-soft relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Hoe werkt een lening afsluiten?
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
              In drie duidelijke stappen weet u precies waar u staat.
            </p>
          </FadeIn>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {processSteps.map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.06}>
                <Card className="h-full rounded-2xl border-border/80 shadow-sm">
                  <CardHeader>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                      Stap {step.step}
                    </p>
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <FadeIn>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Hoeveel kunt u verantwoord lenen?
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Het maximale leenbedrag is niet altijd het slimste leenbedrag. Wij kijken naar
                wat in uw situatie verantwoord is op basis van inkomen, vaste lasten en bestaande
                verplichtingen.
              </p>
              <ul className="mt-5 space-y-2 text-muted-foreground">
                {guidance.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <BadgeCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="h-11 rounded-xl font-semibold">
                  <Link href="/contact">Ontdek hoeveel u kunt lenen</Link>
                </Button>
                <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                  <Link href="/contact">Vraag vrijblijvend een aanvraag aan</Link>
                </Button>
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <Card className="rounded-2xl border-border/80 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl">Onze zekerheden in begeleiding</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Niet alleen een lening regelen, maar ook zorgen dat die bij uw situatie blijft
                    passen als er iets verandert.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                    {fitPlanPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <BadgeCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="site-section-soft relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Waar kunnen we u mee helpen?
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
              Klik door naar de onderwerpen hieronder voor extra uitleg en praktische
              aandachtspunten.
            </p>
          </FadeIn>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {subpages.map((item, i) => (
              <FadeIn key={item.href} delay={i * 0.04}>
                <Card className="h-full rounded-2xl border-border/80 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                    <Link
                      href={item.href}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                    >
                      Lees meer
                      <ArrowRight className="size-4" />
                    </Link>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-8 overflow-hidden rounded-2xl border border-border/70 shadow-premium-sm">
              <Image
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80"
                alt="Persoon bekijkt financiële planning op laptop"
                width={1600}
                height={900}
                className="h-52 w-full object-cover sm:h-64"
              />
            </div>
            <div className="flex items-center gap-3">
              <HelpCircle className="size-6 text-primary" />
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Veelgestelde vragen over geld lenen
              </h2>
            </div>
          </FadeIn>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {faqs.map((item, i) => (
              <FadeIn key={item.q} delay={i * 0.05}>
                <Card className="h-full rounded-2xl border-border/80 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">{item.q}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section-cool relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col items-start gap-6 rounded-3xl border border-border bg-card p-8 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div className="flex gap-4">
                <BriefcaseBusiness className="size-10 shrink-0 text-primary" strokeWidth={1.5} />
                <div>
                  <h2 className="text-xl font-semibold sm:text-2xl">
                    Krediet rustig doornemen?
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Plan een vrijblijvend gesprek in Apeldoorn of online. Dan bespreken we uw
                    plannen, maandlasten en de meest passende kredietvorm.
                  </p>
                </div>
              </div>
              <Button
                asChild
                size="lg"
                className="h-12 w-full rounded-xl font-semibold sm:w-auto sm:px-8"
              >
                <Link href="/contact">Gratis adviesgesprek</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
