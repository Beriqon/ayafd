"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { BadgeCheck, Handshake, Network, UserCheck } from "lucide-react"

const items = [
  { icon: BadgeCheck, text: "Sinds 2013 actief" },
  { icon: Handshake, text: "Onafhankelijk advies" },
  { icon: Network, text: "Aangesloten bij meerdere aanbieders" },
  { icon: UserCheck, text: "Persoonlijke begeleiding" },
] as const

type PartnerLogo = {
  name: string
  src: string
  imageClassName?: string
}

const partnerLogos: readonly PartnerLogo[] = [
  {
    name: "Nationale Nederlanden",
    src: "/partners/nationalenederlandenlogo-removebg-preview.png",
  },
  { name: "Centraal Beheer", src: "/partners/centraalbeheerlogo.png" },
  { name: "ABN AMRO", src: "/partners/abnlogo-removebg-preview.png" },
  {
    name: "BNP Paribas Cardif",
    src: "/partners/bnpparibascardiflogo-removebg-preview.png",
  },
  { name: "Credit Life", src: "/partners/creditlifelogo-removebg-preview.png" },
  {
    name: "ING",
    src: "/partners/inglogo-removebg-preview.png",
    imageClassName: "h-24",
  },
  {
    name: "Rabobank",
    src: "/partners/rabologo-removebg-preview.png",
    imageClassName: "h-14",
  },
  { name: "Syntrus Hypotheken", src: "/partners/syntrus-removebg-preview.png" },
  { name: "Attens Hypotheken", src: "/partners/attens-removebg-preview.png" },
  { name: "a.s.r.", src: "/partners/asrverzekering-removebg-preview.png" },
  {
    name: "Nationale Waarborg",
    src: "/partners/nationale-waarborg-logo-removebg-preview.png",
  },
  { name: "Defam", src: "/kredietpartners/defam-removebg-preview.png" },
  { name: "Financium", src: "/kredietpartners/financium-removebg-preview.png" },
  {
    name: "Lender & Spender",
    src: "/kredietpartners/lender-en-spender-removebg-preview.png",
    imageClassName: "h-14 scale-[2.8]",
  },
  { name: "Qander", src: "/kredietpartners/qander-removebg-preview.png" },
  { name: "RNHB", src: "/partners/rnhb-removebg-preview.png" },
  { name: "Romeo FD", src: "/partners/romeofd-removebg-preview.png" },
]

export function TrustStrip() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[linear-gradient(135deg,var(--brand-navy-deep)_0%,var(--brand-navy)_38%,var(--brand-royal-deep)_100%)] py-12 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_12px_40px_-20px_rgba(0,0,0,0.35)]">
      <div
        className="pointer-events-none absolute -right-20 top-1/2 size-[28rem] -translate-y-1/2 rounded-full bg-brand-lime/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 size-56 rounded-full bg-brand-royal-mid/20 blur-2xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.text}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/[0.08] p-4 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-lime/15 text-brand-lime ring-1 ring-brand-lime/25">
                <item.icon className="size-5" strokeWidth={1.75} />
              </div>
              <p className="pt-1.5 text-sm font-medium leading-snug text-white/95">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12, duration: 0.45 }}
          className="mt-6 rounded-2xl border border-white/10 bg-white/[0.05] p-4 shadow-lg shadow-black/20 backdrop-blur-sm"
        >
          <p className="text-sm font-semibold text-white/95">
            Samenwerking met o.a.
          </p>
          <div className="relative mt-3 overflow-hidden">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--brand-navy)] to-transparent"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--brand-royal-deep)] to-transparent"
              aria-hidden
            />
            <motion.div
              className="flex w-max gap-3"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 42, ease: "linear", repeat: Infinity }}
            >
              {[...partnerLogos, ...partnerLogos].map((partner, i) => (
                <div
                  key={`${partner.name}-${i}`}
                  className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] px-4"
                >
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    width={130}
                    height={42}
                    className={`w-auto object-contain ${partner.imageClassName ?? "h-10"}`}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
