"use client"

import { useState } from "react"
import CaptionField from "@/components/CaptionField"
import PostActions from "@/components/PostActions"
import PostPreview from "@/components/PostPreview"
import SchedulePost from "@/components/SchedulePost"
import { downloadPost } from "@/lib/renderPost"
import { getCaption, type Background, type PostIdea } from "@/lib/social"

type SinglePostEditorProps = {
  idea: PostIdea
  background: Background
}

export default function SinglePostEditor({
  idea,
  background,
}: SinglePostEditorProps) {
  const [headline, setHeadline] = useState(idea.headline)
  const [caption, setCaption] = useState(getCaption(idea))

  const content = {
    backgroundUrl: background.url,
    label: idea.label,
    headline,
  }

  return (
    <section className="grid gap-8 md:grid-cols-2">
      <PostPreview {...content} />
      <div className="flex flex-col gap-4 text-sm">
        <label className="flex flex-col gap-1">
          <span className="text-neutral-500">Headline</span>
          <input
            value={headline}
            onChange={(event) => setHeadline(event.target.value)}
            className="border border-neutral-200 p-2 focus:border-neutral-900 focus:outline-none"
          />
        </label>
        <CaptionField value={caption} onChange={setCaption} />
        <PostActions
          idea={idea}
          caption={caption}
          downloadLabel="Download image"
          onDownload={() => downloadPost(content, "social-post.png")}
        />
        <SchedulePost />
      </div>
    </section>
  )
}
