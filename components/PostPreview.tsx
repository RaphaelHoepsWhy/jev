import { cn } from "@/app/lib/utils"
import type { PostContent } from "@/lib/social"

// Mirrors the layout drawn in renderPost, scaled to the preview width.
export default function PostPreview({
  backgroundUrl,
  label,
  headline,
  size = "large",
  counter,
  withSiteLink,
}: PostContent) {
  return (
    <div
      className="[container-type:inline-size] relative aspect-square w-full overflow-hidden bg-neutral-900 bg-cover bg-center font-sans text-white"
      style={{ backgroundImage: `url(${backgroundUrl})` }}
    >
      <div className="absolute inset-0 bg-linear-to-b from-[#020c1b]/0 from-30% to-[#020c1b]/90" />
      {counter && (
        <span className="absolute top-[7.4cqw] right-[7.4cqw] text-[2.6cqw] font-medium text-white/75">
          {counter}
        </span>
      )}
      <div className="absolute inset-x-[7.4cqw] bottom-[7.4cqw] flex flex-col gap-[2.6cqw]">
        <span className="text-[2.6cqw] font-medium text-white/75 uppercase">
          {label}
        </span>
        <span
          className={cn(
            "leading-[1.1] font-semibold",
            size === "large" ? "text-[8.1cqw]" : "text-[5.2cqw]",
          )}
        >
          {headline}
        </span>
        {withSiteLink && (
          <span className="mt-[1.1cqw] text-[3.3cqw]">
            Mehr dazu auf <b>baadertrading.de</b>
          </span>
        )}
      </div>
    </div>
  )
}
