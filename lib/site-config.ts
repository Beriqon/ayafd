/** Central place for company details — update phone, KvK and WhatsApp here. */
export const siteConfig = {
  name: "AYA Financiële Diensten",
  legalName: "AYA Financiële Diensten B.V.",
  description:
    "AYA Financiele Diensten uit Apeldoorn: specialist in hypotheken, verzekeringen, kredieten en financieel advies voor particulieren en ondernemers.",
  url: "https://www.ayafd.nl",
  address: {
    street: "Molenstraat-Centrum 489",
    city: "Apeldoorn",
    postal: "",
    country: "Nederland",
  },
  phone: "+31 (0)55 203 2140",
  phoneHref: "tel:+31552032140",
  email: "info@ayafinancielediensten.nl",
  kvk: "68230124",
  whatsapp: "31657796661",
  founded: 2013,
  /** AFM-vergelijkingskaarten — plaats PDF's in public/docs/vergelijkingskaarten/ */
  comparisonCards: {
    mortgage: {
      href: "/docs/vergelijkingskaarten/vergelijkingskaarthypotheek.pdf",
      label: "Vergelijkingskaart Hypotheken",
    },
    risk: {
      href: "/docs/vergelijkingskaarten/vergelijkingskaartrisico.pdf",
      label: "Vergelijkingskaart Risico",
    },
  },
} as const

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsapp}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

export function formatStreetAddress() {
  const { street, postal, city } = siteConfig.address
  if (postal?.trim()) return `${street}, ${postal} ${city}`
  return `${street}, ${city}`
}
