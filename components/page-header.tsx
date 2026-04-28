"use client"

import { motion } from "framer-motion"

type PageHeaderProps = {
  title: string
  description?: string
  eyebrow?: string
}

export function PageHeader({ title, description, eyebrow }: PageHeaderProps) {
  return (
    <div className="section-divider-glow relative overflow-hidden border-b border-border/50 bg-gradient-to-b from-[color-mix(in_srgb,var(--brand-royal-mid)_14%,#eef3fb)] via-[#e8eef6] to-background">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.95]"
        style={{
          backgroundImage: `radial-gradient(circle at 18% 18%, color-mix(in srgb, var(--brand-royal-mid) 32%, transparent), transparent 48%),
            radial-gradient(circle at 82% 8%, color-mix(in srgb, var(--brand-navy) 22%, transparent), transparent 44%),
            radial-gradient(circle at 70% 58%, color-mix(in srgb, var(--brand-lime) 16%, transparent), transparent 52%)`,
        }}
        aria-hidden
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
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/90"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-3 text-balance bg-gradient-to-br from-foreground via-foreground to-primary bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground"
          >
            {description}
          </motion.p>
        )}
      </div>
    </div>
  )
}
