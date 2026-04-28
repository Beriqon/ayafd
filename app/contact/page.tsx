import type { Metadata } from "next"
import Link from "next/link"
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react"

import { ContactForm } from "@/components/contact-form"
import { PageHeader } from "@/components/page-header"
import { formatStreetAddress, siteConfig, whatsappHref } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Neem contact op met AYA Financiële Diensten in Apeldoorn — telefoon, e-mail, WhatsApp of het contactformulier.",
}

const mapsQuery = encodeURIComponent(formatStreetAddress())

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Laten we kennismaken"
        description="Bel, mail, WhatsApp of vul het formulier in — we reageren snel en plannen graag een gesprek op moment dat u uitkomt."
      />

      <section className="site-section-light border-t border-border/55 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
            <div className="space-y-6 lg:col-span-2">
              <div className="rounded-2xl border border-border/80 bg-muted/30 p-6 shadow-sm">
                <h2 className="text-lg font-semibold">Bezoekadres</h2>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex gap-3 text-muted-foreground transition-colors hover:text-primary"
                >
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="leading-relaxed">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.postal
                      ? `${siteConfig.address.postal} ${siteConfig.address.city}`
                      : siteConfig.address.city}
                    <span className="mt-1 flex items-center gap-1 text-sm font-medium text-primary">
                      Open in Google Maps
                      <ExternalLink className="size-3.5" />
                    </span>
                  </span>
                </a>
              </div>

              <div className="rounded-2xl border border-border/80 bg-muted/30 p-6 shadow-sm">
                <h2 className="text-lg font-semibold">Direct contact</h2>
                <ul className="mt-4 space-y-4 text-sm">
                  <li className="flex items-center gap-3">
                    <Phone className="size-5 shrink-0 text-primary" />
                    <a
                      href={siteConfig.phoneHref}
                      className="font-medium text-foreground hover:text-primary"
                    >
                      {siteConfig.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="size-5 shrink-0 text-primary" />
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-medium text-foreground hover:text-primary"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                </ul>
                <p className="mt-4 text-xs text-muted-foreground">
                  KvK {siteConfig.kvk} · {siteConfig.legalName}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-semibold">Liever WhatsApp?</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Stuur een kort bericht — we beantwoorden tijdens kantooruren meestal dezelfde
                  dag.
                </p>
                <Link
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20bd5a]"
                >
                  Open WhatsApp
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
