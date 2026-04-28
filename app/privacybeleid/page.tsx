import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = {
  title: "Privacybeleid",
  description:
    "Privacybeleid van AYA Financiele Diensten BV: hoe wij persoonsgegevens verwerken via website en dienstverlening.",
}

export default function PrivacybeleidPage() {
  return (
    <>
      <PageHeader
        eyebrow="Juridisch"
        title="Privacybeleid"
        description="In dit privacybeleid leest u hoe AYA Financiele Diensten BV omgaat met persoonsgegevens."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-md">
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Laatst bijgewerkt:</span>{" "}
                28-04-2026
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                AYA Financiele Diensten BV, gevestigd aan Molenstraat-Centrum 489, 7311 XL
                Apeldoorn, hecht grote waarde aan de bescherming van uw persoonsgegevens. In dit
                privacybeleid informeren wij u over hoe wij omgaan met persoonsgegevens die wij
                verzamelen via onze website en dienstverlening.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-8 shadow-md">
              <div className="mt-8 space-y-8">
                <h2 className="text-xl font-semibold">1. Bedrijfsgegevens</h2>
                <div className="space-y-1 text-sm leading-relaxed text-muted-foreground">
                  <p>AYA Financiele Diensten BV</p>
                  <p>Molenstraat-Centrum 489</p>
                  <p>7311 XL Apeldoorn</p>
                  <p>Telefoon: 055-5791488</p>
                  <p>E-mail: info@ayafd.nl</p>
                  <p>Website: www.ayafd.nl</p>
                  <p>KvK-nummer: 56486898</p>
                  <p>AFM-vergunningnummer: 12041604</p>
                  <p>Kifid-nummer: 300.015259</p>
                </div>

                <h2 className="text-xl font-semibold">
                  2. Welke persoonsgegevens wij via de website verzamelen
                </h2>
                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Wanneer u via onze website contact met ons opneemt, kunnen wij de volgende
                    gegevens verwerken:
                  </p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Naam</li>
                    <li>Telefoonnummer</li>
                    <li>E-mailadres</li>
                    <li>Inhoud van uw bericht</li>
                  </ul>
                  <p>
                    Deze gegevens worden uitsluitend gebruikt om contact met u op te nemen naar
                    aanleiding van uw aanvraag.
                  </p>
                </div>

                <h2 className="text-xl font-semibold">3. Doeleinden van gegevensverwerking</h2>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  <p>
                    AYA Financiele Diensten BV verwerkt persoonsgegevens voor de volgende doeleinden:
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-5">
                    <li>Contact opnemen naar aanleiding van een aanvraag of vraag</li>
                    <li>Het beantwoorden van informatieverzoeken</li>
                    <li>Telefonisch, per e-mail of via WhatsApp communiceren</li>
                    <li>Het plannen van een adviesgesprek</li>
                    <li>Het uitvoeren van onze financiele dienstverlening (na persoonlijk contact)</li>
                    <li>Het voldoen aan wettelijke verplichtingen</li>
                  </ul>
                </div>

                <h2 className="text-xl font-semibold">4. Financiele dienstverlening buiten de website</h2>
                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Wanneer u besluit gebruik te maken van onze dienstverlening op het gebied van
                    hypotheken, verzekeringen, kredieten, financiele planning of zakelijke
                    financieringen, kunnen aanvullende persoonsgegevens worden verwerkt die
                    noodzakelijk zijn voor advies, bemiddeling en wettelijke verplichtingen.
                  </p>
                  <p>Deze gegevens kunnen gedeeld worden met onder andere:</p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Banken</li>
                    <li>Hypotheekverstrekkers</li>
                    <li>Verzekeraars</li>
                    <li>Notarissen</li>
                    <li>Boekhoudkundige of administratieve dienstverleners</li>
                  </ul>
                </div>

                <h2 className="text-xl font-semibold">5. Rechtsgrond voor verwerking</h2>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  <p>Wij verwerken persoonsgegevens uitsluitend op basis van:</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5">
                    <li>Uw toestemming</li>
                    <li>Uitvoering van een overeenkomst</li>
                    <li>Wettelijke verplichtingen</li>
                    <li>Gerechtvaardigd belang (zoals klantcontact en dienstverlening)</li>
                  </ul>
                </div>

                <h2 className="text-xl font-semibold">6. Bewaartermijnen</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  AYA Financiele Diensten BV bewaart persoonsgegevens niet langer dan noodzakelijk is
                  voor het doel waarvoor deze zijn verzameld, tenzij een wettelijke bewaarplicht
                  anders vereist.
                </p>

                <h2 className="text-xl font-semibold">7. Beveiliging</h2>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Wij nemen passende technische en organisatorische maatregelen om uw
                    persoonsgegevens te beschermen, waaronder:
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-5">
                    <li>Beveiligde SSL-verbinding</li>
                    <li>Beveiligde hosting via Vercel</li>
                    <li>Beveiligde e-mailverwerking via Resend</li>
                    <li>Beperkte toegang tot persoonsgegevens</li>
                  </ul>
                </div>

                <h2 className="text-xl font-semibold">8. Delen met derden</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Wij verkopen uw persoonsgegevens niet aan derden. Gegevens worden uitsluitend
                  gedeeld indien dit noodzakelijk is voor onze dienstverlening, wettelijke
                  verplichtingen of technische ondersteuning.
                </p>

                <h2 className="text-xl font-semibold">9. WhatsApp, e-mail en telefonisch contact</h2>
                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    AYA Financiele Diensten BV kan communiceren via telefoon, e-mail en WhatsApp.
                    Door contact met ons op te nemen via deze kanalen stemt u in met verwerking van
                    de door u verstrekte gegevens voor communicatiedoeleinden.
                  </p>
                  <p>Gesprekken worden niet opgenomen, tenzij dit vooraf expliciet wordt vermeld.</p>
                </div>

                <h2 className="text-xl font-semibold">10. Uw rechten</h2>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  <p>U heeft recht op:</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5">
                    <li>Inzage in uw persoonsgegevens</li>
                    <li>Correctie van onjuiste gegevens</li>
                    <li>Verwijdering van gegevens (voor zover wettelijk toegestaan)</li>
                    <li>Beperking van verwerking</li>
                    <li>Bezwaar tegen verwerking</li>
                    <li>Gegevensoverdraagbaarheid</li>
                  </ul>
                  <p className="mt-3">
                    Verzoeken kunnen worden gericht aan:{" "}
                    <span className="font-semibold text-foreground">info@ayafd.nl</span>
                  </p>
                </div>

                <h2 className="text-xl font-semibold">11. Klachten</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Indien u klachten heeft over de verwerking van persoonsgegevens, kunt u contact
                  opnemen met AYA Financiele Diensten BV of een klacht indienen bij de Autoriteit
                  Persoonsgegevens.
                </p>

                <h2 className="text-xl font-semibold">12. Wijzigingen</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  AYA Financiele Diensten BV behoudt zich het recht voor dit privacybeleid te
                  wijzigen. De meest actuele versie wordt altijd gepubliceerd op de website.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
