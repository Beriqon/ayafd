"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight, BriefcaseBusiness, Building2, CreditCard, Shield } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const services = [
  {
    title: "Hypotheken",
    href: "/hypotheken",
    icon: Building2,
    description:
      "Van eerste koop tot oversluiten: wij vergelijken aanbieders en regelen het traject tot en met notaris.",
  },
  {
    title: "Verzekeringen",
    href: "/verzekeringen",
    icon: Shield,
    description:
      "Passende dekking voor woning, aansprakelijkheid en meer — zonder te betalen voor wat u niet nodig heeft.",
  },
  {
    title: "Kredieten",
    href: "/kredieten",
    icon: CreditCard,
    description:
      "Heldere keuzes bij financiering van investeringen of verbouwing, met oog voor rente en looptijd.",
  },
  {
    title: "Zakelijk Financieren",
    href: "/zakelijk-financieren",
    icon: BriefcaseBusiness,
    description:
      "Financieringsoplossingen voor ondernemers met focus op groei, werkkapitaal en investeringen.",
  },
] as const

export function ServicesSection() {
  return (
    <section
      id="diensten"
      className="site-section-light relative scroll-mt-24 overflow-hidden border-t border-border/55 py-20 sm:py-24"
    >
      <div
        className="pointer-events-none absolute -left-32 top-24 size-[28rem] rounded-full bg-brand-royal-mid/12 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-brand-lime/8 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Diensten
          </p>
          <h2 className="mt-2 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Alles wat u nodig heeft, onder één dak
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Hypotheken, verzekeringen en kredieten — afgestemd op uw situatie, met
            onafhankelijk advies en vaste begeleiding.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
            >
              <Card className="group relative h-full overflow-hidden rounded-2xl border-border/60 bg-card/98 shadow-premium-md ring-1 ring-primary/[0.06] backdrop-blur-sm transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-primary/15 hover:shadow-premium-lg">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-lime/0 via-brand-lime/70 to-brand-lime/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden
                />
                <CardHeader className="gap-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/12 to-primary/5 text-primary transition-colors group-hover:from-primary/18 group-hover:to-primary/8">
                    <s.icon className="size-6" strokeWidth={1.75} />
                  </div>
                  <CardTitle className="text-xl font-semibold">{s.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {s.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link
                    href={s.href}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                  >
                    Meer informatie
                    <ArrowUpRight className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
