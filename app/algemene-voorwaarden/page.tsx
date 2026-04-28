import type { Metadata } from "next"
import Link from "next/link"

import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Algemene voorwaarden",
  description:
    "Bekijk de algemene voorwaarden van AYA Financiele Diensten B.V. en download het PDF-document indien gewenst.",
}

export default function AlgemeneVoorwaardenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Juridisch"
        title="Algemene voorwaarden"
        description="Hier vindt u de algemene voorwaarden van AYA Financiele Diensten B.V."
      />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-md">
            <div className="mb-6 flex flex-wrap justify-end gap-3">
                <Button asChild className="h-11 rounded-xl font-semibold">
                  <a
                    href="/docs/Algemene_Voorwaarden_AYA_Financiele_Diensten_BV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open PDF
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-xl font-semibold"
                >
                  <a
                    href="/docs/Algemene_Voorwaarden_AYA_Financiele_Diensten_BV.pdf"
                    download
                  >
                    Download PDF
                  </a>
                </Button>
            </div>

            <div className="mt-6 rounded-2xl border border-border/80 bg-muted/30 p-4">
              <p className="mb-3 text-sm font-semibold text-foreground">
                Bedrijfsgegevens
              </p>
              <div className="grid gap-3 text-sm sm:grid-cols-2">
              <p>
                <span className="font-semibold text-foreground">Bedrijf:</span> AYA
                Financiele Diensten BV
              </p>
              <p>
                <span className="font-semibold text-foreground">Adres:</span>{" "}
                Molenstraat-Centrum 489, 7311 XL Apeldoorn
              </p>
              <p>
                <span className="font-semibold text-foreground">Telefoon:</span>{" "}
                055-5791488
              </p>
              <p>
                <span className="font-semibold text-foreground">E-mail:</span>{" "}
                info@ayafd.nl
              </p>
              <p>
                <span className="font-semibold text-foreground">Website:</span>{" "}
                www.ayafd.nl
              </p>
              <p>
                <span className="font-semibold text-foreground">KvK-nummer:</span>{" "}
                56486898
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  AFM-vergunningnummer:
                </span>{" "}
                12041604
              </p>
              <p>
                <span className="font-semibold text-foreground">Kifid-nummer:</span>{" "}
                300.015259
              </p>
              </div>
            </div>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 1: Definities
                </span>
                <br />
                AYA Financiele Diensten BV, gevestigd te Apeldoorn aan
                Molenstraat-Centrum 489 (7311 XL), hierna te noemen: "AYA".
                <br />
                1.1 Opdrachtgever: De natuurlijke of rechtspersoon aan wie AYA
                enige offerte heeft verstrekt, aanbieding heeft gedaan of met wie
                zij een overeenkomst heeft gesloten.
                <br />
                1.2 Opdracht: De door Opdrachtgever aan AYA verstrekte opdracht om
                te adviseren over of te bemiddelen bij het afsluiten van een
                financieel product.
                <br />
                1.3 Financieel Product: De hypotheek, verzekering, belegging- of
                spaarrekening of het krediet waarover AYA zal adviseren en/of bij
                de afsluiting waarvan AYA zal bemiddelen.
                <br />
                1.4 Financiele Instelling: De partij bij wie het financieel
                product wordt afgesloten.
              </p>
              <p>
                <span className="font-semibold text-foreground">Artikel 2: Opdracht</span>
                <br />
                2.1 Een overeenkomst tussen Opdrachtgever en AYA komt tot stand
                op het moment dat AYA een Opdracht schriftelijk heeft aanvaard dan
                wel met de uitvoering daarvan is begonnen. AYA is bevoegd
                verstrekte opdrachten zonder opgave van redenen te weigeren.
                <br />
                2.2 Alle opdrachten worden uitsluitend aanvaard en uitgevoerd door
                AYA.
                <br />
                2.3 Opdrachten leiden tot inspanningsverplichtingen en niet tot
                resultaatsverplichtingen, tenzij schriftelijk anders
                overeengekomen.
                <br />
                2.4 Door AYA opgegeven termijnen zijn nimmer fatale termijnen.
                <br />
                2.5 Deze voorwaarden gelden tevens ten behoeve van bestuurders en
                medewerkers van AYA.
                <br />
                2.6 Eventuele voorwaarden van Opdrachtgever zijn niet van
                toepassing tenzij schriftelijk aanvaard.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 3: Aanbiedingen en offertes
                </span>
                <br />
                3.1 Aanbiedingen en offertes namens financiele instellingen zijn
                vrijblijvend en onder voorbehoud van acceptatie.
                <br />
                3.2 Berekeningen zijn indicatief en geven geen rechten.
                <br />
                3.3 Adviezen zijn momentopnames gebaseerd op geldende wet- en
                regelgeving.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 4: Communicatie
                </span>
                <br />
                4.1 Digitale berichten worden pas geacht ontvangen te zijn na
                bevestiging door AYA.
                <br />
                4.2 Algemene informatie is vrijblijvend en geen persoonlijk advies
                tenzij expliciet aangegeven.
                <br />
                4.3 AYA mag uitgaan van het laatst bekende adres van
                Opdrachtgever.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 5: Inschakeling derden
                </span>
                <br />
                5.1 AYA mag derden inschakelen bij uitvoering van de opdracht.
                <br />
                5.2 AYA is niet aansprakelijk voor tekortkomingen van externe
                adviseurs.
                <br />
                5.3 AYA is verantwoordelijk voor door haar ingeschakelde derden
                zoals uitzendkrachten.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 6: Honorarium en betaling
                </span>
                <br />
                6.1 Het honorarium kan zijn inbegrepen in provisie of afzonderlijk
                worden overeengekomen.
                <br />
                6.2 Belastingen en heffingen worden doorberekend.
                <br />
                6.3 Facturen dienen binnen 14 dagen te worden voldaan.
                <br />
                6.4 Niet-tijdige betaling kan gevolgen hebben voor dekking van
                producten.
                <br />
                6.5 Verrekening is slechts toegestaan indien erkend of
                onherroepelijk vastgesteld.
                <br />
                6.6 Bij niet-tijdige betaling is wettelijke rente verschuldigd en
                kunnen incassokosten (15%) in rekening worden gebracht.
                <br />
                6.7 Betalingen strekken eerst tot rente en kosten.
                <br />
                6.8 AYA mag dienstverlening opschorten bij twijfel aan
                kredietwaardigheid.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 7: Informatie van Opdrachtgever
                </span>
                <br />
                7.1 Opdrachtgever verstrekt alle relevante informatie tijdig en
                volledig.
                <br />
                7.2 AYA kan haar zorgplicht slechts nakomen indien Opdrachtgever
                aan deze verplichting voldoet.
                <br />
                7.3 Bij onvoldoende informatie mag AYA uitvoering opschorten.
                <br />
                7.4 Opdrachtgever is verantwoordelijk voor juistheid en
                volledigheid van verstrekte informatie.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 8: Aansprakelijkheid
                </span>
                <br />
                8.1 Aansprakelijkheid is beperkt tot het bedrag dat wordt
                uitgekeerd onder de beroepsaansprakelijkheidsverzekering inclusief
                eigen risico.
                <br />
                8.2 Indien geen dekking bestaat, is aansprakelijkheid beperkt tot
                het in rekening gebrachte honorarium.
                <br />
                8.3 Werkzaamheden worden uitsluitend verricht ten behoeve van
                Opdrachtgever.
                <br />
                8.4 Geen aansprakelijkheid bij onjuiste of onvolledige informatie
                van Opdrachtgever.
                <br />
                8.5 Geen aansprakelijkheid voor softwarefouten tenzij verhaal
                mogelijk is op leverancier.
                <br />
                8.6 Geen aansprakelijkheid voor niet ontvangen e-mails.
                <br />
                8.7 Geen aansprakelijkheid bij niet-tijdige premiebetaling.
                <br />
                8.8 Uitsluiting geldt niet bij opzet of bewuste roekeloosheid.
                <br />
                8.9 Ontbinding pas na ingebrekestelling.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 9: Overmacht
                </span>
                <br />
                9.1 AYA is niet gehouden tot nakoming bij overmacht.
                <br />
                9.2 Onder overmacht vallen onder meer stakingen, brand,
                overheidsmaatregelen en andere onvoorziene omstandigheden.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 10: Bescherming persoonsgegevens
                </span>
                <br />
                10.1 Persoonsgegevens worden uitsluitend gebruikt voor uitvoering
                van de opdracht of wettelijke verplichtingen.
                <br />
                10.2 Op verzoek worden persoonsgegevens verwijderd uit
                mailinglijsten.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 11: Klachteninstituut
                </span>
                <br />
                11.1 AYA is aangesloten bij het Klachteninstituut Financiele
                Dienstverlening (Kifid) onder nummer 300.015259. Geschillen kunnen
                worden voorgelegd aan de Geschillencommissie Financiele
                Dienstverlening of de burgerlijke rechter. AYA conformeert zich aan
                bindend advies tot EUR 25.000.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 12: Verval van recht
                </span>
                <br />
                12.1 Klachten dienen binnen 60 dagen schriftelijk te worden
                ingediend.
                <br />
                12.2 Vorderingsrechten vervallen vijf jaar na bekendheid met het
                bestaan daarvan.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Artikel 13: Diversen
                </span>
                <br />
                13.1 Op alle overeenkomsten is Nederlands recht van toepassing.
                <br />
                13.2 Schriftelijke afspraken prevaleren boven deze voorwaarden.
                <br />
                13.3 Afwijkingen zijn slechts geldig indien schriftelijk
                overeengekomen.
                <br />
                13.4 Indien een bepaling nietig blijkt, blijven overige bepalingen
                van kracht.
                <br />
                13.5 AYA mag deze voorwaarden wijzigen en zal Opdrachtgever
                daarvan in kennis stellen.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                variant="ghost"
                className="h-11 rounded-xl font-semibold"
              >
                <Link href="/contact">Vragen? Neem contact op</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
