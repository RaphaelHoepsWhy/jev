"use client"

import { useState } from "react"
import JevHistory from "@/components/JevHistory"
import JsonCode from "@/components/JsonCode"
import JsonEditor from "@/components/JsonEditor"
import {
  addHistoryEntry,
  JEV_TEMPLATES,
  type JevHistoryEntry,
  type JevQuestionType,
  type JevResponse,
} from "@/lib/jev"

const BUTTON_CLASS =
  "rounded-md border border-zinc-300 px-2.5 py-1 font-mono text-xs hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"

function getParseError(request: string) {
  try {
    JSON.parse(request)
    return null
  } catch (error) {
    return error instanceof Error ? error.message : String(error)
  }
}

export default function JevPlayground() {
  const [request, setRequest] = useState(JEV_TEMPLATES.choice)
  const [response, setResponse] = useState<JevResponse | null>(null)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)

  const parseError = getParseError(request)

  function changeRequest(text: string) {
    setRequest(text)
    setActiveId(null)
  }

  function selectEntry(entry: JevHistoryEntry) {
    setRequest(entry.request)
    setResponse(entry.response)
    setActiveId(entry.id)
  }

  async function send() {
    if (isPending) return
    if (parseError) {
      setActiveId(null)
      setResponse({
        status: 0,
        durationMs: 0,
        body: { error: { name: "InvalidJSON", message: parseError } },
      })
      return
    }

    setIsPending(true)
    setResponse(null)
    const startedAt = performance.now()
    const nextResponse = await fetch("/api/jev", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: request,
    })
      .then(async (result) => ({
        status: result.status,
        durationMs: performance.now() - startedAt,
        body: await result.json().catch(() => null),
      }))
      .catch((error: unknown) => ({
        status: 0,
        durationMs: performance.now() - startedAt,
        body: { error: { name: "NetworkError", message: String(error) } },
      }))

    const entry = {
      id: crypto.randomUUID(),
      sentAt: Date.now(),
      request,
      response: nextResponse,
    }
    addHistoryEntry(entry)
    setResponse(nextResponse)
    setActiveId(entry.id)
    setIsPending(false)
  }

  return (
    <main className="flex h-dvh w-full font-sans">
      <JevHistory activeId={activeId} onSelect={selectEntry} />

      <section className="flex min-w-0 flex-1 flex-col border-r border-zinc-200 dark:border-zinc-800">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b border-zinc-200 px-4 dark:border-zinc-800">
          <h2 className="mr-auto text-sm font-semibold">Request</h2>
          <span className="text-xs text-zinc-500">Templates</span>
          {(Object.keys(JEV_TEMPLATES) as JevQuestionType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => changeRequest(JEV_TEMPLATES[type])}
              className={BUTTON_CLASS}
            >
              {type}
            </button>
          ))}
          <button
            type="button"
            onClick={send}
            disabled={isPending}
            className="ml-2 rounded-md bg-zinc-900 px-3 py-1 text-xs font-medium text-white disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900"
          >
            {isPending ? "Sending…" : "Send ⌘↵"}
          </button>
        </header>

        <JsonEditor value={request} onChange={changeRequest} onSubmit={send} />

        {parseError && (
          <p className="shrink-0 border-t border-zinc-200 px-4 py-2 font-mono text-xs text-red-600 dark:border-zinc-800 dark:text-red-400">
            {parseError}
          </p>
        )}
      </section>

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-3 border-b border-zinc-200 px-4 dark:border-zinc-800">
          <h2 className="mr-auto text-sm font-semibold">Response</h2>
          {response && (
            <span className="font-mono text-xs text-zinc-500">
              {response.status || "failed"} · {Math.round(response.durationMs)}{" "}
              ms
            </span>
          )}
        </header>

        <pre className="m-0 min-h-0 flex-1 overflow-auto p-4 font-mono text-[13px] leading-5 break-words whitespace-pre-wrap">
          {response && (
            <JsonCode code={JSON.stringify(response.body, null, 2)} />
          )}
          {!response && (
            <span className="text-zinc-500">
              {isPending
                ? "Waiting for jev…"
                : "Send a request to see the response."}
            </span>
          )}
        </pre>
      </section>
    </main>
  )
}
