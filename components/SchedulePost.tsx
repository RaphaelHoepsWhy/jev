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
      <div className="flex flex-col gap-2 bg-[#061633] p-6 text-sm text-white">
        <span>✓ Scheduled on {scheduled}</span>
        <button
          type="button"
          onClick={() => setScheduled(undefined)}
          className="cursor-pointer self-start text-white/70 underline underline-offset-4 hover:text-white"
        >
          Change
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 bg-[#061633] p-6 text-sm text-white [color-scheme:dark]">
      <span className="text-base">Post this</span>
      <div className="flex flex-wrap gap-2">
        <select
          value={channel}
          onChange={(event) => setChannel(event.target.value)}
          className="border border-white/30 bg-[#061633] p-2"
        >
          {CHANNELS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <input
          type="datetime-local"
          value={time}
          onChange={(event) => setTime(event.target.value)}
          className="border border-white/30 bg-transparent p-2"
        />
        <button
          type="button"
          onClick={() =>
            setScheduled(
              `${channel}, ${new Date(time).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" })}`,
            )
          }
          className="cursor-pointer bg-white px-4 py-2 text-[#061633] hover:bg-blue-100"
        >
          Schedule post
        </button>
      </div>
    </div>
  )
}
