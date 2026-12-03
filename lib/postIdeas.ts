import { getLatestFilings } from "@/lib/secFilings"
import type { Filing, PostIdea } from "@/lib/social"

const FILING_COUNT = 6

function getIdea(filing: Filing, index: number): PostIdea {
  return {
    id: `sec-${index}-${filing.company}`,
    label: `SEC Filing · ${filing.form} · ${filing.company}`,
    meta: `${filing.form} · ${filing.company} · ${filing.filedAt}`,
    url: filing.url,
    linkLabel: "View filing on SEC EDGAR",
    headline: `${filing.company} files ${filing.form}`,
    caption: `${filing.company} submitted a ${filing.form} to the SEC on ${filing.filedAt}. Here is what that filing type tells investors.`,
    hashtags: ["SEC", "Stocks", filing.form.replace(/\W/g, "")],
  }
}

export async function getPostIdeas() {
  const { filings, live } = await getLatestFilings(FILING_COUNT)
  return { ideas: filings.map(getIdea), live }
}
