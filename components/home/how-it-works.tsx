"use client"

import { motion } from "framer-motion"
import { ClipboardList, LineChart, MessageSquare, Rocket } from "lucide-react"

import { FadeIn } from "@/components/fade-in"

const steps = [
  {
    step: "1",
    title: "Kennismaking",
    text: "We luisteren naar uw wensen, plannen en budget — vrijblijvend en helder.",
    icon: MessageSquare,
  },
  {
    step: "2",
    title: "Analyse",
    text: "We brengen uw situatie in kaart en vergelijken passende aanbieders en producten.",
    icon: LineChart,
  },
  {
    step: "3",
    title: "Advies",
    text: "U krijgt een duidelijk advies met uitleg over kosten, risico’s en voorwaarden.",
    icon: ClipboardList,
  },
  {
    step: "4",
    title: "Wij regelen alles",
    text: "Van aanvraag tot afsluiting: wij begeleiden het proces en houden u op de hoogte.",
    icon: Rocket,
  },
] as const

export function HowItWorks() {
  return (
    <section className="site-section-cool relative overflow-hidden border-t border-border/55 py-20 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: `radial-gradient(circle at 18% 25%, color-mix(in srgb, var(--brand-navy) 12%, transparent), transparent 52%),
            radial-gradient(circle at 88% 78%, color-mix(in srgb, white 35%, transparent), transparent 48%)`,
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Werkwijze
          </p>
          <h2 className="mt-2 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Zo werken wij samen
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Een rustig, voorspelbaar proces — zodat u weet waar u aan toe bent.
          </p>
        </FadeIn>

        <div className="relative mt-14">
          <div
            className="absolute left-[1.15rem] top-0 hidden h-full w-px bg-border md:block lg:left-1/2 lg:-translate-x-1/2"
            aria-hidden
          />
          <div className="grid gap-8 md:gap-10">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                className={`relative grid gap-4 rounded-2xl border border-border/60 bg-card/95 p-6 shadow-premium-md ring-1 ring-primary/[0.06] backdrop-blur-sm transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-premium-lg md:grid-cols-[auto_1fr] md:items-center md:gap-8 lg:max-w-4xl ${
                  i % 2 === 0 ? "lg:ml-auto" : "lg:mr-auto"
                }`}
              >
                <div className="flex items-center gap-4 md:flex-col md:items-start">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-brand-royal-deep text-sm font-bold text-primary-foreground shadow-md shadow-primary/25">
                    {s.step}
                  </div>
                  <div className="hidden size-12 items-center justify-center rounded-xl bg-primary/10 text-primary md:flex">
                    <s.icon className="size-6" strokeWidth={1.75} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{s.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
