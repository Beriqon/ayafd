"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { CalendarCheck } from "lucide-react"

import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="site-section-cta-wrap border-t border-border/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-white/15 px-8 py-14 text-primary-foreground shadow-premium-lg ring-1 ring-white/10 sm:px-12 sm:py-16"
          style={{
            /* Alleen dekkende blauwtinten — geen transparent, anders wordt de lichte pagina zichtbaar */
            background: `linear-gradient(
              125deg,
              #1a365d 0%,
              #2c5282 28%,
              #234876 52%,
              #1e4a7a 72%,
              #152a4a 100%
            )`,
          }}
        >
          <div
            className="pointer-events-none absolute -bottom-24 -left-12 size-80 rounded-full bg-[#0d1f35]/40 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-16 -top-10 size-72 rounded-full bg-[#3b6cb5]/25 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute left-8 top-0 h-1 w-24 rounded-full bg-gradient-to-r from-brand-lime/80 to-brand-lime/0 sm:left-12"
            aria-hidden
          />
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Plan vandaag nog een gratis gesprek
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/90">
              Geen verplichtingen — alleen een eerlijk gesprek over uw opties en de
              volgende stap.
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="mt-8 h-12 rounded-xl bg-white px-8 text-base font-semibold text-primary shadow-lg hover:bg-white/95"
            >
              <Link href="/contact">
                <CalendarCheck className="mr-2 size-5" />
                Afspraak maken
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
