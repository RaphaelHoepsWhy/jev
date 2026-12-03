import { generateText, jsonSchema, Output } from "ai"
import { getLatestFilings } from "@/lib/secFilings"
import type { Filing, PostIdea } from "@/lib/social"

const FILING_COUNT = 6

type GeneratedIdea = {
  filingIndex: number
  headline: string
  caption: string
  hashtags: string[]
}

const schema = jsonSchema<{ ideas: GeneratedIdea[] }>({
  type: "object",
  properties: {
    ideas: {
      type: "array",
      items: {
        type: "object",
        properties: {
          filingIndex: { type: "integer" },
          headline: { type: "string" },
          caption: { type: "string" },
          hashtags: { type: "array", items: { type: "string" } },
        },
        required: ["filingIndex", "headline", "caption", "hashtags"],
        additionalProperties: false,
      },
    },
  },
  required: ["ideas"],
  additionalProperties: false,
})

const INSTRUCTIONS = `You write social media posts for an online broker that publishes financial news for retail investors.
For each SEC filing below, suggest one post idea:
- headline: punchy, max 8 words, fits on an image
- caption: 2-3 short sentences explaining what this filing type usually means for investors. Do not invent numbers or facts that are not given. No investment advice.
- hashtags: 3 hashtags without the # sign
Return one idea per filing, referencing it by its index.`

function getFilingFields(filing: Filing, index: number) {
  return {
    id: `sec-${index}-${filing.company}`,
    label: `SEC Filing · ${filing.form} · ${filing.company}`,
    meta: `${filing.form} · ${filing.company} · ${filing.filedAt}`,
    url: filing.url,
    linkLabel: "View filing on SEC EDGAR",
  }
}

function getFallbackIdea(filing: Filing, index: number): PostIdea {
  return {
    ...getFilingFields(filing, index),
    headline: `${filing.company} files ${filing.form}`,
    caption: `${filing.company} submitted a ${filing.form} to the SEC on ${filing.filedAt}. Here is what that filing type tells investors.`,
    hashtags: ["SEC", "Stocks", filing.form.replace(/\W/g, "")],
  }
}

async function generateIdeas(filings: Filing[]) {
  const list = filings
    .map((f, i) => `${i}: ${f.company}, form ${f.form}, filed ${f.filedAt}`)
    .join("\n")

  const { output } = await generateText({
    model: "anthropic/claude-haiku-5-5",
    output: Output.object({ schema }),
    prompt: `${INSTRUCTIONS}\n\nFilings:\n${list}`,
  })

  return output.ideas.flatMap(({ filingIndex, ...idea }) => {
    const filing = filings[filingIndex]
    if (!filing) return []
    return [{ ...idea, ...getFilingFields(filing, filingIndex) }]
  })
}

export async function getPostIdeas() {
  const { filings, live } = await getLatestFilings(FILING_COUNT)

  try {
    return { ideas: await generateIdeas(filings), live, generated: true }
  } catch (error) {
    console.error(error)
    return { ideas: filings.map(getFallbackIdea), live, generated: false }
  }
}
