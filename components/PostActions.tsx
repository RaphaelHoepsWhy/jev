"use client"

import { useState } from "react"

type PostActionsProps = {
  downloadLabel: string
  onDownload: () => Promise<void>
}

export default function PostActions({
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
      </div>
      {error && <p className="text-red-600">{error}</p>}
    </>
  )
}
