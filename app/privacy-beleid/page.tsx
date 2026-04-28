import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Privacybeleid",
  description:
    "Lees het privacybeleid van AYA Financiele Diensten B.V. en download een kopie indien gewenst.",
}

export default function PrivacyBeleidPage() {
  return (
    <>
      <PageHeader
        eyebrow="Juridisch"
        title="Privacybeleid"
        description="Zo gaat AYA Financiele Diensten B.V. om met uw persoonsgegevens."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-md">
            <h2 className="text-xl font-semibold">In het kort</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
              <li>
                Wij verwerken alleen persoonsgegevens die nodig zijn voor advies,
                bemiddeling en communicatie.
              </li>
              <li>
                Wij delen gegevens alleen met relevante partijen wanneer dat nodig
                is voor uw aanvraag of dienstverlening.
              </li>
              <li>
                U heeft recht op inzage, correctie en verwijdering van uw gegevens,
                voor zover wettelijk mogelijk.
              </li>
            </ul>

            <p className="mt-6 text-muted-foreground leading-relaxed">
              Voor de volledige versie kunt u het document openen en, als u wilt,
              downloaden.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <a
                  href="/docs/privacy-beleid-aya-financiele-diensten.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open document
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-xl font-semibold"
              >
                <a href="/docs/privacy-beleid-aya-financiele-diensten.txt" download>
                  Download document
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
