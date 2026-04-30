import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Building2, Mail } from "lucide-react"

import { Logo } from "@/components/logo"
import { CookieSettingsLink } from "@/components/layout/cookie-settings-link"
import { formatStreetAddress, siteConfig } from "@/lib/site-config"

const footerLinks = [
  { href: "/hypotheken", label: "Hypotheken" },
  { href: "/verzekeringen", label: "Verzekeringen" },
  { href: "/kredieten", label: "Kredieten" },
  { href: "/zakelijk-financieren", label: "Zakelijk Financieren" },
  { href: "/over-ons", label: "Over Ons" },
  { href: "/contact", label: "Contact" },
] as const

const legalLinks = [
  { href: "/algemene-voorwaarden", label: "Algemene voorwaarden" },
  { href: "/dienstverleningsdocumenten", label: "Dienstverleningsdocumenten" },
  { href: "/privacybeleid", label: "Privacybeleid" },
  { href: "/cookiebeleid", label: "Cookiebeleid" },
] as const

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border/80 bg-gradient-to-b from-muted/50 via-background to-[color-mix(in_srgb,var(--brand-navy)_4%,var(--background))] shadow-[inset_0_1px_0_0_color-mix(in_srgb,white_50%,transparent)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo className="mb-4" />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {siteConfig.legalName} — onafhankelijk financieel advies voor particulieren
              en ondernemers. Sinds {siteConfig.founded} uw partner in hypotheken,
              verzekeringen en kredieten.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary/90">
                Navigatie
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary hover:underline hover:underline-offset-4"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary/90">
                Contact
              </h3>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span className="leading-relaxed">{formatStreetAddress()}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-primary" aria-hidden />
                  <a
                    href={siteConfig.phoneHref}
                    className="font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="size-4 shrink-0 text-primary" aria-hidden />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Building2 className="size-4 shrink-0 text-primary" aria-hidden />
                  <span>KvK {siteConfig.kvk}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary/90">
                Juridisch
              </h3>
              <ul className="space-y-2.5">
                {legalLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary hover:underline hover:underline-offset-4"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-border/60 bg-card/40 px-4 py-6 text-xs text-muted-foreground sm:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <p>
                AYA Financiele Diensten is aangesloten bij het Klachteninstituut Financiele
                Dienstverlening (Kifid) onder nummer 300.015259.
              </p>
              <p>AFM-nummer: 12041604</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-28 items-center justify-center rounded-xl border border-border/70 bg-background/70 px-2">
                <Image
                  src="/logo/afm-kifid/kifidlogo-removebg-preview.png"
                  alt="Kifid logo"
                  width={92}
                  height={34}
                  className="h-auto w-auto object-contain"
                />
              </div>
              <div className="flex h-14 w-28 items-center justify-center rounded-xl border border-border/70 bg-background/70 px-2">
                <Image
                  src="/logo/afm-kifid/afmlogo-removebg-preview.png"
                  alt="AFM logo"
                  width={92}
                  height={34}
                  className="h-auto w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. Alle rechten voorbehouden.
          </p>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <p className="max-w-md text-pretty">
              Wij zijn tussenpersoon en geen kredietverstrekker. Leningen en hypotheken
              worden verstrekt door derden; rente en voorwaarden kunnen afwijken.
            </p>
            <CookieSettingsLink />
          </div>
        </div>
      </div>
    </footer>
  )
}
