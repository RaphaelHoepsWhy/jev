import { cn } from "@/app/lib/utils"
import type { Background } from "@/lib/social"

type BackgroundPickerProps = {
  title: string
  backgrounds: Background[]
  selectedId?: string
  onSelect: (background: Background) => void
}

export default function BackgroundPicker({
  title,
  backgrounds,
  selectedId,
  onSelect,
}: BackgroundPickerProps) {
  if (backgrounds.length === 0) return null

  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-sm text-neutral-500">{title}</h3>
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {backgrounds.map((background) => (
          <li key={background.id}>
            <button
              type="button"
              onClick={() => onSelect(background)}
              className={cn(
                "block aspect-square w-full cursor-pointer bg-neutral-100 bg-cover bg-center outline-offset-2 hover:outline-1 hover:outline-neutral-400",
                background.id === selectedId &&
                  "outline-2 outline-neutral-900 hover:outline-2 hover:outline-neutral-900",
              )}
              style={{ backgroundImage: `url(${background.thumbUrl})` }}
              aria-label={`Background ${background.id}`}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
