import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react"

import { FadeIn } from "@/components/fade-in"
import { PhotoPlaceholder } from "@/components/insurance/photo-placeholder"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { getInsuranceBySlug, insuranceItems } from "@/lib/insurance-catalog"

type Props = {
  params: Promise<{ slug: string }>
}

type DetailContent = {
  heading: string
  paragraphs: string[]
  attentionPoints: string[]
  faqItems: Array<{ question: string; answer: string }>
}

export async function generateStaticParams() {
  return insuranceItems.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = getInsuranceBySlug(slug)

  if (!item) {
    return { title: "Verzekering niet gevonden" }
  }

  return {
    title: item.title,
    description: item.summary,
  }
}

export default async function VerzekeringDetailPage({ params }: Props) {
  const { slug } = await params
  const item = getInsuranceBySlug(slug)

  if (!item) {
    notFound()
  }

  const contentBySlug: Record<string, DetailContent> = {
    inboedelverzekering: {
      heading: "Klopt uw dekking nog?",
      paragraphs: [
        "Een inboedelverzekering heeft bijna iedereen, maar de dekking groeit niet altijd automatisch mee met uw situatie. Bij schade, brand of diefstal wilt u zeker weten dat u niet voor verrassingen komt te staan.",
        "Daarom is het verstandig om jaarlijks te controleren of het verzekerde bedrag nog klopt. Denk bijvoorbeeld aan de vraag of uw vloer onder inboedel of opstal valt, en of waardevolle bezittingen zoals sieraden, elektronica, kunst, antiek of contant geld voldoende zijn meeverzekerd.",
        "Wij helpen u met een inboedelverzekering op maat. U bent welkom om langs te komen, maar u kunt ons uiteraard ook gewoon bellen voor een snelle check van uw huidige polis.",
      ],
      attentionPoints: [
        "Klopt het verzekerd bedrag nog met de waarde van uw inboedel?",
        "Vallen vloer en vaste afwerking onder inboedel of opstal?",
        "Zijn kostbaarheden zoals sieraden en elektronica voldoende meeverzekerd?",
        "Past uw dekking nog bij verbouwingen of verhuizing?",
      ],
      faqItems: [
        {
          question: "Hoe vaak moet ik mijn inboedelverzekering checken?",
          answer:
            "Minimaal eens per jaar of na grote veranderingen, zoals een verhuizing, verbouwing of flinke aanschaf.",
        },
        {
          question: "Is alles in huis automatisch meeverzekerd?",
          answer:
            "Niet altijd. Voor specifieke waardevolle bezittingen gelden vaak aparte limieten of aanvullende modules.",
        },
        {
          question: "Wat gebeurt er als ik onderverzekerd ben?",
          answer:
            "Bij onderverzekering kan een schade-uitkering lager uitvallen dan de werkelijke schade. Daarom controleren we samen periodiek uw dekking.",
        },
      ],
    },
    kostbaarhedenverzekering: {
      heading: "Kostbaarheden binnen en buiten goed beschermd",
      paragraphs: [
        "Waardevolle bezittingen zoals sieraden, kunst, antiek, horloges of bijzondere verzamelingen vragen vaak om meer dan alleen een standaard inboedeldekking. Bij schade of diefstal blijken de limieten in een basispolis regelmatig te laag.",
        "Daarom is het slim om uw kostbaarheden overzichtelijk in kaart te brengen. Met een actuele lijst en duidelijke foto's is direct zichtbaar wat u bezit en welke waarde beschermd moet worden. Op basis daarvan kijken wij of een aanvullende kostbaarhedenverzekering zinvol is.",
        "In veel gevallen kunt u met zo'n verzekering een ruimere dekking krijgen voor schade en diefstal, en soms ook voor verlies buitenshuis. Wanneer nodig regelen we samen met u een taxatie, zodat de polis blijft aansluiten op de actuele waarde.",
      ],
      attentionPoints: [
        "Welke kostbare bezittingen wilt u apart vastleggen op de polis?",
        "Zijn schade, diefstal en eventueel verlies buitenshuis goed gedekt?",
        "Klopt de actuele waarde nog, bijvoorbeeld bij sieraden of kunst?",
        "Is een taxatie nodig om onderverzekering te voorkomen?",
      ],
      faqItems: [
        {
          question: "Is een inboedelverzekering genoeg voor kostbaarheden?",
          answer:
            "Vaak niet. Voor kostbare items gelden meestal maximumvergoedingen. Een aparte kostbaarhedenverzekering biedt doorgaans ruimere dekking.",
        },
        {
          question: "Moet ik mijn bezittingen laten taxeren?",
          answer:
            "Dat kan verstandig zijn bij sieraden, kunst of antiek. Een taxatie helpt om de juiste waarde op de polis te zetten.",
        },
        {
          question: "Zijn spullen buitenshuis ook mee te verzekeren?",
          answer:
            "Ja, afhankelijk van de polis kunnen bepaalde kostbaarheden ook buiten huis tegen diefstal of verlies worden meeverzekerd.",
        },
      ],
    },
    opstalverzekering: {
      heading: "Is uw woning nog goed verzekerd?",
      paragraphs: [
        "Een opstalverzekering beschermt de vaste onderdelen van uw woning tegen schade, bijvoorbeeld door brand, storm, blikseminslag of hevige neerslag. Denk aan dak, muren, leidingen en vaak ook vaste onderdelen in en om het huis.",
        "Bij grote schade moet herstel of herbouw financieel haalbaar blijven. Daarom is het belangrijk dat de gekozen dekking en de herbouwwaarde nog aansluiten op uw huidige woning en situatie.",
        "Heeft u verbouwd of aanpassingen gedaan? Dan kan de waarde van uw woning zijn veranderd. Wij controleren graag of uw opstalverzekering nog klopt en waar nodig geactualiseerd moet worden.",
      ],
      attentionPoints: [
        "Voldoet de dekking nog bij verbouwing of uitbreiding van de woning?",
        "Is de herbouwwaarde nog actueel en passend voor uw huis?",
        "Zijn vaste onderdelen zoals keuken, badkamer en schuur goed meegenomen?",
        "Sluit de polis aan op risico's zoals storm, brand en waterschade?",
      ],
      faqItems: [
        {
          question: "Is een opstalverzekering verplicht?",
          answer:
            "Bij een koopwoning met hypotheek is een opstalverzekering meestal verplicht vanuit de geldverstrekker.",
        },
        {
          question: "Wat valt onder de opstalverzekering?",
          answer:
            "In het algemeen de vaste delen van de woning, zoals dak, muren, leidingen en vaak ook vaste onderdelen in de tuin.",
        },
        {
          question: "Waarom is herbouwwaarde zo belangrijk?",
          answer:
            "De herbouwwaarde bepaalt of u na grote schade genoeg vergoeding krijgt om de woning te herstellen of opnieuw op te bouwen.",
        },
      ],
    },
    recreatiewoningverzekering: {
      heading: "Zorgeloos genieten van uw tweede woning",
      paragraphs: [
        "Een recreatiewoning vraagt om een eigen verzekeringsaanpak. Of het nu een chalet in Nederland is of een woning in het buitenland: met de juiste dekking voorkomt u vervelende verrassingen bij schade.",
        "Bij het kiezen van een passende polis kijken we onder meer naar bouwtype, gebruik en eventuele verhuur. Deze factoren hebben vaak direct invloed op premie, voorwaarden en de dekking die echt nodig is.",
        "Heeft u een woning buiten Nederland? Dan is vaak een gespecialiseerde oplossing nodig. Wij helpen u stap voor stap met een verzekering die aansluit op locatie, gebruik en risico's, zodat u met een gerust gevoel kunt genieten.",
      ],
      attentionPoints: [
        "Wordt de woning alleen door u gebruikt of ook verhuurd?",
        "Past de dekking bij het type woning (bijvoorbeeld houtbouw of steenbouw)?",
        "Gaat het om een recreatiewoning in Nederland of in het buitenland?",
        "Zijn aanvullende verzekeringen zoals rechtsbijstand of reisdekking wenselijk?",
      ],
      faqItems: [
        {
          question: "Kan ik mijn recreatiewoning ook verzekeren als ik verhuur?",
          answer:
            "Ja, maar verhuur moet wel expliciet op de polis passen. Dat heeft invloed op voorwaarden en premie.",
        },
        {
          question: "Is er verschil tussen houtbouw en steenbouw?",
          answer:
            "Ja, bouwtype heeft vaak invloed op risico-inschatting en daarmee op de premie en dekking.",
        },
        {
          question: "Heb ik in het buitenland een andere verzekering nodig?",
          answer:
            "Vaak wel. Voor buitenlandse woningen gelden meestal specifieke polissen en soms gespecialiseerde verzekeraars.",
        },
      ],
    },
    studentenwoningverzekering: {
      heading: "Op kamers? Regel uw spullen goed",
      paragraphs: [
        "De start van het studentenleven is druk genoeg. Juist daarom is het slim om meteen te kijken naar een passende verzekering voor uw inboedel, ook als veel spullen tweedehands of gekregen zijn.",
        "Losse items lijken soms weinig waard, maar samen loopt het totaalbedrag snel op. Bij inbraak, waterschade of brand is het prettig als u niet alles zelf hoeft te betalen.",
        "Wij helpen u met een studentenoplossing die past bij uw woonvorm en budget. Zo bent u voor een beperkt maandbedrag goed voorbereid als er iets misgaat.",
      ],
      attentionPoints: [
        "Zijn uw spullen verzekerd bij brand, waterschade en inbraak?",
        "Is de dekking passend voor kamerbewoning of gedeelde woning?",
        "Staat de verzekering op uw eigen naam en adresgegevens?",
        "Is een combinatie met aansprakelijkheid verstandig in uw situatie?",
      ],
      faqItems: [
        {
          question: "Is een inboedelverzekering voor studenten duur?",
          answer:
            "Meestal niet. Voor een relatief laag maandbedrag kunt u al een goede basisdekking regelen.",
        },
        {
          question: "Zijn tweedehands spullen ook verzekerd?",
          answer:
            "Ja, ook tweedehands inboedel kan worden vergoed bij gedekte schade, afhankelijk van de polisvoorwaarden.",
        },
        {
          question: "Is een studentenverzekering anders dan een normale polis?",
          answer:
            "Sommige verzekeraars bieden studentvarianten met voorwaarden die beter aansluiten op kamerbewoning en gedeelde adressen.",
        },
      ],
    },
    autoverzekering: {
      heading: "Niet alleen premie, maar ook zekerheid",
      paragraphs: [
        "Iedere autobezitter in Nederland moet minimaal WA verzekerd zijn. Maar tussen WA, WA beperkt casco en allrisk zitten grote verschillen in bescherming. De laagste premie lijkt aantrekkelijk, alleen zegt die weinig over wat u bij schade echt vergoed krijgt.",
        "Online vergelijken op prijs is snel, maar de voorwaarden bepalen uiteindelijk of een polis bij u past. Denk aan vervangend vervoer, nieuwwaarderegeling, ruitschade en de hoogte van het eigen risico.",
        "Wij vergelijken voor u niet alleen op premie, maar ook op kwaliteit van dekking. Zo kiest u een autoverzekering die vandaag past en die we later opnieuw kunnen toetsen bij bijvoorbeeld een nieuwe auto, verhuizing of gewijzigde premie.",
      ],
      attentionPoints: [
        "Welke dekking past bij leeftijd en waarde van uw auto?",
        "Zijn eigen risico en schadevoorwaarden in balans met de premie?",
        "Zijn aanvullende dekkingen echt nodig in uw situatie?",
        "Is uw huidige polis nog scherp na wijziging van auto of woonplaats?",
      ],
      faqItems: [
        {
          question: "Is de goedkoopste autoverzekering vaak de beste keuze?",
          answer:
            "Niet per se. Een lagere premie kan gepaard gaan met beperktere dekking of strengere voorwaarden.",
        },
        {
          question: "Wanneer is allrisk interessant?",
          answer:
            "Vaak bij nieuwere of waardevolle auto's, omdat schade aan uw eigen auto dan ook wordt vergoed.",
        },
        {
          question: "Kijken jullie ook na of overstappen loont?",
          answer:
            "Ja, we controleren periodiek of u elders beter uit bent op prijs en voorwaarden.",
        },
      ],
    },
    "elektrische-autoverzekering": {
      heading: "Een verzekering die past bij elektrisch rijden",
      paragraphs: [
        "Elektrisch rijden verandert veel: lagere gebruikskosten, een andere techniek en vaak een hogere aanschafwaarde. Juist daarom is het belangrijk dat uw verzekering past bij dit type voertuig.",
        "Bij elektrische auto's spelen zaken zoals accuwaarde, laadkabels en herstelkosten vaak een grotere rol dan bij brandstofauto's. Dat ziet u terug in premieverschillen en voorwaarden tussen verzekeraars.",
        "Wij helpen u het verschil te maken tussen wat goedkoop lijkt en wat daadwerkelijk passend is. Zo kiest u een dekking die aansluit op uw auto, rijgedrag en budget.",
      ],
      attentionPoints: [
        "Is de accu voldoende meeverzekerd in de gekozen dekking?",
        "Zijn laadkabels, accessoires en pechhulp goed geregeld?",
        "Sluit de polis aan op volledig elektrisch of hybride gebruik?",
        "Is de premie in verhouding met de actuele waarde van de auto?",
      ],
      faqItems: [
        {
          question: "Is een elektrische auto altijd duurder om te verzekeren?",
          answer:
            "Dat hoeft niet altijd, maar door hogere herstel- en onderdelenkosten ligt de premie vaak wel hoger.",
        },
        {
          question: "Wordt de accu altijd volledig vergoed?",
          answer:
            "Dat verschilt per polis. Wij controleren of de accudekking echt aansluit op uw situatie.",
        },
        {
          question: "Kan ik voor hybride en volledig elektrisch dezelfde polis kiezen?",
          answer:
            "Niet altijd. Verzekeraars maken soms onderscheid in voorwaarden en premie.",
        },
      ],
    },
    "bromfiets-scooterverzekering": {
      heading: "Veilig onderweg met de juiste dekking",
      paragraphs: [
        "Voor bromfietsen en scooters is een WA-verzekering verplicht, maar alleen WA is vaak beperkt. Zeker bij diefstal of schade aan uw eigen voertuig kan een ruimere dekking veel verschil maken.",
        "Omdat scooters en bromfietsen relatief diefstalgevoelig zijn, loont het om verder te kijken dan alleen de laagste premie. Voorwaarden rond sloten, stallingsplek en uitkering bepalen mede de kwaliteit van de polis.",
        "Wij adviseren u over een passende combinatie van dekking en preventie. Zo rijdt en parkeert u met meer rust, ook als de scooter intensief wordt gebruikt.",
      ],
      attentionPoints: [
        "Is alleen WA voldoende of is casco/allrisk verstandiger?",
        "Voldoet u aan diefstalvoorwaarden zoals type slot en stalling?",
        "Past de verzekering bij leeftijd van bestuurder en gebruik?",
        "Is de polis praktisch als meerdere gezinsleden rijden?",
      ],
      faqItems: [
        {
          question: "Is een bromfiets- of scooterverzekering verplicht?",
          answer:
            "Ja, minimaal WA. Zonder WA-dekking mag u niet de openbare weg op.",
        },
        {
          question: "Waarom kiezen veel mensen voor meer dan WA?",
          answer:
            "Omdat WA geen schade aan uw eigen scooter of bromfiets vergoedt, bijvoorbeeld bij diefstal.",
        },
        {
          question: "Kan ik als minderjarige ook een verzekering regelen?",
          answer:
            "Dat kan, vaak samen met ouder/verzorger. We adviseren wat in uw situatie het meest praktisch is.",
        },
      ],
    },
    motorverzekering: {
      heading: "Motorplezier met dekking op maat",
      paragraphs: [
        "Een motor is voor veel rijders meer dan vervoer. Juist daarom wilt u een verzekering die past bij hoe vaak, wanneer en waarvoor u rijdt.",
        "Naast de verplichte WA kunt u kiezen voor uitgebreidere dekking bij schade of diefstal van uw eigen motor. Ook zaken zoals accessoires en motorkleding kunnen relevant zijn.",
        "Rijdt u vooral in het seizoen? Dan kan een specifieke seizoensaanpak gunstig zijn. Wij helpen u met een polis die aansluit op gebruik, waarde en gewenste zekerheid.",
      ],
      attentionPoints: [
        "Rijdt u jaarrond of alleen in het seizoen?",
        "Moeten accessoires en motorkleding worden meeverzekerd?",
        "Past de gekozen dekking bij de waarde van uw motor?",
        "Zijn eigen risico en premie goed in evenwicht?",
      ],
      faqItems: [
        {
          question: "Kan ik premie besparen als ik 's winters niet rijd?",
          answer:
            "Bij sommige verzekeraars kan dat met een seizoensgerichte dekking. Wij kijken wat mogelijk is.",
        },
        {
          question: "Is motorkleding standaard meeverzekerd?",
          answer:
            "Niet altijd. Dit hangt af van polis en aanvullende modules.",
        },
        {
          question: "Wanneer is allrisk interessant bij een motor?",
          answer:
            "Vooral bij nieuwere of hogere waarden, omdat schade aan de eigen motor dan ruimer kan zijn gedekt.",
        },
      ],
    },
    pechhulpverzekering: {
      heading: "Snel geholpen als u stilstaat",
      paragraphs: [
        "Pech komt nooit gelegen. Met een passende pechhulpdekking voorkomt u lange wachttijden en onzekerheid langs de weg.",
        "U kunt pechhulp op verschillende manieren regelen: als losse verzekering, als aanvulling op uw autoverzekering of via reisdekking voor het buitenland. Welke optie slim is, hangt af van hoe en waar u rijdt.",
        "Wij helpen u de juiste vorm te kiezen, zodat u niet te veel betaalt en wel de hulp krijgt die u echt nodig heeft.",
      ],
      attentionPoints: [
        "Wilt u hulp alleen in Nederland of ook in het buitenland?",
        "Moet pechhulp in de eigen woonplaats ook meeverzekerd zijn?",
        "Past losse pechhulp of een aanvullende dekking beter?",
        "Gebruikt u de auto vooral dagelijks of vooral voor vakanties?",
      ],
      faqItems: [
        {
          question: "Heb ik pechhulp nodig als ik al een autoverzekering heb?",
          answer:
            "Dat hangt van uw polis af. Niet elke autoverzekering bevat standaard uitgebreide pechhulp.",
        },
        {
          question: "Is pechhulp in het buitenland automatisch meeverzekerd?",
          answer:
            "Vaak niet automatisch. Daarvoor is meestal een aparte of aanvullende keuze nodig.",
        },
        {
          question: "Kan ik pechhulp ook tijdelijk regelen?",
          answer:
            "In bepaalde situaties wel, bijvoorbeeld voor specifieke reizen. We bekijken wat het beste past.",
        },
      ],
    },
    caravanverzekering: {
      heading: "Met vertrouwen op reis met uw caravan",
      paragraphs: [
        "Een caravan geeft vrijheid, maar schade of diefstal kan hoge kosten met zich meebrengen. Een caravanverzekering is niet verplicht, maar in de praktijk vaak wel verstandig.",
        "Schade die u met de caravan aan anderen veroorzaakt, kan onder bepaalde voorwaarden via bestaande aansprakelijkheidsdekkingen lopen. Schade aan de caravan zelf vraagt meestal om een aparte verzekering.",
        "Wij vergelijken verzekeraars op belangrijke punten zoals storm- en hagelschade, winterstalling en waarderegelingen. Zo kiest u een polis die past bij caravan, gebruik en reisplannen.",
      ],
      attentionPoints: [
        "Wat is verzekerd bij schade aan de caravan zelf?",
        "Zijn storm, hagel en stalling duidelijk meegenomen in de dekking?",
        "Past de waarderegeling bij leeftijd en type caravan?",
        "Zijn aanvullende opties zoals inboedel of hulpverlening gewenst?",
      ],
      faqItems: [
        {
          question: "Is een caravanverzekering verplicht?",
          answer:
            "Nee, maar voor schade aan de caravan zelf is een aparte verzekering vaak wel belangrijk.",
        },
        {
          question: "Wordt schade tijdens stalling ook vergoed?",
          answer:
            "Dat verschilt per polis. We controleren dit expliciet bij het vergelijken.",
        },
        {
          question: "Waar let ik op bij oudere caravans?",
          answer:
            "Vooral op dagwaarde, uitkeringsregels en beperkingen bij specifieke schades.",
        },
      ],
    },
    camperverzekering: {
      heading: "Goed verzekerd op pad met uw camper",
      paragraphs: [
        "Met een camper wilt u vooral genieten van vrijheid onderweg. Een passende camperverzekering zorgt ervoor dat schade, diefstal en onverwachte kosten geen spelbreker worden.",
        "De beste keuze hangt af van uw camper, gebruiksperiode en extra wensen. Rijdt u seizoensmatig, heeft u een nieuwe of gebruikte camper, en wilt u inboedel of pechhulp meenemen? Dat maakt allemaal verschil.",
        "Wij vergelijken meerdere verzekeraars op premie en voorwaarden, zodat u een oplossing krijgt die zowel praktisch als financieel goed aansluit.",
      ],
      attentionPoints: [
        "Is de dekking afgestemd op nieuw of gebruikt voertuig?",
        "Wilt u inboedel, accessoires of pechhulp meeverzekeren?",
        "Rijdt u het hele jaar of vooral in vakantieseizoen?",
        "Zijn buitenlandgebruik en hulpverlening goed geregeld?",
      ],
      faqItems: [
        {
          question: "Is een camperverzekering vergelijkbaar met een autoverzekering?",
          answer:
            "In basis wel, maar er zijn vaak specifieke campervoorwaarden en aanvullende keuzes.",
        },
        {
          question: "Kan ik mijn camperinboedel meeverzekeren?",
          answer:
            "Ja, bij veel verzekeraars kan dat via aanvullende modules.",
        },
        {
          question: "Wanneer is pechhulp bij een camper extra belangrijk?",
          answer:
            "Vooral bij buitenlandse reizen of langere ritten, waar herstel en transport complexer kunnen zijn.",
        },
      ],
    },
    bootverzekering: {
      heading: "Zeker het water op met passende bootdekking",
      paragraphs: [
        "Of u nu vaart met een sloep, motorboot of zeiljacht: een boot vertegenwoordigt vaak flinke waarde. Dan is het belangrijk dat aansprakelijkheid en schade goed geregeld zijn.",
        "Niet elk vaartuig valt automatisch onder een particuliere aansprakelijkheidsverzekering. In veel gevallen is een aparte bootverzekering daarom verstandig of zelfs noodzakelijk.",
        "Wij helpen u met een passende combinatie van WA en eventuele cascodekking, afgestemd op type boot, vaargebied en gebruik.",
      ],
      attentionPoints: [
        "Is WA-dekking voldoende of is casco wenselijk?",
        "Past de polis bij type boot, motorvermogen en vaargebied?",
        "Zijn diefstal en schade tijdens stalling/haven goed geregeld?",
        "Kloppen eigen risico en uitkeringsregels met uw verwachtingen?",
      ],
      faqItems: [
        {
          question: "Heb ik altijd een aparte bootverzekering nodig?",
          answer:
            "Dat hangt af van het vaartuig en uw bestaande verzekeringen. Vaak is een aparte polis wel verstandig.",
        },
        {
          question: "Wat is het verschil tussen WA en casco bij boten?",
          answer:
            "WA dekt schade aan anderen, casco kan ook schade aan uw eigen boot vergoeden.",
        },
        {
          question: "Is het vaargebied van invloed op de verzekering?",
          answer:
            "Ja, varen op binnenwater of groter vaargebied kan invloed hebben op voorwaarden en premie.",
        },
      ],
    },
    aansprakelijkheidsverzekering: {
      heading: "Kleine premie, grote bescherming",
      paragraphs: [
        "Een aansprakelijkheidsverzekering is niet wettelijk verplicht, maar in de praktijk wel een van de belangrijkste basisverzekeringen. Een klein ongeluk kan namelijk onverwacht hoge kosten veroorzaken.",
        "Denk aan schade bij iemand anders thuis, of letselschade waarbij langdurige kosten ontstaan. Met een goede aansprakelijkheidsdekking voorkomt u dat zulke claims direct op uw eigen rekening komen.",
        "Wij helpen u bepalen welke dekking past bij uw gezinssituatie. Vaak is deze verzekering slim te combineren met andere polissen in een pakket, wat extra overzicht en soms premievoordeel oplevert.",
      ],
      attentionPoints: [
        "Is de verzekerde som hoog genoeg voor uw gezinssituatie?",
        "Zijn alle gezinsleden op dezelfde polis meeverzekerd?",
        "Zijn belangrijke uitsluitingen en eigen risico's duidelijk?",
        "Loont combineren met andere particuliere verzekeringen?",
      ],
      faqItems: [
        {
          question: "Is een aansprakelijkheidsverzekering verplicht in Nederland?",
          answer:
            "Nee, maar wel sterk aan te raden omdat schadeclaims financieel flink kunnen oplopen.",
        },
        {
          question: "Zijn mijn kinderen ook meeverzekerd?",
          answer:
            "Bij gezinsdekking meestal wel. We controleren altijd of uw gezinssamenstelling correct op de polis staat.",
        },
        {
          question: "Wat gebeurt er bij letselschade aan een ander?",
          answer:
            "Bij gedekte aansprakelijkheid kan de verzekering de schadevergoeding oppakken binnen de polisgrenzen.",
        },
      ],
    },
    "reis-annuleringsverzekering": {
      heading: "Zeker op reis, ook als plannen veranderen",
      paragraphs: [
        "Een vakantie boekt u voor ontspanning, maar onderweg kan altijd iets onverwachts gebeuren. Met een passende reisverzekering bent u beter voorbereid op schade, medische kosten en hulpverlening.",
        "Daarnaast kan een annuleringsverzekering financieel veel schelen wanneer een reis niet doorgaat of voortijdig moet worden afgebroken. Vooral bij duurdere boekingen geeft dat rust.",
        "Wij kijken met u naar de juiste combinatie: kortlopend of doorlopend, met of zonder annulering. Zo kiest u niet alleen op prijs, maar vooral op voorwaarden die passen bij hoe vaak en waar u reist.",
      ],
      attentionPoints: [
        "Reist u incidenteel of meerdere keren per jaar?",
        "Wilt u alleen reisdekking of ook annuleringsdekking?",
        "Zijn medische kosten in het buitenland voldoende aangevuld?",
        "Passen de voorwaarden bij uw type reizen en boekingen?",
      ],
      faqItems: [
        {
          question: "Wanneer is een doorlopende reisverzekering voordeliger?",
          answer:
            "Vaak zodra u meerdere keren per jaar op reis gaat of regelmatig weekendjes weg plant.",
        },
        {
          question: "Is annuleringsverzekering altijd nodig?",
          answer:
            "Niet altijd, maar bij hogere reissommen of vooraf geboekte onderdelen is het vaak verstandig.",
        },
        {
          question: "Worden medische kosten niet al door zorgverzekering betaald?",
          answer:
            "Gedeeltelijk. Een reisverzekering kan verschillen in vergoedingen in het buitenland aanvullen.",
        },
      ],
    },
    zorgverzekering: {
      heading: "Kies een zorgverzekering die echt bij u past",
      paragraphs: [
        "Iedereen heeft andere zorgbehoeften. Daarom is de beste zorgverzekering niet automatisch de goedkoopste, maar de polis die aansluit op uw persoonlijke situatie en verwachtingen.",
        "Wij helpen u overzicht te krijgen in premie, vrije zorgkeuze, aanvullende modules en voorwaarden. Zo voorkomt u dat u te veel betaalt of juist essentiële dekking mist.",
        "Aan het einde van het jaar bekijken we samen of overstappen verstandig is. Zo blijft uw zorgverzekering actueel, betaalbaar en passend bij uw leven.",
      ],
      attentionPoints: [
        "Past de polis bij uw verwachte zorggebruik voor komend jaar?",
        "Zijn aanvullende dekkingen zinvol of juist overbodig?",
        "Is vrije zorgkeuze belangrijk voor uw behandeling?",
        "Ligt premie in balans met dekking en eigen risico?",
      ],
      faqItems: [
        {
          question: "Moet ik elk jaar van zorgverzekering wisselen?",
          answer:
            "Nee, maar jaarlijks vergelijken is wel slim om te controleren of uw polis nog past.",
        },
        {
          question: "Wanneer kan ik overstappen van zorgverzekering?",
          answer:
            "Binnen de wettelijke overstapperiode rond de jaarwisseling. We helpen u op tijd met de juiste stappen.",
        },
        {
          question: "Heeft een aanvullende verzekering altijd zin?",
          answer:
            "Niet altijd. Dat hangt af van uw zorgbehoefte en verwachte kosten.",
        },
      ],
    },
    ongevallenverzekering: {
      heading: "Financiele zekerheid bij ingrijpende ongevallen",
      paragraphs: [
        "Een ongeval kan in een paar seconden gebeuren en grote gevolgen hebben voor werk, inkomen en dagelijks leven. Met een ongevallenverzekering regelt u een financieel vangnet voor uzelf of uw gezin.",
        "Bij blijvende invaliditeit of overlijden kan een uitkering helpen bij aanpassingen in huis, extra kosten of het opvangen van inkomensverlies. Juist in een zware periode geeft dat meer ruimte.",
        "Of deze verzekering nodig is, hangt af van uw huidige situatie en buffers. Wij brengen dat overzichtelijk in kaart en adviseren alleen wat echt past.",
      ],
      attentionPoints: [
        "Kunt u de financiele impact van een zwaar ongeval zelf dragen?",
        "Is individuele of gezinsdekking voor u het meest passend?",
        "Welke uitkeringshoogte past bij uw maandlasten en verplichtingen?",
        "Sluit deze dekking logisch aan op bestaande verzekeringen?",
      ],
      faqItems: [
        {
          question: "Wanneer keert een ongevallenverzekering uit?",
          answer:
            "Bij polisgedekte situaties, meestal bij blijvende invaliditeit of overlijden door een ongeval.",
        },
        {
          question: "Is dit hetzelfde als arbeidsongeschiktheidsverzekering?",
          answer:
            "Nee. Een ongevallenverzekering heeft een ander doel en keert onder andere voorwaarden uit.",
        },
        {
          question: "Kan ik mijn gezin op een polis meeverzekeren?",
          answer:
            "Ja, er zijn gezinsoplossingen. We bekijken samen welke opzet het best aansluit.",
        },
      ],
    },
    uitvaartverzekering: {
      heading: "Vooraf regelen geeft rust voor later",
      paragraphs: [
        "Nadenken over uw uitvaart is geen eenvoudig onderwerp, maar wel waardevol. Door vooraf wensen en kosten te bespreken, geeft u nabestaanden later meer duidelijkheid en minder zorgen.",
        "Een uitvaartverzekering kan helpen om financiele druk op familie te voorkomen. Welke vorm passend is, hangt af van uw wensen, beschikbare middelen en gezinssituatie.",
        "Wij nemen dit rustig met u door, zonder haast. Zo kunt u een bewuste keuze maken die past bij wat u belangrijk vindt.",
      ],
      attentionPoints: [
        "Welke wensen heeft u voor de uitvaart en bijbehorende kosten?",
        "Is er al voldoende reserve of is aanvullende verzekering wenselijk?",
        "Past natura-, kapitaal- of combinatievorm het best bij uw voorkeur?",
        "Zijn uw keuzes goed vastgelegd voor nabestaanden?",
      ],
      faqItems: [
        {
          question: "Ben ik verplicht een uitvaartverzekering af te sluiten?",
          answer:
            "Nee, dat is niet verplicht. Het is wel een manier om kosten en organisatie vooraf te structureren.",
        },
        {
          question: "Kan ik mijn uitvaartwensen vooraf vastleggen?",
          answer:
            "Ja, en dat is meestal verstandig. Zo weten nabestaanden beter wat uw voorkeuren zijn.",
        },
        {
          question: "Wat als ik al spaargeld heb voor mijn uitvaart?",
          answer:
            "Dan bekijken we samen of extra dekking nog nodig is of dat uw huidige reserve voldoende is.",
        },
      ],
    },
  }

  const defaultContent: DetailContent = {
    heading: "Persoonlijk advies",
    paragraphs: [
      item.details,
      "We vergelijken aanbieders, leggen de voorwaarden helder uit en begeleiden u van orientatie tot afsluiting.",
    ],
    attentionPoints: [
      "Sluit de dekking aan op uw actuele situatie en gebruik?",
      "Zijn eigen risico en voorwaarden helder en realistisch?",
      "Voorkomt u dubbele dekking in combinatie met andere polissen?",
      "Kunt u premie verlagen zonder belangrijke bescherming te verliezen?",
    ],
    faqItems: [
      {
        question: "Kan ik eerst advies krijgen zonder direct af te sluiten?",
        answer:
          "Ja, we starten altijd met inzicht en vergelijking. Pas daarna beslist u zelf of en hoe u wilt afsluiten.",
      },
      {
        question: "Helpen jullie ook bij overstappen?",
        answer:
          "Ja, wij begeleiden het hele traject: van vergelijking en opzegtermijn tot het goed regelen van de nieuwe polis.",
      },
      {
        question: "Kan ik mijn verzekering later nog aanpassen?",
        answer:
          "In veel gevallen wel. Bij veranderingen in uw situatie kunnen we de dekking en aanvullende opties opnieuw afstemmen.",
      },
    ],
  }

  const detailContent = contentBySlug[item.slug] ?? defaultContent
  const processSteps = [
    {
      title: "Inventarisatie",
      text: "We bespreken uw situatie, wensen en bestaande verzekeringen.",
    },
    {
      title: "Vergelijking",
      text: "U krijgt een helder overzicht van dekkingen, voorwaarden en premie.",
    },
    {
      title: "Regelen",
      text: "Na uw akkoord verzorgen we de aanvraag en bewaken we de voortgang.",
    },
  ] as const

  return (
    <>
      <PageHeader eyebrow="Verzekeringen" title={item.title} description={item.summary} />

      <section className="site-section-light relative overflow-hidden border-t border-border/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="size-5" strokeWidth={1.75} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold sm:text-2xl">
                    {detailContent.heading}
                  </h2>
                  {detailContent.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}

                  <section className="mt-6 border-t border-border/70 pt-5">
                    <div className="mb-3 flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-primary" />
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                        Waar letten wij op
                      </h3>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {detailContent.attentionPoints.map((point) => (
                        <li key={point} className="leading-relaxed">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>

              <div className="space-y-6">
                <PhotoPlaceholder
                  title={item.title}
                  imageSrc={item.imageSrc}
                  imageFit={item.imageFit}
                  className="min-h-56"
                />
                <section className="border-t border-border/70 pt-5">
                  <div className="mb-3 flex items-center gap-2">
                    <FileText className="size-4 text-primary" />
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                      Veelgestelde vragen
                    </h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    {detailContent.faqItems.map((faq) => (
                      <div key={faq.question}>
                        <p className="font-medium text-foreground">{faq.question}</p>
                        <p className="mt-1 leading-relaxed text-muted-foreground">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            <section className="mt-8 border-t border-border/70 pt-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                Hoe wij werken
              </h3>

              <div className="mt-5">
                <div className="relative hidden sm:block">
                  <div className="absolute left-0 right-0 top-3 h-1 rounded-full bg-border/70" />
                  <div className="process-line-flow absolute left-0 right-0 top-3 h-1 rounded-full" />
                  <div className="relative z-10 grid grid-cols-3">
                    {processSteps.map((step, index) => (
                      <div key={step.title} className="flex flex-col items-center">
                        <div className="process-step-dot flex size-7 items-center justify-center rounded-full border-2 border-[#8cc9ff] text-xs font-semibold text-white">
                          {index + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid gap-5 sm:mt-8 sm:grid-cols-3">
                  {processSteps.map((step, index) => (
                    <div key={step.title}>
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary sm:hidden">
                        Stap {index + 1}
                      </p>
                      <p className="text-sm font-semibold text-foreground">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-xl font-semibold">
                <Link href="/contact">
                  Adviesgesprek plannen
                  <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                <Link href="/verzekeringen">
                  <ArrowLeft className="mr-1 size-4" />
                  Terug naar verzekeringen
                </Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
