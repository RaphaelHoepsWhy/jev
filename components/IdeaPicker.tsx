import { cn } from "@/app/lib/utils"
import type { PostIdea } from "@/lib/social"

type IdeaPickerProps = {
  ideas: PostIdea[]
  selectedId?: string
  onSelect: (idea: PostIdea) => void
}

export default function IdeaPicker({
  ideas,
  selectedId,
  onSelect,
}: IdeaPickerProps) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {ideas.map((idea) => (
        <li key={idea.id}>
          <button
            type="button"
            onClick={() => onSelect(idea)}
            className={cn(
              "flex h-full w-full cursor-pointer flex-col gap-2 border p-4 text-left hover:border-neutral-900",
              idea.id === selectedId
                ? "border-neutral-900"
                : "border-neutral-200",
            )}
          >
            <span className="text-xs text-neutral-500">{idea.meta}</span>
            <span className="font-semibold">{idea.headline}</span>
            <span className="text-sm text-neutral-600">{idea.caption}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
