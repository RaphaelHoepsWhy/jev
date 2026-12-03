import { POST_SIZE, type PostContent } from "@/lib/social"

const PADDING = 80
const HEADLINE_SIZES = { large: 88, medium: 56 }
const LABEL_SIZE = 28
const SITE_LINK_SIZE = 36
const SITE_LINK_GAP = 40

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.crossOrigin = "anonymous"
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = src
  })
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
) {
  return text.split(/\s+/).reduce<string[]>((lines, word) => {
    const last = lines.at(-1)
    if (last === undefined) return [word]
    const candidate = `${last} ${word}`
    if (ctx.measureText(candidate).width <= maxWidth) {
      return [...lines.slice(0, -1), candidate]
    }
    return [...lines, word]
  }, [])
}

// draws the image centered and cropped to fill the square, like object-cover
function drawCover(ctx: CanvasRenderingContext2D, image: HTMLImageElement) {
  const scale = Math.max(POST_SIZE / image.width, POST_SIZE / image.height)
  const width = image.width * scale
  const height = image.height * scale
  ctx.drawImage(
    image,
    (POST_SIZE - width) / 2,
    (POST_SIZE - height) / 2,
    width,
    height,
  )
}

export async function renderPost({
  backgroundUrl,
  label,
  headline,
  size = "large",
  counter,
  withSiteLink,
}: PostContent) {
  const canvas = document.createElement("canvas")
  canvas.width = POST_SIZE
  canvas.height = POST_SIZE
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("Canvas not supported")

  drawCover(ctx, await loadImage(backgroundUrl))

  const gradient = ctx.createLinearGradient(0, POST_SIZE * 0.3, 0, POST_SIZE)
  gradient.addColorStop(0, "rgba(2, 12, 27, 0)")
  gradient.addColorStop(1, "rgba(2, 12, 27, 0.9)")
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, POST_SIZE, POST_SIZE)

  const fontFamily =
    getComputedStyle(document.documentElement).getPropertyValue(
      "--font-geist-sans",
    ) || "sans-serif"

  ctx.fillStyle = "#ffffff"
  ctx.textBaseline = "alphabetic"
  const headlineSize = HEADLINE_SIZES[size]
  ctx.font = `600 ${headlineSize}px ${fontFamily}`
  const lines = wrapLines(ctx, headline, POST_SIZE - PADDING * 2)
  const lineHeight = headlineSize * 1.1
  const headlineBottom = withSiteLink
    ? POST_SIZE - PADDING - SITE_LINK_SIZE - SITE_LINK_GAP
    : POST_SIZE - PADDING
  const headlineTop = headlineBottom - lines.length * lineHeight
  lines.forEach((line, index) => {
    ctx.fillText(line, PADDING, headlineTop + (index + 1) * lineHeight)
  })

  if (withSiteLink) {
    const prefix = "Mehr dazu auf "
    ctx.font = `400 ${SITE_LINK_SIZE}px ${fontFamily}`
    ctx.fillText(prefix, PADDING, POST_SIZE - PADDING)
    const prefixWidth = ctx.measureText(prefix).width
    ctx.font = `700 ${SITE_LINK_SIZE}px ${fontFamily}`
    ctx.fillText("baadertrading.de", PADDING + prefixWidth, POST_SIZE - PADDING)
  }

  ctx.font = `500 ${LABEL_SIZE}px ${fontFamily}`
  ctx.fillStyle = "rgba(255, 255, 255, 0.75)"
  ctx.fillText(label.toUpperCase(), PADDING, headlineTop - LABEL_SIZE)

  if (counter) {
    ctx.textAlign = "right"
    ctx.fillText(counter, POST_SIZE - PADDING, PADDING + LABEL_SIZE)
  }

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Export failed"))),
      "image/png",
    )
  })
}

export async function downloadPost(content: PostContent, filename: string) {
  const blob = await renderPost(content)
  const link = document.createElement("a")
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
  URL.revokeObjectURL(link.href)
}
