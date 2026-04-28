export type InsuranceItem = {
  slug: string
  title: string
  summary: string
  cta: string
  details: string
  imageSrc?: string
  imageFit?: "cover" | "contain"
}

export type InsuranceCategory = {
  title: string
  intro: string
  items: InsuranceItem[]
}

export const insuranceCategories: InsuranceCategory[] = [
  {
    title: "Wonen",
    intro:
      "Bescherming voor uw woning en bezittingen, afgestemd op hoe en waar u woont.",
    items: [
      {
        slug: "inboedelverzekering",
        title: "Inboedelverzekering",
        summary:
          "Uw meubels, apparatuur en andere eigendommen zijn beschermd bij bijvoorbeeld brand, lekkage of inbraak.",
        cta: "Bekijk inboedeldekking",
        details:
          "We stemmen de inboedelverzekering af op uw huishouden, woonvorm en de actuele waarde van uw spullen.",
        imageSrc: "/verzekeringen/inboedelverzekering/inboedelverzekering1.jpg",
      },
      {
        slug: "kostbaarhedenverzekering",
        title: "Kostbaarheden",
        summary:
          "Waardevolle bezittingen zoals sieraden, kunst en verzamelobjecten vragen vaak om extra bescherming.",
        cta: "Bescherm kostbare items",
        details:
          "Samen bepalen we welke kostbaarheden aanvullend verzekerd moeten worden en onder welke voorwaarden.",
        imageSrc: "/verzekeringen/kostbaarheden/kostbaarhedenverzekering1.jpg",
      },
      {
        slug: "opstalverzekering",
        title: "Opstalverzekering",
        summary:
          "Alles wat vastzit aan uw huis, zoals dak, keuken en leidingen, kan worden gedekt bij onverwachte schade.",
        cta: "Regel opstalzekerheid",
        details:
          "Wij vergelijken dekkingen op onder meer herbouwwaarde en eigen risico, zodat uw woning passend verzekerd is.",
        imageSrc: "/verzekeringen/opstalverzekering/opstalverzekering1.jpg",
      },
      {
        slug: "recreatiewoningverzekering",
        title: "Recreatiewoning",
        summary:
          "Ook een tweede woning verdient een passende polis, of u er nu zelf verblijft of (deels) verhuurt.",
        cta: "Verzeker uw tweede woning",
        details:
          "We kijken naar risico's zoals leegstand en verhuur en adviseren de juiste opstal- en inboedeloplossing.",
        imageSrc: "/verzekeringen/recreatiewoning/recreatiewoningverzekering1.jpg",
      },
      {
        slug: "studentenwoningverzekering",
        title: "Studentenwoning",
        summary:
          "Gaat u of uw kind op kamers? Dan is het slim om direct de basisverzekeringen goed te regelen.",
        cta: "Start goed verzekerd",
        details:
          "Wij adviseren over praktische studentendekkingen, zoals inboedel en aansprakelijkheid.",
        imageSrc: "/verzekeringen/studentenwoning/studentenwoningverzekering1.jpg",
      },
    ],
  },
  {
    title: "Vervoer",
    intro:
      "Van auto tot e-bike: wij helpen u verzekerd de weg op, met dekking die past bij gebruik en budget.",
    items: [
      {
        slug: "autoverzekering",
        title: "Autoverzekering",
        summary:
          "Wij helpen u kiezen tussen WA, beperkt casco of allrisk, passend bij uw auto en gebruik.",
        cta: "Verzeker uw auto",
        details:
          "Samen vergelijken we premie, voorwaarden en aanvullende opties zodat uw auto goed en scherp verzekerd is.",
        imageSrc: "/verzekeringen/autoverzekering/autoverzekering1.jpg",
      },
      {
        slug: "elektrische-autoverzekering",
        title: "Elektrische auto",
        summary:
          "Een elektrische auto vraagt soms om andere aandachtspunten in dekking en schadeherstel.",
        cta: "Elektrische auto verzekeren",
        details:
          "Wij adviseren over passende dekking voor accu, laadkabels en vervangend vervoer bij pech of schade.",
        imageSrc: "/verzekeringen/elektrischeauto/elektrischeautoverzekering1.jpg",
      },
      {
        slug: "bromfiets-scooterverzekering",
        title: "(Brom)fiets- en scooterverzekering",
        summary:
          "Verplicht verzekerd op weg met een dekking die past bij uw voertuig, gebruik en omgeving.",
        cta: "Passend verzekerd",
        details:
          "We helpen u met de juiste balans tussen premie, diefstaldekking en aansprakelijkheid.",
        imageSrc: "/verzekeringen/fiets-scooterverzekering/scooterverzekering1.webp",
      },
      {
        slug: "motorverzekering",
        title: "Motorverzekering",
        summary:
          "Voor ontspannen motorrijden met een dekking die aansluit op uw rijstijl en motorwaarde.",
        cta: "Motorverzekering op maat",
        details:
          "Wij vergelijken motorverzekeringen op voorwaarden, seizoensgebruik en eventuele accessoires.",
        imageSrc: "/verzekeringen/motorverzekering/motorverzekering1.jpg",
      },
      {
        slug: "pechhulpverzekering",
        title: "Pechhulpverzekering",
        summary:
          "Met pechhulp bent u voorbereid bij stilstand onderweg, in Nederland en eventueel in het buitenland.",
        cta: "Pechhulp goed geregeld",
        details:
          "Samen bekijken we welke pechhulpdekking past bij uw kilometrage, reisgedrag en voertuigtype.",
        imageSrc: "/verzekeringen/pechhulpverzekering/pechhulpverzekering1.jpg",
      },
      {
        slug: "caravanverzekering",
        title: "Caravanverzekering",
        summary:
          "Bescherm uw caravan tegen schade, diefstal en onverwachte kosten tijdens vakantie en stalling.",
        cta: "Caravan passend verzekerd",
        details:
          "Wij adviseren over dekking voor nieuwwaarde, inventaris en hulpverlening onderweg.",
        imageSrc: "/verzekeringen/caravanverzekering/caravanverzekering1.webp",
      },
      {
        slug: "camperverzekering",
        title: "Camperverzekering",
        summary:
          "Uw camper goed verzekerd voor onderweg, op de camping en tijdens langere reizen.",
        cta: "Verzeker uw camper",
        details:
          "We helpen u met een polis die aansluit op waarde, gebruiksperiode en aanvullende wensen.",
        imageSrc: "/verzekeringen/camperverzekering/camperverzekering1.jpg",
      },
      {
        slug: "bootverzekering",
        title: "Bootverzekering",
        summary:
          "Een passende verzekering voor uw boot, inclusief bescherming op het water en in de haven.",
        cta: "Goed verzekerd aan boord",
        details:
          "Wij vergelijken bootverzekeringen op aansprakelijkheid, cascodekking en vaargebied.",
        imageSrc: "/verzekeringen/bootverzekering/bootverzekering1.jpg",
      },
    ],
  },
  {
    title: "Persoonlijk",
    intro:
      "Financiele rust voor uzelf en uw gezin, met verzekeringen voor gezondheid, aansprakelijkheid en later.",
    items: [
      {
        slug: "aansprakelijkheidsverzekering",
        title: "Aansprakelijkheid",
        summary:
          "Een klein ongeluk kan leiden tot hoge kosten. Met deze verzekering bent u beter beschermd tegen schadeclaims.",
        cta: "Lees over aansprakelijkheid",
        details:
          "Wij kiezen samen een dekking die past bij uw gezin, woonsituatie en dagelijkse risico's.",
        imageSrc: "/verzekeringen/aansprakelijkheid/aansprekelijkheidsverzekering1.jpg",
      },
      {
        slug: "reis-annuleringsverzekering",
        title: "Reis-/annuleringsverzekering",
        summary:
          "Ga met meer zekerheid op pad wanneer een reis anders loopt, vertraagt of onverwacht geannuleerd moet worden.",
        cta: "Check reisdekking",
        details:
          "Wij adviseren welke combinatie van reis- en annuleringsdekking het beste past bij uw reisgedrag.",
        imageSrc: "/verzekeringen/reisannuleringverzekering/reisannuleringsverzekering1.jpg",
      },
      {
        slug: "zorgverzekering",
        title: "Zorgverzekering",
        summary:
          "Wij helpen u jaarlijks met een zorgverzekering die past bij uw zorgbehoefte en wensen.",
        cta: "Vergelijk zorgopties",
        details:
          "We nemen basispolis, aanvullende dekkingen en eventuele zorgkosten van volgend jaar met u door.",
        imageSrc: "/verzekeringen/zorgverzekering/zorgverzekering1.jpg",
      },
      {
        slug: "ongevallenverzekering",
        title: "Ongevallenverzekering",
        summary:
          "Een ongeval kan blijvende gevolgen hebben. Deze verzekering biedt een financieel vangnet wanneer dat nodig is.",
        cta: "Bekijk ongevalsbescherming",
        details:
          "Wij leggen uit wanneer een ongevallenverzekering waardevol is en welke uitkeringen u kunt verwachten.",
        imageSrc: "/verzekeringen/ongevallenverzekering/ongevallenverzekering1.png",
      },
      {
        slug: "uitvaartverzekering",
        title: "Uitvaartverzekering",
        summary:
          "Met een passende uitvaartverzekering voorkomt u dat nabestaanden onverwachte kosten moeten dragen.",
        cta: "Regel rust voor later",
        details:
          "We adviseren een uitvaartoplossing die past bij uw wensen, gezinssituatie en beschikbare budget.",
        imageSrc: "/verzekeringen/uitvaartverzekering/uitvaartverzekering1.jpg",
      },
    ],
  },
]

export const insuranceItems = insuranceCategories.flatMap((category) => category.items)

export function getInsuranceBySlug(slug: string) {
  return insuranceItems.find((item) => item.slug === slug)
}
