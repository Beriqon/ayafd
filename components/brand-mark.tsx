import { cn } from "@/lib/utils"

/** Facetten-hexagon: navy, royal blue, lime-accent — in lijn met AYA-branding. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden
    >
      {/* Vanaf boven, met de klok; één facet in lime */}
      <path d="M20 20L20 4L33.32 11.64L20 20Z" className="fill-brand-lime" />
      <path d="M20 20L33.32 11.64L33.32 28.36L20 20Z" className="fill-brand-royal-mid" />
      <path d="M20 20L33.32 28.36L20 36L20 20Z" className="fill-brand-navy-deep" />
      <path d="M20 20L20 36L6.68 28.36L20 20Z" className="fill-brand-royal" />
      <path d="M20 20L6.68 28.36L6.68 11.64L20 20Z" className="fill-brand-navy" />
      <path d="M20 20L6.68 11.64L20 4L20 20Z" className="fill-brand-royal-deep" />
    </svg>
  )
}
