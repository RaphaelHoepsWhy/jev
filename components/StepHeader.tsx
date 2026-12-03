import { cn } from "@/app/lib/utils"

type StepHeaderProps = {
  steps: string[]
  current: number
  onSelect: (index: number) => void
  maxReachable: number
}

export default function StepHeader({
  steps,
  current,
  onSelect,
  maxReachable,
}: StepHeaderProps) {
  return (
    <ol className="flex flex-wrap gap-6 text-sm">
      {steps.map((step, index) => (
        <li key={step}>
          <button
            type="button"
            disabled={index > maxReachable}
            onClick={() => onSelect(index)}
            className={cn(
              "cursor-pointer disabled:cursor-default disabled:text-neutral-300",
              index === current
                ? "text-neutral-900 underline underline-offset-4"
                : "text-neutral-500",
            )}
          >
            {index + 1}. {step}
          </button>
        </li>
      ))}
    </ol>
  )
}
