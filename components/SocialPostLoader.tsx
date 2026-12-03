import SocialPostGenerator from "@/components/SocialPostGenerator"
import { getDatoBackgrounds } from "@/lib/datoBackgrounds"
import { getPostIdeas } from "@/lib/postIdeas"

export default async function SocialPostLoader() {
  const [ideas, datoBackgrounds] = await Promise.all([
    getPostIdeas(),
    getDatoBackgrounds(),
  ])

  return <SocialPostGenerator ideas={ideas} datoBackgrounds={datoBackgrounds} />
}
