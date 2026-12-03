"use client"

import { useState } from "react"

// Demo only: nothing is set up.
export default function AutomatePosts() {
  const [automated, setAutomated] = useState(false)

  return (
    <button
      type="button"
      onClick={() => setAutomated(true)}
      disabled={automated}
      className="cursor-pointer bg-[#061633] px-6 py-5 text-left text-lg text-white hover:bg-[#0c2550] disabled:cursor-default disabled:hover:bg-[#061633]"
    >
      {automated ? "✓ Automation enabled" : "Automate posts like this →"}
    </button>
  )
}
