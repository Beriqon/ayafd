import type { Metadata } from "next"
import Link from "next/link"

import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Dienstverleningsdocumenten",
  description:
    "Vergelijkingskaarten hypotheken en risico (verzekeringen) van AYA Financiële Diensten B.V. — standaard AFM-model ter vergelijking van onze dienstverlening.",
}

export default function DienstverleningsdocumentenPage() {
  const { mortgage, risk } = siteConfig.comparisonCards

  return (
    <>
      <PageHeader
        eyebrow="Juridisch"
        title="Dienstverleningsdocumenten"
        description="Hier vindt u de vergelijkingskaarten volgens het standaardmodel van de Autoriteit Financiële Markten (AFM). Zo kunt u onze dienstverlening vergelijken met die van andere adviseurs."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-md">
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Voor hypotheekadvies en voor risicodienstverlening (onder meer verzekeringen) gelden
              afzonderlijke vergelijkingskaarten. U kunt elk document eerst openen en desgewenst
              downloaden.
            </p>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <div className="rounded-2xl border border-border/80 bg-muted/20 p-6">
                <h2 className="text-lg font-semibold text-foreground">{mortgage.label}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Informatie over hoe wij hypotheekdienstverlening uitvoeren, welke vergoedingen
                  daarbij kunnen horen en hoe u ons kunt vergelijken met andere aanbieders.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild className="h-11 rounded-xl font-semibold">
                    <a href={mortgage.href} target="_blank" rel="noopener noreferrer">
                      Open PDF
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                    <a href={mortgage.href} download>
                      Download PDF
                    </a>
                  </Button>
                </div>
              </div>

              <div className="rounded-2xl border border-border/80 bg-muted/20 p-6">
                <h2 className="text-lg font-semibold text-foreground">{risk.label}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Informatie over onze dienstverlening op het gebied van risico&apos;s, waaronder
                  verzekeringen: vergoedingen, belangen en hoe u dienstverleners met elkaar kunt
                  vergelijken.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild className="h-11 rounded-xl font-semibold">
                    <a href={risk.href} target="_blank" rel="noopener noreferrer">
                      Open PDF
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                    <a href={risk.href} download>
                      Download PDF
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-border/70 pt-8">
              <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                <Link href="/hypotheken">Hypotheken</Link>
              </Button>
              <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                <Link href="/verzekeringen">Verzekeringen</Link>
              </Button>
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">Contact</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
