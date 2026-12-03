import type { Metadata } from "next"
import { Suspense } from "react"
import SocialPostLoader from "@/components/SocialPostLoader"

export const metadata: Metadata = {
  title: "trading demo",
}

export default function TradingDemoPage() {
  return (
    <main className="flex w-full flex-1 flex-col gap-8 bg-white p-6 font-mono text-neutral-900">
      <h1>Demo</h1>
      <h2 className="text-2xl">Social media post generator</h2>
      <Suspense
        fallback={
          <p className="text-sm text-neutral-500">Reading SEC filings…</p>
        }
      >
        <SocialPostLoader variant="single" />
      </Suspense>
    </main>
  )
}
