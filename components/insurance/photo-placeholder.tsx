import Image from "next/image"
import { ImageIcon } from "lucide-react"

type PhotoPlaceholderProps = {
  title: string
  className?: string
  minimal?: boolean
  imageSrc?: string
  imageFit?: "cover" | "contain"
}

export function PhotoPlaceholder({
  title,
  className,
  minimal,
  imageSrc,
  imageFit = "cover",
}: PhotoPlaceholderProps) {
  if (imageSrc) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-border/55 bg-muted/30 shadow-inner ${className ?? ""}`}
      >
        <Image
          src={imageSrc}
          alt={title}
          fill
          className={imageFit === "contain" ? "object-contain p-2" : "object-cover"}
          sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>
    )
  }

  return (
    <div
      className={`relative overflow-hidden ${
        minimal
          ? "rounded-xl border border-border/55 bg-gradient-to-br from-muted/50 to-muted/25 shadow-sm"
          : "rounded-xl border border-dashed border-primary/15 bg-gradient-to-br from-muted/80 via-card/90 to-[color-mix(in_srgb,var(--brand-royal)_6%,var(--background))] shadow-premium-sm"
      } ${className ?? ""}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(135deg, color-mix(in srgb, var(--primary) 10%, transparent) 0%, transparent 45%, color-mix(in srgb, var(--brand-royal) 12%, transparent) 100%)",
        }}
        aria-hidden
      />
      <div className="relative flex h-full min-h-40 flex-col items-center justify-center gap-3 px-4 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-primary/12 text-primary ring-2 ring-primary/10">
          <ImageIcon className="size-5" strokeWidth={1.75} />
        </div>
        <p className="text-sm font-medium text-foreground/90">Foto volgt</p>
        <p className="text-xs text-muted-foreground">{title}</p>
      </div>
    </div>
  )
}
