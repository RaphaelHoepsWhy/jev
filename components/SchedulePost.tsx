"use client"

import { useState } from "react"

const CHANNELS = ["Instagram", "LinkedIn"]

function getDefaultTime() {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000)
  tomorrow.setHours(9, 0, 0, 0)
  // datetime-local expects local time without a timezone suffix
  const offset = tomorrow.getTimezoneOffset() * 60 * 1000
  return new Date(tomorrow.getTime() - offset).toISOString().slice(0, 16)
}

// Demo only: nothing is sent anywhere.
export default function SchedulePost() {
  const [time, setTime] = useState(getDefaultTime)
  const [channel, setChannel] = useState(CHANNELS[0])
  const [scheduled, setScheduled] = useState<string>()

  if (scheduled) {
    return (
      <div className="flex flex-col gap-2 border border-neutral-900 p-4 text-sm">
        <span>✓ Scheduled on {scheduled}</span>
        <button
          type="button"
          onClick={() => setScheduled(undefined)}
          className="cursor-pointer self-start text-neutral-500 underline underline-offset-4"
        >
          Change
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 border border-neutral-200 p-4 text-sm">
      <span className="text-neutral-500">Schedule</span>
      <div className="flex flex-wrap gap-2">
        <select
          value={channel}
          onChange={(event) => setChannel(event.target.value)}
          className="border border-neutral-200 p-2"
        >
          {CHANNELS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <input
          type="datetime-local"
          value={time}
          onChange={(event) => setTime(event.target.value)}
          className="border border-neutral-200 p-2"
        />
        <button
          type="button"
          onClick={() =>
            setScheduled(
              `${channel}, ${new Date(time).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" })}`,
            )
          }
          className="cursor-pointer bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-700"
        >
          Schedule post
        </button>
      </div>
    </div>
  )
}
