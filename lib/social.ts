export type Filing = {
  company: string
  form: string
  filedAt: string
  url: string
}

export type PostIdea = {
  id: string
  // shown above the headline on the image
  label: string
  // shown on the topic card
  meta: string
  headline: string
  caption: string
  hashtags: string[]
  url: string
  linkLabel: string
}

export type Background = {
  id: string
  source: "figma" | "dato"
  url: string
  thumbUrl: string
}

export const POST_SIZE = 1080

export const FIGMA_BACKGROUNDS: Background[] = [
  "bull-bear",
  "traders",
  "tickers",
  "lines",
  "bars",
  "dots-navy",
  "dots-blue",
  "grid-navy",
  "grid-blue",
].map((name) => ({
  id: `figma-${name}`,
  source: "figma",
  url: `/social-bg/${name}.jpg`,
  thumbUrl: `/social-bg/${name}.jpg`,
}))

export type PostContent = {
  backgroundUrl: string
  label: string
  headline: string
  size?: "large" | "medium"
  // e.g. "1/3" on carousel slides
  counter?: string
  // adds "Mehr dazu auf baadertrading.de" below the headline
  withSiteLink?: boolean
}

export function getCaption(idea: PostIdea) {
  const hashtags = idea.hashtags.map((tag) => `#${tag}`).join(" ")
  return `${idea.caption}\n\n${hashtags}`
}
