import type { Metadata } from "next"
import { Inter } from "next/font/google"

import { GoogleAnalytics } from "@/components/analytics/google-analytics"
import { CookieConsentBanner } from "@/components/layout/cookie-consent-banner"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { WhatsAppFloat } from "@/components/layout/whatsapp-float"
import { siteConfig } from "@/lib/site-config"

import "./globals.css"

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: "/icon", type: "image/png", sizes: "32x32" },
      { url: "/icon", type: "image/png", sizes: "16x16" },
    ],
    shortcut: "/icon",
    apple: [{ url: "/icon", sizes: "180x180", type: "image/png" }],
  },
  title: {
    default: `${siteConfig.name} Apeldoorn | Hypotheken, verzekeringen & advies`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    locale: "nl_NL",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="nl" className={`${fontSans.variable} h-full scroll-smooth antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
        <CookieConsentBanner />
        <GoogleAnalytics />
      </body>
    </html>
  )
}
