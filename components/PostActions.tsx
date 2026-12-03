"use client"

import { useState } from "react"
import type { PostIdea } from "@/lib/social"

type PostActionsProps = {
  idea: PostIdea
  caption: string
  downloadLabel: string
  onDownload: () => Promise<void>
}

export default function PostActions({
  idea,
  caption,
  downloadLabel,
  onDownload,
}: PostActionsProps) {
  const [error, setError] = useState<string>()

  async function download() {
    setError(undefined)
    try {
      await onDownload()
    } catch (downloadError) {
      console.error(downloadError)
      setError("Export failed. Try another background.")
    }
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={download}
          className="cursor-pointer bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-700"
        >
          {downloadLabel}
        </button>
        <button
          type="button"
          onClick={() => navigator.clipboard.writeText(caption)}
          className="cursor-pointer border border-neutral-900 px-4 py-2 hover:bg-neutral-100"
        >
          Copy caption
        </button>
      </div>
      {error && <p className="text-red-600">{error}</p>}
      <a
        href={idea.url}
        target="_blank"
        rel="noreferrer"
        className="text-neutral-500 underline underline-offset-4"
      >
        {idea.linkLabel}
      </a>
    </>
  )
}
