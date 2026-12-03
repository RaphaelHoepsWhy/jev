"use client"

import { useState } from "react"

// Demo only: nothing is set up.
export default function AutomatePosts() {
  const [automated, setAutomated] = useState(false)

  return (
    <div className="flex flex-col gap-4 bg-[#061633] p-6 text-white">
      <div className="flex flex-col gap-1">
        <span className="text-lg">Automate this kind of post</span>
        <span className="text-sm text-white/70">
          Create an AI automation that posts content similar to this.
        </span>
      </div>
      <button
        type="button"
        onClick={() => setAutomated(true)}
        disabled={automated}
        className="cursor-pointer self-start bg-white px-4 py-2 text-sm text-[#061633] hover:bg-blue-100 disabled:cursor-default disabled:hover:bg-white"
      >
        {automated ? "✓ Automation enabled" : "Automate →"}
      </button>
    </div>
  )
}
