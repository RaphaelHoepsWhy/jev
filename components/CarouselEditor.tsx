"use client"

import { useState } from "react"
import AutomatePosts from "@/components/AutomatePosts"
import CaptionField from "@/components/CaptionField"
import PostActions from "@/components/PostActions"
import PostPreview from "@/components/PostPreview"
import SchedulePost from "@/components/SchedulePost"
import { downloadPost } from "@/lib/renderPost"
import {
  getCaption,
  type Background,
  type PostContent,
  type PostIdea,
} from "@/lib/social"

type Slide = Pick<PostContent, "label" | "headline" | "size" | "withSiteLink">

type CarouselEditorProps = {
  idea: PostIdea
  background: Background
}

function getInitialSlides(idea: PostIdea): Slide[] {
  return [
    { label: idea.label, headline: idea.headline, size: "large" },
    { label: "Worum es geht", headline: idea.caption, size: "medium" },
    {
      label: "Mehr erfahren",
      headline: "Die ganze Story in der Analyse",
      size: "large",
      withSiteLink: true,
    },
  ]
}

export default function CarouselEditor({
  idea,
  background,
}: CarouselEditorProps) {
  const [slides, setSlides] = useState(() => getInitialSlides(idea))
  const [caption, setCaption] = useState(getCaption(idea))

  const contents: PostContent[] = slides.map((slide, index) => ({
    ...slide,
    backgroundUrl: background.url,
    counter: `${index + 1}/${slides.length}`,
  }))

  function changeSlide(index: number, changes: Partial<Slide>) {
    setSlides((current) =>
      current.map((slide, i) =>
        i === index ? { ...slide, ...changes } : slide,
      ),
    )
  }

  async function downloadAll() {
    // sequential, so the browser keeps the files in slide order
    for (const [index, content] of contents.entries()) {
      await downloadPost(content, `slide-${index + 1}.png`)
    }
  }

  return (
    <section className="flex flex-col gap-8 text-sm">
      <ol className="grid gap-4 md:grid-cols-3">
        {contents.map((content, index) => (
          <li key={index} className="flex flex-col gap-3">
            <PostPreview {...content} />
            <input
              value={slides[index].label}
              onChange={(event) =>
                changeSlide(index, { label: event.target.value })
              }
              aria-label={`Slide ${index + 1} label`}
              className="border border-neutral-200 p-2 text-xs focus:border-neutral-900 focus:outline-none"
            />
            <textarea
              value={slides[index].headline}
              onChange={(event) =>
                changeSlide(index, { headline: event.target.value })
              }
              rows={3}
              aria-label={`Slide ${index + 1} text`}
              className="border border-neutral-200 p-2 focus:border-neutral-900 focus:outline-none"
            />
          </li>
        ))}
      </ol>
      <div className="flex max-w-xl flex-col gap-4">
        <CaptionField value={caption} onChange={setCaption} />
        <PostActions
          downloadLabel={`Download ${slides.length} slides`}
          onDownload={downloadAll}
        />
        <SchedulePost />
        <AutomatePosts />
      </div>
    </section>
  )
}
