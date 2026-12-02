"use client"

import { useSyncExternalStore } from "react"
import { cn } from "@/app/lib/utils"
import {
  clearHistory,
  describeRequest,
  getHistory,
  getServerHistory,
  subscribeHistory,
  type JevHistoryEntry,
} from "@/lib/jev"

const timeFormat = new Intl.DateTimeFormat(undefined, {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
})

type JevHistoryProps = {
  activeId: string | null
  onSelect: (entry: JevHistoryEntry) => void
}

export default function JevHistory({ activeId, onSelect }: JevHistoryProps) {
  const history = useSyncExternalStore(
    subscribeHistory,
    getHistory,
    getServerHistory,
  )

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-zinc-200 dark:border-zinc-800">
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-zinc-200 px-4 dark:border-zinc-800">
        <h2 className="text-sm font-semibold">History</h2>
        {history.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            Clear
          </button>
        )}
      </header>

      {history.length === 0 && (
        <p className="p-4 text-xs text-zinc-500">Sent requests show up here.</p>
      )}

      <ol className="min-h-0 flex-1 overflow-y-auto">
        {history.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              onClick={() => onSelect(entry)}
              className={cn(
                "flex w-full flex-col gap-0.5 border-b border-zinc-100 px-4 py-2.5 text-left hover:bg-zinc-50 dark:border-zinc-900 dark:hover:bg-zinc-900",
                entry.id === activeId && "bg-zinc-100 dark:bg-zinc-900",
              )}
            >
              <span className="truncate font-mono text-xs">
                {describeRequest(entry.request)}
              </span>
              <span className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    entry.response.status < 400
                      ? "bg-emerald-500"
                      : "bg-red-500",
                  )}
                />
                {timeFormat.format(entry.sentAt)} ·{" "}
                {Math.round(entry.response.durationMs)} ms
              </span>
            </button>
          </li>
        ))}
      </ol>
    </aside>
  )
}
