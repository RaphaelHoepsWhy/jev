import type { PostIdea } from "@/lib/social"

const SITE = "https://www.baadertrading.de"

type SiteItem = {
  kind: string
  date?: string
  title: string
  teaser?: string
  path: string
  hashtags: string[]
}

// Snapshot of the baadertrading.de homepage, taken 2026-12-02.
const SITE_ITEMS: SiteItem[] = [
  {
    kind: "Closing Bell",
    date: "30.11.2026",
    title: "Wall Street zieht an, Europa hält nicht Schritt",
    path: "/news/wall-street-zieht-an-europa-halt-nicht-schritt",
    hashtags: ["ClosingBell", "WallStreet", "DAX"],
  },
  {
    kind: "Closing Bell",
    date: "26.11.2026",
    title: "Der DAX meldet sich zurück: 25.000 Punkte wieder da",
    teaser:
      "Der DAX ist zurück über 25.000 Punkten, und Tech liefert den Rückenwind.",
    path: "/news/der-dax-meldet-sich-zuruck-25000-punkte-wieder-da-und-tech-liefert-den-ruckenwind",
    hashtags: ["ClosingBell", "DAX", "Tech"],
  },
  {
    kind: "Closing Bell",
    date: "25.11.2026",
    title: "KI-Abverkauf und neue US-Zölle setzen die Märkte unter Druck",
    path: "/news/ki-abverkauf-und-neue-us-zolle-setzen-die-markte-unter-druck",
    hashtags: ["ClosingBell", "KI", "Zölle"],
  },
  {
    kind: "Closing Bell",
    date: "24.11.2026",
    title: "Tech-Korrektur und neue Zollrisiken in den USA",
    path: "/news/tech-korrektur-und-neue-zollrisiken-in-den-usa",
    hashtags: ["ClosingBell", "Tech", "Zölle"],
  },
  {
    kind: "Closing Bell",
    date: "23.11.2026",
    title: "Jensen Huang ist zurück, und die KI-Bullen wittern ihre Chance",
    path: "/news/jensen-huang-ist-zuruck-und-die-ki-bullen-wittern-nach-dem-ausverkauf-ihre-chance",
    hashtags: ["ClosingBell", "Nvidia", "KI"],
  },
  {
    kind: "Wochenkalender",
    date: "KW 49",
    title: "Inflation in Europa und US-Arbeitsmarktbericht",
    teaser:
      "Inflationsdaten aus Deutschland und der Eurozone, ISM-Indizes, Zahlen von Marvell und Salesforce sowie der US-Arbeitsmarktbericht am Freitag.",
    path: "/news/termine-kw-49-2026",
    hashtags: ["Termine", "Inflation", "Arbeitsmarkt"],
  },
  {
    kind: "News des Tages",
    title: "Aurubis steigert Vorsteuergewinn um 46 Prozent",
    teaser:
      "Aurubis steigert den Vorsteuergewinn um 46 Prozent und erhöht die Dividende auf 2,10 Euro.",
    path: "/",
    hashtags: ["Aurubis", "Dividende", "Grundstoffe"],
  },
  {
    kind: "News des Tages",
    title: "Inditex überschreitet 30 Milliarden Euro Umsatz",
    teaser:
      "Inditex überschreitet nach neun Monaten 30 Milliarden Euro Umsatz, der Gewinn steigt um 7,8 Prozent.",
    path: "/",
    hashtags: ["Inditex", "Konsum", "Quartalszahlen"],
  },
  {
    kind: "News des Tages",
    title: "Gold verbucht dritten Monatsverlust in Folge",
    teaser:
      "Gold verbucht den dritten Monatsverlust in Folge, Zinserhöhungserwartungen belasten die Edelmetalle.",
    path: "/",
    hashtags: ["Gold", "Rohstoffe", "Zinsen"],
  },
  {
    kind: "News des Tages",
    title: "Irak dementiert OPEC-Austritt",
    teaser:
      "Irak dementiert den OPEC-Austritt, der Streit um die Förderquoten 2027 bleibt bis Juni offen.",
    path: "/",
    hashtags: ["OPEC", "Öl", "Energie"],
  },
  {
    kind: "Baader Trading Days",
    date: "2026",
    title: "Das waren die Baader Trading Days 2026!",
    teaser:
      "Danke an 2.500 BesucherInnen. Talks verpasst? Jetzt alle Recordings ansehen und besser investieren!",
    path: "/baader-trading-days",
    hashtags: ["BaaderTradingDays", "Investieren", "Börse"],
  },
]

function getLabel(item: SiteItem) {
  if (!item.date) return item.kind
  return `${item.kind} · ${item.date}`
}

export const SITE_IDEAS: PostIdea[] = SITE_ITEMS.map((item, index) => ({
  id: `site-${index}`,
  label: getLabel(item),
  meta: getLabel(item),
  headline: item.title,
  caption: item.teaser ?? item.title,
  hashtags: item.hashtags,
  url: `${SITE}${item.path}`,
  linkLabel: "View on baadertrading.de",
}))
