"use client"

import { OPEN_COOKIE_SETTINGS_EVENT } from "@/lib/cookie-consent"

export function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
      className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
    >
      Cookie-instellingen
    </button>
  )
}
