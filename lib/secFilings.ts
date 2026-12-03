import type { Filing } from "@/lib/social"

const FEED_URL =
  "https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&type=8-K&count=40&output=atom"

// Used when SEC_USER_AGENT is missing or EDGAR is unreachable.
const SAMPLE_FILINGS: Filing[] = [
  {
    company: "NVIDIA CORP",
    form: "8-K",
    filedAt: "2026-11-19",
    url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001045810",
  },
  {
    company: "Apple Inc.",
    form: "10-K",
    filedAt: "2026-10-31",
    url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000320193",
  },
  {
    company: "Tesla, Inc.",
    form: "8-K",
    filedAt: "2026-11-27",
    url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001318605",
  },
  {
    company: "Microsoft Corp",
    form: "4",
    filedAt: "2026-11-25",
    url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000789019",
  },
  {
    company: "BERKSHIRE HATHAWAY INC",
    form: "13F-HR",
    filedAt: "2026-11-14",
    url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001067983",
  },
]

function parseFeed(xml: string): Filing[] {
  const entries = xml.split("<entry>").slice(1)
  return entries.flatMap((entry) => {
    const title = entry.match(/<title>([^<]+)<\/title>/)?.[1]
    const url = entry.match(/<link[^>]*href="([^"]+)"/)?.[1]
    const updated = entry.match(/<updated>([^<]+)<\/updated>/)?.[1]
    // e.g. "8-K - ACME CORP (0000123456) (Filer)"
    const parts = title?.match(/^(\S+) - (.+?) \(\d+\)/)
    if (!parts || !url || !updated) return []
    return [
      {
        form: parts[1],
        company: parts[2],
        filedAt: updated.slice(0, 10),
        url,
      },
    ]
  })
}

function dedupeByCompany(filings: Filing[]) {
  const seen = new Set<string>()
  return filings.filter((filing) => {
    if (seen.has(filing.company)) return false
    seen.add(filing.company)
    return true
  })
}

export async function getLatestFilings(limit: number) {
  const userAgent = process.env.SEC_USER_AGENT
  if (!userAgent)
    return { filings: SAMPLE_FILINGS.slice(0, limit), live: false }

  try {
    const response = await fetch(FEED_URL, {
      headers: { "User-Agent": userAgent },
      next: { revalidate: 300 },
    })
    if (!response.ok) throw new Error(`EDGAR ${response.status}`)
    const filings = dedupeByCompany(parseFeed(await response.text()))
    if (filings.length === 0) throw new Error("Empty EDGAR feed")
    return { filings: filings.slice(0, limit), live: true }
  } catch (error) {
    console.error(error)
    return { filings: SAMPLE_FILINGS.slice(0, limit), live: false }
  }
}
