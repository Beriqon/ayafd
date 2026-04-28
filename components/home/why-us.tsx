"use client"

import { motion } from "framer-motion"
import { Clock, HeartHandshake, Layers, Scale } from "lucide-react"

import { FadeIn } from "@/components/fade-in"

const reasons = [
  {
    title: "Persoonlijke aandacht",
    text: "Geen callcenter — vaste begeleiding en korte lijnen.",
    icon: HeartHandshake,
  },
  {
    title: "Onafhankelijk advies",
    text: "Wij werken voor u, niet voor één bank of verzekeraar.",
    icon: Scale,
  },
  {
    title: "Snelle service",
    text: "Heldere reacties en voortgang — ook als het even druk is.",
    icon: Clock,
  },
  {
    title: "Alles onder één dak",
    text: "Hypotheek, verzekeringen en krediet logisch op elkaar afgestemd.",
    icon: Layers,
  },
] as const

export function WhyUs() {
  return (
    <section className="site-section-soft relative overflow-hidden border-t border-border/55 py-20 sm:py-24">
      <div
        className="pointer-events-none absolute right-0 top-1/4 size-[min(100vw,42rem)] translate-x-1/3 rounded-full bg-gradient-to-bl from-brand-lime/12 via-transparent to-transparent blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Waarom AYA
          </p>
          <h2 className="mt-2 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Waarom kiezen voor AYA Financiële Diensten?
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              className="flex gap-4 rounded-2xl border border-border/60 bg-card/95 p-6 shadow-premium-sm ring-1 ring-primary/[0.05] transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-primary/12 hover:shadow-premium-md"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/12 to-primary/5 text-primary ring-1 ring-primary/10">
                <r.icon className="size-5" strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {r.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
