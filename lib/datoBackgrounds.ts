import { POST_SIZE, type Background } from "@/lib/social"

const QUERY = `{
  allUploads(
    first: 24
    orderBy: _createdAt_DESC
    filter: { format: { eq: jpg }, width: { gte: 1600 }, height: { gte: 900 } }
  ) { id url }
}`

type DatoResponse = { data?: { allUploads: { id: string; url: string }[] } }

export async function getDatoBackgrounds(): Promise<Background[]> {
  const token = process.env.NEXT_DATO_CMS_API_TOKEN
  if (!token) return []

  const response = await fetch("https://graphql.datocms.com/", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: QUERY }),
    next: { revalidate: 3600 },
  })
  if (!response.ok) return []

  const { data }: DatoResponse = await response.json()
  return (data?.allUploads ?? []).map((upload) => ({
    id: `dato-${upload.id}`,
    source: "dato",
    url: `${upload.url}?w=${POST_SIZE}&h=${POST_SIZE}&fit=crop&auto=format&q=80`,
    thumbUrl: `${upload.url}?w=240&h=240&fit=crop&auto=format`,
  }))
}
