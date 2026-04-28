import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ChevronRight, FileText, Shield } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PhotoPlaceholder } from "@/components/insurance/photo-placeholder"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { insuranceCategories } from "@/lib/insurance-catalog"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Verzekeringen",
  description:
    "Verzekeringsadvies in Apeldoorn voor particulieren en ondernemers. Verzekeringen die passen bij uw persoonlijke situatie.",
}

export default function VerzekeringenPage() {
  const riskCard = siteConfig.comparisonCards.risk

  return (
    <>
      <PageHeader
        eyebrow="Verzekeringen"
        title="Verzekeringen met duidelijk en persoonlijk advies"
        description="Risico&apos;s horen bij het leven, maar onduidelijkheid over uw dekking hoeft niet. Wij helpen u met heldere keuzes voor wonen, mobiliteit en gezin, afgestemd op uw persoonlijke situatie."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-14">
            {insuranceCategories.map((category, categoryIndex) => (
              <FadeIn key={category.title} delay={categoryIndex * 0.05}>
                <section className="rounded-2xl border border-border/50 bg-card/30 p-5 shadow-sm sm:p-6 md:p-8">
                  <div className="border-l-4 border-primary pl-4">
                    <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                      {category.title}
                    </h2>
                    <p className="mt-2 max-w-3xl text-muted-foreground leading-relaxed">
                      {category.intro}
                    </p>
                  </div>

                  <div
                    className={`mt-6 grid gap-x-6 gap-y-0 sm:grid-cols-2 ${
                      category.items.length === 5 || category.items.length === 8
                        ? "xl:grid-cols-6"
                        : "xl:grid-cols-3"
                    }`}
                  >
                    {category.items.map((item, itemIndex) => (
                      <article
                        key={item.slug}
                        className={`group rounded-xl border-b border-transparent py-4 transition-colors hover:border-border/60 hover:bg-primary/[0.03] sm:px-2 ${
                          category.items.length === 5
                            ? itemIndex < 3
                              ? "xl:col-span-2"
                              : "xl:col-span-3"
                            : category.items.length === 8
                              ? itemIndex < 6
                                ? "xl:col-span-2"
                                : "xl:col-span-3"
                            : "xl:col-span-1"
                        }`}
                      >
                        <PhotoPlaceholder
                          title={item.title}
                          imageSrc={item.imageSrc}
                          imageFit={item.imageFit}
                          minimal
                          className="min-h-40"
                        />
                        <h3 className="mt-3 text-base font-semibold text-foreground">{item.title}</h3>
                        <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                          {item.summary}
                        </p>
                        <Link
                          href={`/verzekeringen/${item.slug}`}
                          className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                        >
                          {item.cta}
                          <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </article>
                    ))}
                  </div>
                </section>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section-soft relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="surface-elevated rounded-2xl p-6 shadow-premium-md sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex gap-4">
                  <FileText className="mt-0.5 size-9 shrink-0 text-primary" strokeWidth={1.5} />
                  <div>
                    <h2 className="text-lg font-semibold sm:text-xl">
                      Vergelijk onze dienstverlening (risico / verzekeringen)
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      De vergelijkingskaart risico geeft inzicht in onze dienstverlening op het
                      gebied van verzekeringen en vergelijkbare producten, inclusief vergoedingen
                      en belangen. Zo kunt u ons naast andere adviseurs zetten.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 lg:shrink-0">
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <Button asChild className="h-11 rounded-xl font-semibold">
                      <a href={riskCard.href} download>
                        Download vergelijkingskaart
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                      <a href={riskCard.href} target="_blank" rel="noopener noreferrer">
                        Open PDF
                      </a>
                    </Button>
                  </div>
                  <Link
                    href="/dienstverleningsdocumenten"
                    className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    Bekijk alle dienstverleningsdocumenten
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="site-section-cool relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage: `radial-gradient(circle at 18% 25%, color-mix(in srgb, var(--brand-navy) 12%, transparent), transparent 52%),
              radial-gradient(circle at 88% 78%, color-mix(in srgb, white 35%, transparent), transparent 48%)`,
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn delay={0.12}>
            <div className="rounded-3xl border border-border/55 bg-gradient-to-br from-card via-card to-primary/[0.05] p-8 shadow-premium-lg ring-1 ring-primary/[0.07] backdrop-blur-sm sm:p-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                <Shield className="size-10 shrink-0 text-primary" strokeWidth={1.5} />
                <div>
                  <h2 className="text-xl font-semibold sm:text-2xl">
                    Periodiek herzien — omdat uw situatie verandert
                  </h2>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    Verhuizing, verbouwing, nieuwe auto of ander werk: uw risico&apos;s
                    veranderen mee. We kijken graag jaarlijks met u mee of uw pakket nog
                    klopt, zodat u niet onder- of oververzekerd bent.
                  </p>
                  <Button asChild className="mt-6 h-11 rounded-xl font-semibold">
                    <Link href="/contact">
                      Vraag advies aan
                      <ArrowRight className="ml-1 size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
