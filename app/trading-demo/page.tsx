import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "trading demo",
}

export default function TradingDemoPage() {
  return (
    <main className="flex w-full flex-1 flex-col bg-white p-6 font-mono text-neutral-900">
      <h1>Demo</h1>
    </main>
  )
}
