// ---------------------------------------------------------------------------
// Danish copy. Same shape as content.ts; anything not set here (images, tags,
// slugs, links) is taken from the English file, so facts stay in one place.
// ---------------------------------------------------------------------------
import {
  education as educationEn,
  experience as experienceEn,
  projects as projectsEn,
  type CaseStudy,
  type EducationItem,
  type ExperienceItem,
  type Project,
} from "./content";

export const navigation = [
  { label: "Om mig", href: "/#about" },
  { label: "Erfaring", href: "/#experience" },
  { label: "Projekter", href: "/#projects" },
  { label: "Kontakt", href: "/#contact" },
];

export const hero = {
  sub: "Automation, SCADA, forudsigende vedligeholdelse, edge AI, AR og IoT: software, der kører på rigtig infrastruktur som lufthavne, fjernvarmenet, bygninger og strømbesparende enheder i felten.",
  ticker: [
    "industriel automation",
    "SCADA / CTS",
    "idriftsættelse",
    "forudsigende vedligeholdelse",
    "objektgenkendelse på edge",
    "AR til vedligeholdelse",
    "embedded & IoT",
    "digitale tvillinger",
  ],
};

export const about = {
  paragraphs: [
    "Jeg er islandsk ingeniør, bosat i København, med en baggrund i både elektroteknik og datalogi. Jeg kan lide systemer, man kan gå hen og røre ved: lufthavnsautomation, fjernvarmerør, sensorer på væggen og kameraer på Raspberry Pi'er. Det meste af mit arbejde ligger i grænsefladen mellem software og den fysiske verden.",
    "Jeg arbejder fuld tid som automationsingeniør hos EFLA Consulting Engineers, hvor jeg har været siden 2022 (deltid under min kandidat): idriftsættelsesleder på en stor automationsudvidelse i Keflavík Lufthavn, levering af SCADA/CTS i Honeywell EBI og digitale tvillinger i Autodesk Tandem. Hos Ceto Innovation, en startup fra DTU, byggede jeg et system til forudsigende vedligeholdelse af fjernvarme, som forudsagde et rigtigt rørbrud i felten.",
    "Jeg er cand.polyt. i Computer Science and Engineering fra DTU med fokus på distribuerede realtidssystemer, embedded/IoT og machine learning. I mit speciale genskabte David Domingo Hansson og jeg HoloLens-lignende AR-vejledning til vedligeholdelse på en Raspberry Pi 5 med en Hailo-8-accelerator. I fritiden: tidligere islandsk mester i cyclocross (2019) og medlem af Islands cykellandshold 2017–2019.",
  ],
  facts: [
    { label: "Base", value: "København, DK" },
    { label: "Nu", value: "Automationsingeniør hos EFLA" },
    { label: "Fra", value: "Reykjavík, IS" },
    { label: "Uddannelse", value: "B.Sc. elektro + B.Sc. datalogi (HÍ), M.Sc. CS&E (DTU)" },
    { label: "Sprog", value: "Islandsk (modersmål), engelsk (C2), dansk (B1), tysk (A2)" },
    { label: "Fritid", value: "Islandsk mester i cyclocross 2019" },
  ],
};

const experienceDa: Partial<ExperienceItem>[] = [
  {
    period: "Maj 2022 — nu",
    title: "Automationsingeniør",
    organization: "EFLA Consulting Engineers · Island",
    blurb: "Rådgivende ingeniørfirma, der leverer automation, CTS, SCADA og driftssystemer. Fuld tid, med en periode på deltid under kandidaten.",
    details: [
      "Idriftsættelsesleder på en stor udvidelse af automationsanlægget i Keflavík Lufthavn: test, dokumentation, fejlfinding, pålidelighedstjek, koordinering og overdragelse.",
      "Designede, konfigurerede og idriftsatte SCADA/CTS-løsninger i Honeywell EBI til realtidsovervågning og styring af bygningsinstallationer.",
      "Arbejdede med netværksforbundne sensorer, controllere, alarmer og BACnet/IP-integrationer i drift.",
      "Integrerede live bygnings- og sensordata i digitale tvillinger i Autodesk Tandem og koblede OT-datastrømme til 3D-modeller.",
      "Kundevendt levering: teknisk dokumentation, validering, fejlfinding og praktisk problemløsning på tværs af software og el.",
    ],
  },
  {
    period: "Forår 2026",
    title: "Instruktor",
    organization: "Danmarks Tekniske Universitet",
    blurb: "Kursus: Distributed Real-Time Systems: timing, kommunikation, samtidighed, pålidelighed og distribueret software.",
    details: ["Hjalp de studerende med deres projekter."],
  },
  {
    period: "Feb 2025 — jan 2026",
    title: "Partner & softwareingeniør",
    organization: "Ceto Innovation · København",
    blurb: "Startup fra DTU med fokus på forudsigende vedligeholdelse af fjernvarmenet.",
    details: [
      "Byggede og idriftsatte et ML-baseret system til forudsigende vedligeholdelse af fjernvarmenet.",
      "Udviklede en komplet tidsseriepipeline: indsamling, behandling, modeltræning, validering, benchmarking og idriftsættelse.",
      "Forudsagde et rigtigt rørbrud under feltafprøvningen hos FORS i Roskilde på et net på 324 km.",
      "Stod for både det tekniske arbejde og det praktiske startup-arbejde, der skulle til for at drive produktet frem.",
    ],
  },
  {
    period: "Forår 2022",
    title: "Instruktor",
    organization: "Islands Universitet",
    blurb: "Kursus: Analyse og design af digitale kredsløb: teori, digital logik og øvelser.",
    details: ["Hjalp de studerende med opgaver og projekter."],
  },
];

export const experience: ExperienceItem[] = experienceEn.map((item, i) => ({ ...item, ...experienceDa[i] }));

type ProjectDa = Partial<Omit<Project, "media" | "caseStudy">> & {
  mediaAlt?: string;
  mediaCaption?: string;
  caseStudy?: CaseStudy;
};

const projectsDa: Record<string, ProjectDa> = {
  "Predictive Maintenance for District Heating": {
    title: "Forudsigende vedligeholdelse af fjernvarme",
    summary:
      "Et ML-system, der overvåger fjernvarmenet og finder fejl, før de sker. Afprøvet i felten hos FORS i Roskilde på et net på 324 km.",
    highlights: [
      "Forudsagde et rigtigt rørbrud under feltafprøvningen. Ikke en benchmark, men et rigtigt rør.",
      "Komplet pipeline: indsamling, behandling, træning, validering, benchmarking og idriftsættelse.",
      "Bygget som beslutningsstøtte i drift, på rigtige infrastrukturdata.",
    ],
    tags: ["Python", "PyTorch", "Tidsserier", "Anomalidetektion", "Docker"],
    mediaAlt: "Overvågningskort over et fjernvarmenet, hvor hvert rør er farvet efter tilstand fra fremragende til kritisk",
    mediaCaption: "Overvågningsvisningen: hvert rørstykke i nettet, farvet efter tilstand.",
    caseStudy: {
      role: "Partner & softwareingeniør hos Ceto Innovation, en startup fra DTU · feb 2025 – jan 2026",
      sections: [
        {
          heading: "Problemet",
          body: "Et fjernvarmenet er hundredvis af kilometer nedgravede rør. Målet var et system, der overvåger nettet og udpeger de rør, der sandsynligvis går i stykker, før de gør det, så forsyningen kan handle først.",
        },
        {
          heading: "Det byggede jeg",
          body: "Et system til forudsigende vedligeholdelse baseret på machine learning og hele tidsseriepipelinen bag det.",
          points: [
            "Indsamling og behandling af nettets tidsseriedata.",
            "Modeltræning, validering og benchmarking i Python og PyTorch, bygget op om anomalidetektion.",
            "Idriftsættelse som beslutningsstøtte på rigtige infrastrukturdata.",
          ],
        },
        {
          heading: "Det skete der",
          points: [
            "Afprøvet i felten hos FORS i Roskilde på et net på 324 km.",
            "Under afprøvningen forudsagde det et rigtigt rørbrud. Ikke en benchmark, men et rigtigt rør.",
          ],
        },
        {
          heading: "Min rolle",
          body: "Både det tekniske arbejde og det praktiske startup-arbejde, der skulle til for at drive produktet frem.",
        },
      ],
    },
  },
  "Low-Power AR for On‑site Drone Maintenance": {
    title: "Strømbesparende AR til vedligeholdelse af droner",
    context: "Speciale · DTU × AR Comply",
    summary:
      "HoloLens-lignende AR-vejledning til vedligeholdelse, genskabt på en Raspberry Pi 5 med en Hailo-8-accelerator: markørbaseret lokalisering, forankrede instruktioner, genkendelse af komponenter på enheden og intelligente instruktioner offline, for ca. 200–250 € i dele i stedet for et headset til 3.500 €.",
    highlights: [
      "Detektor på 93,4 % mAP50 og 93 FPS på enheden; hele løkken kører med 29,4 FPS i fuld opløsning på Pi'en.",
      "En moderat blanding af rigtige og syntetiske træningsdata slog både rene rigtige og syntetisk tunge data.",
      "Bygget sammen med David Domingo Hansson i samarbejde med AR Comply (ARC XR ApS).",
    ],
    mediaAlt: "Tre fotos: et rødt kabinet, der 3D-printes, de printede dele ved siden af en Raspberry Pi og den samlede enhed med kamera på en mast",
    mediaCaption: "Hardwaren bliver til: kabinettet printes, delene ved siden af en Pi, og den færdige enhed med kameramast.",
    caseStudy: {
      role: "Speciale med David Domingo Hansson · DTU Compute, i samarbejde med AR Comply (ARC XR ApS) · 5 måneder, 2026",
      sections: [
        {
          heading: "Spørgsmålet",
          body: "AR-vejledning til vedligeholdelse kører mest på headsets som HoloLens 2: dyre, lukkede og svære at køre offline. Kunne AR Complys HoloLens-baserede vejledning til dronevedligeholdelse i stedet køre på et billigt, åbent og strømbesparende board, helt offline?",
        },
        {
          heading: "Det byggede vi",
          body: "En Raspberry Pi 5 med en Hailo-8-accelerator og et kamera i et 3D-printet kabinet: ca. 5–10 W og 200–250 € i dele. Den guider en tekniker gennem at hente de rigtige dele og samle dem.",
          points: [
            "Lokalisering med ArUco-markører og solvePnP, valgt frem for SLAM for at spare regnekraft.",
            "Forankrede instruktionspaneler med videoforhåndsvisning, stabiliseret med udglatning og forenklet på afstand.",
            "En YOLOv8n-detektor på Hailo-8, der bekræfter, at hver del er hentet, og at hvert trin er samlet.",
            "Hints offline fra en lille vision-language-model på det lokale net, plus håndfri betjening: hold sigtekornet på en markør for at gå videre.",
          ],
        },
        {
          heading: "Den lærer at se",
          body: "Rigtige fotos, indsamlet i runder styret af det, prototypen tog fejl af, plus syntetiske billeder renderet med BlenderProc fra CAD-modeller eller en 3D-scanning.",
          points: [
            "Tre syntetiske billeder pr. rigtigt gav den bedste detektor: 92,6 %, mod 89,3 % med kun rigtige og 28,9 % med kun syntetiske. For mange syntetiske (9×) sænkede den til 81,9 %.",
            "Hvor der ikke fandtes en CAD-model, virkede en struktureret lys-scanning som kilde: 90,0 % sammen med rigtige fotos, mod 78,6 % med kun rigtige.",
          ],
        },
        {
          heading: "Gør den hurtig",
          body: "Den første fulde løkke kørte med ca. 13 FPS, og det viste sig, at tegningen af overlays kostede mere end AI'en. Ved kun at blende der, hvor hvert panel sidder, og køre detektionen på Hailo'en parallelt med markørsporingen på CPU'en blev den 2,3× hurtigere.",
        },
        {
          heading: "Resultater",
          points: [
            "93,4 % mAP50 ved 93 FPS for detektoren på Pi'en; 29,4 FPS for hele løkken i fuld opløsning.",
            "Afstandsestimater inden for ca. 17 mm på arbejdsafstand.",
            "Hele forløbet med at hente og samle valideret gennem flere runder brugertest med AR Comply.",
            "Konklusion: det, HoloLens kan, er ikke bundet til HoloLens. Det, der mangler, er formfaktor, robusthed og flere procedurer.",
          ],
        },
      ],
    },
  },
  "Live Digital Twin for Keflavík Airport's New Offices": {
    title: "Live digital tvilling af de nye kontorer i Keflavík Lufthavn",
    summary:
      "En pilot med en digital tvilling i Autodesk Tandem for Isavias nye kontorer i terminalen i Keflavík Lufthavn: BIM-modellen koblet til live data fra CTS-anlægget i Honeywell EBI, så temperatur, luftkvalitet og luftmængder kan ses rum for rum.",
    highlights: [
      "Datastrømme pr. zone for temperatur, CO₂, luftmængder, setpunkter og varme- og kølesignaler, knyttet til rum og udstyr i 3D-modellen.",
      "Ledede udvikling og idriftsættelse, bygget på det SCADA/CTS- og BACnet/IP-arbejde, jeg laver til daglig hos EFLA.",
      "Præsenteret sammen med Sverrir Jónsson (Isavia) og Sævar Örn Pálsson ved BIM Ísland's BIM Skapalón.",
    ],
    tags: ["Autodesk Tandem", "Digital tvilling", "BIM", "CTS-data", "IoT"],
    mediaAlt: "3D-visning i Autodesk Tandem af en L-formet kontoretage, hvor hvert rum er farvet efter sin aktuelle temperatur fra ca. 19,8 til 23,3 °C, med sensormarkører i rummene",
    mediaCaption: "Tvillingen i Autodesk Tandem, live: hvert rum farvet efter sin aktuelle temperatur fra CTS-anlægget.",
    caseStudy: {
      role: "Specialist i bygningsstyring hos EFLA Consulting Engineers · Pilot for Isavia, med Sverrir Jónsson (Isavia) og Sævar Örn Pálsson (EFLA)",
      sections: [
        {
          heading: "Problemet",
          body: "Når en bygning overdrages, går meget af informationen fra projektering og byggeri tabt, og 3D-modellen og CTS-anlægget ender som to adskilte verdener. Modellen ved, hvor hvert rum og hvert stykke udstyr er; CTS-anlægget ved, hvad hver sensor måler lige nu. Ingen af dem fortæller hele historien alene.",
        },
        {
          heading: "Det byggede vi",
          body: "En pilot for Isavias nye kontorer på 4. sal i terminalens østfløj: et afgrænset sted at lære hurtigt og forme kravene til de næste projekter. Omfang: ventilation, varme og køling, og den temperatur og luftkvalitet, de giver.",
          points: [
            "BIM-modellen af rum og systemer, med ID'er og egenskaber, som kontekst.",
            "Målinger fra CTS-anlægget i Honeywell EBI og dets controllere, udstillet via en webservice som ID, værdi og tidsstempel.",
            "Et dataforbindelseslag, der omsætter målingerne og kobler hver af dem til det rigtige ID, så hver datastrøm lander på det rigtige rum eller udstyr.",
            "Datastrømme pr. zone for indblæsning og udsugning, CO₂, temperatur, setpunkt samt varme- og kølesignaler, med historik og et heatmap over etagen.",
            "Tandem giver overblik. Styringen bliver i CTS-anlægget.",
            "Jeg ledede udvikling og idriftsættelse.",
          ],
        },
        {
          heading: "Det lærte vi",
          points: [
            "Start med brugen, ikke teknologien. Vælg ét spørgsmål, driften skal have svar på, fx hvor en afvigelse er, og hvilket udstyr der skal ses efter.",
            "Hold data troværdige: de samme ID'er i modellen og i målepunkterne, og et klart ejerskab af opdateringer, når udstyr eller rum ændres.",
            "Tandem understøtter vedligeholdelsesprocesserne. Den erstatter dem ikke.",
          ],
        },
        {
          heading: "Derfor betyder det noget",
          points: [
            "Driften får ét sted at se indeklimaet i sammenhæng med de rum og systemer, der skaber det, og en visuel status, der kan gøre det hurtigere at finde fejl.",
            "BIM-modellen fra byggeriet bliver et aktivt driftsværktøj i stedet for at blive glemt ved overdragelsen, og den daglige brug holder den rettet og opdateret.",
            "Piloten skal afklare de vigtige spørgsmål, før løsningen skaleres: hvad BIM skal indeholde, hvilke data der skal hentes og hvor ofte, hvor den hostes og hvem der styrer adgangen, og hvem der vedligeholder forbindelser og mapping.",
          ],
        },
        {
          heading: "Vi har fortalt om det",
          body: "Sverrir Jónsson fra Isavia, Sævar Örn Pálsson og jeg præsenterede piloten ved det første BIM Skapalón, arrangeret af BIM Ísland med EFLA og Isavia i september 2026: fra BIM til en levende driftsmodel, og hvilke krav modeller og data skal leve op til for at forblive nyttige for driften på lang sigt.",
        },
      ],
    },
  },
  "Wision: Wi-Fi Sensing": {
    context: "24-timers hackathon · hold på tre",
    summary:
      "Alle bygninger har allerede Wi-Fi, og en person, der går igennem, efterlader et spor i signalet. Vi satte en håndfuld billige ESP32-boards op i en lejlighed, optog rummet tomt og endte med en live 3D-plantegning, der viser, når nogen går ind. Ingen kameraer, intet at bære på.",
    highlights: [
      "Ét rum kørte for alvor på live Wi-Fi CSI-data; resten af pitchet blev vist som en simulering.",
      "Pitchet: heatmaps over, hvor folk går og stopper i butikker og museer, med plantegningen læst af Claude fra en uploadet tegning.",
      "Bygget med Sophus Ingi og Sigfinnur G. Vi vandt ikke, men fik rigtig god feedback fra dommerne.",
    ],
    mediaAlt: "Live 3D-trådmodel af en lejligheds plantegning med et glødende orange spor gennem gangen, hvor en person gik",
    mediaCaption: "Den live 3D-plantegning: gløden er en person, der går ned ad gangen, opfanget fra Wi-Fi-signalet.",
  },
  "Zapier Integration for Abler": {
    title: "Zapier-integration til Abler",
    context: "Kontraktarbejde · Abler",
    summary:
      "En privat Zapier-integration til Abler, den islandske platform til administration af sportsklubber, så klubber kan sende tilmeldinger, medlemmer, fakturaer og tjenester videre til deres andre værktøjer uden at skrive kode.",
    highlights: [
      "Genopbyggede integrationen med Zapier CLI i Node.js: polling-triggers, søgninger og handlinger mod Ablers REST API.",
      "Rettede en kundes Zap, der fejlede for klubber med mere end ti tjenester, ved at erstatte opslag pr. tjeneste med ét afgrænset kald.",
      "Medlemssynkronisering med Mailchimp, der kun bruger medlemmets egen e-mail, uden dubletter og aldrig en forælders.",
      "Test først: lokale testsuiter, ren Zapier-validering og skrivebeskyttede live-tjek mod en testklub før hver udgivelse.",
    ],
  },
  "Keflavík Airport Automation Expansion": {
    title: "Automationsudvidelse i Keflavík Lufthavn",
    period: "2022 — nu",
    summary:
      "Idriftsættelsesleder på en stor udvidelse af automationsanlægget i Keflavík Lufthavn og levering af SCADA/CTS-systemet i Honeywell EBI, inklusive opdateringer af det eksisterende driftsmiljø.",
    highlights: [
      "Ansvarlig for test, dokumentation, fejlfinding, pålidelighedstjek og overdragelse.",
      "Infrastruktur i drift: koordinering på tværs af systemer, interessenter og en lufthavn i fuld drift.",
    ],
    tags: ["Honeywell EBI", "SCADA/CTS", "Idriftsættelse", "BACnet/IP"],
    mediaAlt: "Luftfoto af terminalen i Keflavík Lufthavn med fly ved gatene",
  },
  "Senior Homecare IoT Prototype": {
    title: "IoT-prototype til ældrepleje i hjemmet",
    context: "Udvekslingsprojekt · TUM",
    summary:
      "En prototype til hjemmeovervågning i ældreplejen med fokus på privatliv: ESP32-noder med PIR-, dør- og DHT22-sensorer, BLE-nærhedstjek, dyb dvale for batteriets skyld og en Raspberry Pi som koordinator.",
    highlights: [
      "ESP-IDF + FreeRTOS-firmware med MQTT over Wi-Fi og lokal lagring af hændelser.",
      "Strømbesparende design: dvalecyklusser og opvågning ved hændelser.",
    ],
  },
  "Matarspor / Eldar": {
    summary:
      "Var med til at skabe og levere Matarspor (nu Eldar), en køkkendims, der skal mindske madspild: et produkt på markedet, med applikationen skrevet i Angular.js.",
    highlights: [
      "Software knyttet direkte til et fysisk produkt, ikke en intern prototype.",
      "Praktisk krydsfelt mellem software og hardware ud over infrastrukturprojekter.",
    ],
    tags: ["Angular.js", "Produktlevering", "IoT"],
  },
};

/** Figures inside case-study sections, translated by image path. */
const figuresDa: Record<string, { alt: string; caption: string }> = {
  "/ar-scan.jpg": {
    alt: "En hvid fastvinget dronekrop belyst af et struktureret lysmønster på borde dækket af sort stof i et laboratorie",
    caption: "3D-scanning af en fastvinget dronekrop i DTU's SeeMaLab til syntetiske træningsdata.",
  },
  "/tandem-zone.jpg": {
    alt: "Tandem set oppefra som et temperatur-heatmap med et kort for Zone 47: indblæsning 50 L/s, udsugning 83 L/s, CO2 549,40 ppm, kølesignal 0 %, varmesignal 0 %, setpunkt 22 °C og temperatur 22,7 °C, alle opdateret for 3 minutter siden",
    caption: "Én zone tæt på: indblæsning og udsugning, CO₂, setpunkt, temperatur samt varme- og kølesignaler, hver kun få minutter gamle.",
  },
};

const linkLabelsDa: Record<string, string> = {
  "https://www.efla.is/frettir-og-blogg/stafraenir-tviburar-geta-breytt-rekstri-mannvirkja":
    "EFLAs artikel om oplægget (på islandsk)",
};

function mergeCaseStudy(en: CaseStudy, da?: CaseStudy): CaseStudy {
  if (!da) return en;
  return {
    role: da.role,
    sections: en.sections.map((s, i) => {
      const d = da.sections[i] ?? {};
      return {
        ...s,
        ...d,
        figure: s.figure && { ...s.figure, ...(figuresDa[s.figure.src] ?? {}) },
        link: s.link && { ...s.link, label: linkLabelsDa[s.link.href] ?? s.link.label },
      };
    }),
  };
}

export const projects: Project[] = projectsEn.map((p) => {
  const { mediaAlt, mediaCaption, caseStudy, ...rest } = projectsDa[p.title] ?? {};
  return {
    ...p,
    ...rest,
    media: p.media && {
      ...p.media,
      alt: mediaAlt ?? p.media.alt,
      caption: p.media.caption ? (mediaCaption ?? p.media.caption) : undefined,
    },
    caseStudy: p.caseStudy && mergeCaseStudy(p.caseStudy, caseStudy),
  };
});

const educationDa: Partial<EducationItem>[] = [
  {
    period: "Sep 2024 — aug 2026",
    title: "Cand.polyt. i Computer Science and Engineering",
    organization: "Danmarks Tekniske Universitet, Kongens Lyngby",
    details: [
      "Speciale: Low-Power Augmented Reality for On-site Drone Maintenance, med AR Comply.",
    ],
  },
  {
    period: "Udvekslingssemester",
    title: "M.Sc. Informatik (udveksling)",
    organization: "Technische Universität München",
    details: ["En del af kandidaten på DTU med fokus på machine learning og IoT."],
  },
  {
    period: "Aug 2019 — maj 2023",
    title: "B.Sc. Elektroteknik + B.Sc. Datalogi",
    organization: "Islands Universitet, Reykjavík",
    details: ["To uddannelser sideløbende: elektroteknik med speciale i computerteknik og embedded systemer, og datalogi med fokus på softwareudvikling."],
  },
];

export const education: EducationItem[] = educationEn.map((item, i) => ({ ...item, ...educationDa[i] }));
