"use client"

import { useState } from "react"
import BackgroundPicker from "@/components/BackgroundPicker"
import IdeaPicker from "@/components/IdeaPicker"
import CarouselEditor from "@/components/CarouselEditor"
import SinglePostEditor from "@/components/SinglePostEditor"
import StepHeader from "@/components/StepHeader"
import { SITE_IDEAS } from "@/lib/baaderContent"
import { FIGMA_BACKGROUNDS, type Background, type PostIdea } from "@/lib/social"

const STEPS = ["Pick a topic", "Pick a background", "Edit & export"]
const IDEAS_PER_SECTION = 4

type SocialPostGeneratorProps = {
  ideas: PostIdea[]
  datoBackgrounds: Background[]
  note?: string
  variant: "single" | "carousel"
}

export default function SocialPostGenerator({
  ideas,
  datoBackgrounds,
  note,
  variant,
}: SocialPostGeneratorProps) {
  const [step, setStep] = useState(0)
  const [idea, setIdea] = useState<PostIdea>()
  const [background, setBackground] = useState<Background>()
  const Editor = variant === "carousel" ? CarouselEditor : SinglePostEditor
  const maxReachable = (idea ? 1 : 0) + (background ? 1 : 0)

  function chooseIdea(nextIdea: PostIdea) {
    setIdea(nextIdea)
    setStep(1)
  }

  function chooseBackground(nextBackground: Background) {
    setBackground(nextBackground)
    setStep(2)
  }

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <StepHeader
        steps={STEPS}
        current={step}
        onSelect={setStep}
        maxReachable={maxReachable}
      />

      {step === 0 && (
        <div className="flex flex-col gap-10">
          <section className="flex flex-col gap-4">
            <h3 className="text-xl">Currently on baadertrading.de</h3>
            <IdeaPicker
              ideas={SITE_IDEAS.slice(0, IDEAS_PER_SECTION)}
              selectedId={idea?.id}
              onSelect={chooseIdea}
            />
          </section>
          <section className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="text-xl">Suggested from the latest SEC filings</h3>
              {note && <p className="text-sm text-neutral-500">{note}</p>}
            </div>
            <IdeaPicker
              ideas={ideas.slice(0, IDEAS_PER_SECTION)}
              selectedId={idea?.id}
              onSelect={chooseIdea}
            />
          </section>
        </div>
      )}

      {step === 1 && (
        <section className="flex flex-col gap-8">
          <BackgroundPicker
            title="Brand backgrounds (Figma)"
            backgrounds={FIGMA_BACKGROUNDS}
            selectedId={background?.id}
            onSelect={chooseBackground}
          />
          <BackgroundPicker
            title="Media library (DatoCMS)"
            backgrounds={datoBackgrounds}
            selectedId={background?.id}
            onSelect={chooseBackground}
          />
        </section>
      )}

      {step === 2 && idea && background && (
        <Editor
          key={`${idea.id}-${background.id}`}
          idea={idea}
          background={background}
        />
      )}
    </div>
  )
}
