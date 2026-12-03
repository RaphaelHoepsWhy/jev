"use client"

import Image, { type StaticImageData } from "next/image"
import { useState } from "react"

const rotations = [-2, 1.5, -1, 2.5, -1.5]

type MessageStackProps = {
  messages: StaticImageData[]
}

export default function MessageStack({ messages }: MessageStackProps) {
  const [visibleCount, setVisibleCount] = useState(0)
  const isLast = visibleCount >= messages.length

  function showNext() {
    if (isLast) return
    setVisibleCount(visibleCount + 1)
  }

  return (
    <main
      onClick={showNext}
      className={`flex w-full flex-1 flex-col items-center justify-center gap-8 bg-white text-center p-6 font-mono text-neutral-900 select-none ${isLast ? "cursor-default" : "cursor-pointer"}`}
    >
      <span
        aria-hidden
        className="inline-block animate-alarm text-8xl motion-reduce:animate-none"
      >
        🚨
      </span>
      <h1 className="text-8xl font-black tracking-tight md:text-9xl">
        Signal?
      </h1>
      <div className="flex w-full max-w-3xl flex-col gap-6">
        {messages.slice(0, visibleCount).map((src, index) => (
          <Image
            key={src.src}
            src={src}
            alt={`Slack message ${index + 1}`}
            className="h-auto w-full rounded-lg shadow-xl"
            style={{ rotate: `${rotations[index % rotations.length]}deg` }}
            placeholder="blur"
          />
        ))}
      </div>
    </main>
  )
}
