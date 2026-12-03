import SocialPostGenerator from "@/components/SocialPostGenerator"
import { getDatoBackgrounds } from "@/lib/datoBackgrounds"
import { getPostIdeas } from "@/lib/postIdeas"

function getNote(live: boolean) {
  if (!live) return "Sample filings (set SEC_USER_AGENT for live EDGAR data)."
  return undefined
}

export default async function SocialPostLoader() {
  const [{ ideas, live }, datoBackgrounds] = await Promise.all([
    getPostIdeas(),
    getDatoBackgrounds(),
  ])

  return (
    <SocialPostGenerator
      ideas={ideas}
      datoBackgrounds={datoBackgrounds}
      note={getNote(live)}
    />
  )
}
