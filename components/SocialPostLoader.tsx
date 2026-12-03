import SocialPostGenerator from "@/components/SocialPostGenerator"
import { getDatoBackgrounds } from "@/lib/datoBackgrounds"
import { getPostIdeas } from "@/lib/postIdeas"

function getNote(live: boolean, generated: boolean) {
  if (!live) return "Sample filings (set SEC_USER_AGENT for live EDGAR data)."
  if (!generated) return "AI unavailable, showing template ideas."
  return undefined
}

type SocialPostLoaderProps = {
  variant: "single" | "carousel"
}

export default async function SocialPostLoader({
  variant,
}: SocialPostLoaderProps) {
  const [{ ideas, live, generated }, datoBackgrounds] = await Promise.all([
    getPostIdeas(),
    getDatoBackgrounds(),
  ])

  return (
    <SocialPostGenerator
      ideas={ideas}
      datoBackgrounds={datoBackgrounds}
      note={getNote(live, generated)}
      variant={variant}
    />
  )
}
