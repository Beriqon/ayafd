export const COOKIE_CONSENT_KEY = "aya_cookie_consent_v1"
export const OPEN_COOKIE_SETTINGS_EVENT = "aya:open-cookie-settings"

export type CookieConsentChoice = "accepted" | "rejected"

export type CookieConsentState = {
  choice: CookieConsentChoice
  preferences: boolean
  statistics: boolean
  marketing: boolean
  necessary: true
  updatedAt: string
}

export type CookieConsentCategory = "preferences" | "statistics" | "marketing"

const defaultConsent: CookieConsentState = {
  choice: "rejected",
  preferences: false,
  statistics: false,
  marketing: false,
  necessary: true,
  updatedAt: "",
}

export function readCookieConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null
  const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY)
  if (!raw) return null

  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentState> & {
      analytics?: boolean
    }
    if (parsed.choice !== "accepted" && parsed.choice !== "rejected") return null

    // Backward compatibility for older consent payload.
    const legacyAnalytics = typeof parsed.analytics === "boolean" ? parsed.analytics : undefined
    const preferences = Boolean(parsed.preferences)
    const statistics =
      typeof parsed.statistics === "boolean"
        ? parsed.statistics
        : legacyAnalytics ?? parsed.choice === "accepted"
    const marketing = Boolean(parsed.marketing)

    const choice: CookieConsentChoice =
      preferences || statistics || marketing ? "accepted" : "rejected"

    return {
      choice,
      preferences,
      statistics,
      marketing,
      necessary: true,
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
    }
  } catch {
    return null
  }
}

export function writeCookieConsent(
  value:
    | CookieConsentChoice
    | {
        preferences: boolean
        statistics: boolean
        marketing: boolean
      },
) {
  if (typeof window === "undefined") return

  const next =
    typeof value === "string"
      ? value === "accepted"
        ? {
            choice: "accepted" as const,
            preferences: true,
            statistics: true,
            marketing: true,
          }
        : {
            choice: "rejected" as const,
            preferences: false,
            statistics: false,
            marketing: false,
          }
      : {
          choice:
            value.preferences || value.statistics || value.marketing
              ? ("accepted" as const)
              : ("rejected" as const),
          preferences: value.preferences,
          statistics: value.statistics,
          marketing: value.marketing,
        }

  const consent: CookieConsentState = {
    ...defaultConsent,
    ...next,
    necessary: true,
    updatedAt: new Date().toISOString(),
  }

  window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent))
  window.dispatchEvent(new Event("storage"))
}
