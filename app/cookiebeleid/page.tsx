import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = {
  title: "Cookiebeleid",
  description:
    "Cookiebeleid van AYA Financiele Diensten BV: uitleg over functionele cookies en technische werking van de website.",
}

export default function CookiebeleidPage() {
  return (
    <>
      <PageHeader
        eyebrow="Juridisch"
        title="Cookiebeleid"
        description="Hier leest u welke cookies AYA Financiele Diensten BV gebruikt en waarvoor deze cookies worden ingezet."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-md">
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Laatst bijgewerkt:</span>{" "}
                28-04-2026
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-8 shadow-md">
              <h2 className="text-xl font-semibold">1. Gebruik van cookies</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                AYA Financiele Diensten BV maakt uitsluitend gebruik van functionele cookies die
                noodzakelijk zijn voor het correct functioneren van de website.
              </p>
              <div className="mt-8 space-y-8">
                <h2 className="text-xl font-semibold">2. Wat zijn functionele cookies?</h2>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Functionele cookies zorgen ervoor dat de website goed werkt, bijvoorbeeld voor:
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-5">
                    <li>Beveiligde verbindingen</li>
                    <li>Basisfunctionaliteit van pagina&apos;s</li>
                    <li>Correcte weergave op verschillende apparaten</li>
                    <li>Formulierfunctionaliteit</li>
                  </ul>
                </div>

                <h2 className="text-xl font-semibold">3. Geen tracking of marketingcookies</h2>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  <p>AYA Financiele Diensten BV gebruikt momenteel geen:</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5">
                    <li>Advertentiecookies</li>
                    <li>Trackingcookies</li>
                    <li>Marketingpixels</li>
                    <li>Nieuwsbriefprofilering</li>
                  </ul>
                </div>

                <h2 className="text-xl font-semibold">4. Cookies van technische dienstverleners</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Onze website kan gebruikmaken van technische diensten van derden, zoals hosting via
                  Vercel, uitsluitend voor veilige en correcte werking van de website.
                </p>

                <h2 className="text-xl font-semibold">5. Cookie-instellingen</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Omdat uitsluitend functionele cookies worden gebruikt, is uitgebreide toestemming
                  doorgaans niet vereist. Indien dit beleid wijzigt, zal de website hierop worden
                  aangepast.
                </p>

                <h2 className="text-xl font-semibold">6. Vragen</h2>
                <div className="space-y-1 text-sm leading-relaxed text-muted-foreground">
                  <p>Voor vragen over ons cookiebeleid kunt u contact opnemen via:</p>
                  <p>info@ayafd.nl</p>
                  <p>055-5791488</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
