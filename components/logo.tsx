import Link from "next/link"
import Image from "next/image"

import { cn } from "@/lib/utils"

export function Logo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center gap-2.5 transition-opacity hover:opacity-90 sm:gap-3",
        className
      )}
    >
      <Image
        src="/logo/aya-logo.png"
        alt="AYA Financiële Diensten"
        width={220}
        height={72}
        priority
        className={cn(
          "h-auto w-[140px] object-contain sm:w-[170px]",
          compact && "w-[120px] sm:w-[140px]"
        )}
      />
    </Link>
  )
}
