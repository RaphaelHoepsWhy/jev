"use client"

import { useRef, type KeyboardEvent } from "react"
import JsonCode from "@/components/JsonCode"

const INDENT = "  "
const CODE_CLASS =
  "m-0 p-4 font-mono text-[13px] leading-5 whitespace-pre [tab-size:2]"

type JsonEditorProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
}

// A textarea over a highlighted copy of its text, so typing stays native.
export default function JsonEditor({
  value,
  onChange,
  onSubmit,
}: JsonEditorProps) {
  const highlightRef = useRef<HTMLPreElement>(null)

  function syncScroll(textarea: HTMLTextAreaElement) {
    if (!highlightRef.current) return
    highlightRef.current.scrollTop = textarea.scrollTop
    highlightRef.current.scrollLeft = textarea.scrollLeft
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      onSubmit()
      return
    }
    if (event.key !== "Tab" || event.shiftKey) return

    event.preventDefault()
    // execCommand keeps the native undo stack, unlike setting the value
    document.execCommand("insertText", false, INDENT)
  }

  return (
    <div className="relative min-h-0 flex-1">
      <pre
        ref={highlightRef}
        aria-hidden
        className={`${CODE_CLASS} absolute inset-0 overflow-hidden`}
      >
        <JsonCode code={value} />
        {/* keeps a trailing newline as tall as in the textarea */}{" "}
      </pre>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        onScroll={(event) => syncScroll(event.currentTarget)}
        name="request"
        aria-label="jev request"
        spellCheck={false}
        autoCorrect="off"
        autoCapitalize="off"
        wrap="off"
        className={`${CODE_CLASS} absolute inset-0 resize-none overflow-auto bg-transparent text-transparent caret-zinc-900 outline-none selection:bg-sky-200/60 dark:caret-zinc-100 dark:selection:bg-sky-800/60`}
      />
    </div>
  )
}
