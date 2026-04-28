"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="section-divider-glow relative overflow-hidden border-b border-border/50 bg-gradient-to-b from-[color-mix(in_srgb,var(--brand-royal-mid)_14%,#eef3fb)] via-[#e8eef6] to-background">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.95]"
        aria-hidden
        style={{
          backgroundImage: `radial-gradient(circle at 18% 18%, color-mix(in srgb, var(--brand-royal-mid) 32%, transparent), transparent 48%),
            radial-gradient(circle at 82% 8%, color-mix(in srgb, var(--brand-navy) 22%, transparent), transparent 44%),
            radial-gradient(circle at 70% 58%, color-mix(in srgb, var(--brand-lime) 16%, transparent), transparent 52%)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,var(--background)_92%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage: `linear-gradient(color-mix(in srgb, var(--brand-navy) 16%, transparent) 1px, transparent 1px),
            linear-gradient(90deg, color-mix(in srgb, var(--brand-navy) 16%, transparent) 1px, transparent 1px)`,
          backgroundSize: "52px 52px",
        }}
        aria-hidden
      />
      <div className="hero-orb -left-24 top-16 size-[22rem] bg-brand-royal-mid/25" aria-hidden />
      <div className="hero-orb -right-20 bottom-0 size-[18rem] bg-brand-lime/12" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/95 px-3 py-1 text-xs font-medium uppercase tracking-wider text-foreground/85 shadow-premium-sm backdrop-blur-sm"
          >
            <span className="size-1.5 rounded-full bg-brand-lime shadow-[0_0_0_3px] shadow-brand-lime/35" />
            Apeldoorn · Hypotheken · Verzekeringen · Advies
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="text-balance bg-gradient-to-br from-foreground via-foreground to-primary bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
          >
            Financieel advies dat echt bij je past
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            Specialist in hypotheken, verzekeringen en financiele begeleiding in
            Apeldoorn voor particulieren en ondernemers.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              asChild
              size="lg"
              className="h-12 rounded-xl px-8 text-base font-semibold shadow-md shadow-primary/10"
            >
              <Link href="/contact">
                Plan gratis gesprek
                <ArrowRight className="ml-1 size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-xl border-border bg-card px-8 text-base font-semibold shadow-sm"
            >
              <Link href="#diensten">
                Bekijk diensten
                <ChevronRight className="ml-0.5 size-4 opacity-70" />
              </Link>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="surface-elevated relative hidden overflow-hidden rounded-3xl p-6 shadow-premium-lg ring-1 ring-primary/[0.08] lg:block lg:p-8"
        >
          <div
            className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-brand-lime/15 blur-2xl"
            aria-hidden
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/90">
            Waarom klanten voor ons kiezen
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-lime shadow-[0_0_0_3px] shadow-brand-lime/30" />
              <span>Onafhankelijk advies — wij werken voor u, niet voor één aanbieder.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-lime shadow-[0_0_0_3px] shadow-brand-lime/30" />
              <span>Heldere uitleg over rente, voorwaarden en risico&apos;s — zonder jargon.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-lime shadow-[0_0_0_3px] shadow-brand-lime/30" />
              <span>Begeleiding van eerste gesprek tot geregeld product.</span>
            </li>
          </ul>
          <div className="mt-6 rounded-2xl border border-border/60 bg-gradient-to-br from-primary/[0.06] to-transparent p-4">
            <p className="text-xs font-medium text-primary">AFM-vergunning · Kifid-aangesloten</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Transparant en professioneel — passend bij financiële dienstverlening.
            </p>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  )
}
