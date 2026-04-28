"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import {
  type CookieConsentCategory,
  OPEN_COOKIE_SETTINGS_EVENT,
  readCookieConsent,
  writeCookieConsent,
} from "@/lib/cookie-consent"

export function CookieConsentBanner() {
  const [activeTab, setActiveTab] = useState<"toestemming" | "details" | "over">("toestemming")
  const [isReady, setIsReady] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [preferences, setPreferences] = useState(false)
  const [statistics, setStatistics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    const saved = readCookieConsent()
    setIsVisible(!saved)
    setPreferences(Boolean(saved?.preferences))
    setStatistics(Boolean(saved?.statistics))
    setMarketing(Boolean(saved?.marketing))
    setIsReady(true)

    const openSettings = () => {
      const latest = readCookieConsent()
      setPreferences(Boolean(latest?.preferences))
      setStatistics(Boolean(latest?.statistics))
      setMarketing(Boolean(latest?.marketing))
      setActiveTab("toestemming")
      setIsVisible(true)
    }

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings)
  }, [])

  const allowAll = () => {
    setPreferences(true)
    setStatistics(true)
    setMarketing(true)
    writeCookieConsent("accepted")
    setIsVisible(false)
  }

  const rejectAll = () => {
    setPreferences(false)
    setStatistics(false)
    setMarketing(false)
    writeCookieConsent("rejected")
    setIsVisible(false)
  }

  const saveSelection = () => {
    writeCookieConsent({
      preferences,
      statistics,
      marketing,
    })
    setIsVisible(false)
  }

  const toggleCategory = (category: CookieConsentCategory) => {
    if (category === "preferences") setPreferences((prev) => !prev)
    if (category === "statistics") setStatistics((prev) => !prev)
    if (category === "marketing") setMarketing((prev) => !prev)
  }

  if (!isReady || !isVisible) return null

  return (
    <aside className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border/80 bg-card/95 shadow-2xl shadow-black/20 backdrop-blur md:inset-x-6 md:bottom-6">
      <div className="border-b border-border/70 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-lg font-semibold text-foreground">Cookie-instellingen</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm">
            <Link href="/privacybeleid" className="text-primary hover:underline">
              Privacybeleid
            </Link>
            <Link href="/cookiebeleid" className="text-primary hover:underline">
              Cookiebeleid
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-border/70">
        <div className="grid grid-cols-3">
          {[
            { id: "toestemming", label: "Toestemming" },
            { id: "details", label: "Details" },
            { id: "over", label: "Over" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as "toestemming" | "details" | "over")}
              className={`border-b-2 px-3 py-3 text-sm font-semibold transition-colors sm:text-base ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-foreground hover:bg-muted/45"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-[50vh] overflow-y-auto p-4 sm:p-5">
        {activeTab === "toestemming" ? (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Deze website maakt gebruik van cookies om content te personaliseren, functies
              voor social media te ondersteunen en websiteverkeer te analyseren. U kunt per
              categorie zelf kiezen wat u wilt toestaan.
            </p>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <ConsentToggle
                title="Noodzakelijk"
                description="Vereist voor basisfunctionaliteit."
                checked
                disabled
              />
              <ConsentToggle
                title="Voorkeuren"
                description="Onthoudt uw voorkeuren."
                checked={preferences}
                onToggle={() => toggleCategory("preferences")}
              />
              <ConsentToggle
                title="Statistieken"
                description="Helpt ons websitegebruik te meten."
                checked={statistics}
                onToggle={() => toggleCategory("statistics")}
              />
              <ConsentToggle
                title="Marketing"
                description="Voor relevante campagnes en advertenties."
                checked={marketing}
                onToggle={() => toggleCategory("marketing")}
              />
            </div>
          </div>
        ) : null}

        {activeTab === "details" ? (
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              In dit onderdeel ziet u welke soorten cookies er per categorie worden gebruikt.
              Noodzakelijke cookies blijven altijd actief.
            </p>
            <div className="space-y-3 rounded-xl border border-border/70 bg-muted/30 p-4">
              <p className="font-semibold text-foreground">Statistieken</p>
              <p>
                Voor statistieken gebruiken wij alleen met toestemming meetcookies, zoals
                Google Analytics, om te zien welke pagina&apos;s worden bezocht.
              </p>
              <p className="font-semibold text-foreground">Marketing</p>
              <p>
                Marketingcookies gebruiken wij alleen wanneer u deze categorie inschakelt.
                Hiermee kunnen campagnes beter worden afgestemd op bezoekersgedrag.
              </p>
              <p className="font-semibold text-foreground">Voorkeuren</p>
              <p>
                Deze cookies onthouden keuzes zoals taal of andere instellingen, zodat u niet
                telkens opnieuw hoeft te kiezen.
              </p>
            </div>
          </div>
        ) : null}

        {activeTab === "over" ? (
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              Cookies zijn kleine tekstbestanden die op uw apparaat worden geplaatst om de
              website technisch goed te laten werken en om het gebruik te analyseren.
            </p>
            <p>
              Volgens de wet mogen wij noodzakelijke cookies plaatsen zonder toestemming. Voor
              voorkeuren, statistieken en marketing vragen wij uw toestemming.
            </p>
            <p>
              U kunt uw toestemming op elk moment wijzigen via de link
              <span className="font-semibold text-foreground"> Cookie-instellingen </span>
              onderaan de website.
            </p>
          </div>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-2 border-t border-border/70 p-4 sm:grid-cols-3 sm:p-5">
        <button
          type="button"
          onClick={rejectAll}
          className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
        >
          Weigeren
        </button>
        <button
          type="button"
          onClick={saveSelection}
          className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
        >
          Selectie toestaan
        </button>
        <button
          type="button"
          onClick={allowAll}
          className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Alles toestaan
        </button>
      </div>
    </aside>
  )
}

type ConsentToggleProps = {
  title: string
  description: string
  checked: boolean
  disabled?: boolean
  onToggle?: () => void
}

function ConsentToggle({ title, description, checked, disabled, onToggle }: ConsentToggleProps) {
  return (
    <div className="rounded-xl border border-border/70 bg-muted/25 p-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-foreground">{title}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={onToggle}
          disabled={disabled}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
            checked ? "bg-primary" : "bg-foreground/20"
          } ${disabled ? "cursor-not-allowed opacity-80" : ""}`}
        >
          <span
            className={`inline-block size-5 transform rounded-full bg-white shadow transition-transform ${
              checked ? "translate-x-5" : "translate-x-0.5"
            }`}
          />
        </button>
      </div>
    </div>
  )
}
