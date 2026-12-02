import type { Metadata } from "next"
import JevPlayground from "@/components/JevPlayground"

export const metadata: Metadata = {
  title: "jev playground",
}

export default function JevDemoPage() {
  return <JevPlayground />
}
