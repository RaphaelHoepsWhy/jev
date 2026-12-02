export type JevQuestionType = "choice" | "score" | "boolean"

export type JevResponse = {
  status: number
  durationMs: number
  body: unknown
}

export type JevHistoryEntry = {
  id: string
  sentAt: number
  request: string
  response: JevResponse
}

function toJson(value: unknown) {
  return JSON.stringify(value, null, 2)
}

export const JEV_TEMPLATES: Record<JevQuestionType, string> = {
  choice: toJson({
    state:
      "My running shoes arrived in the wrong size. Can I swap them for a size 10?",
    questions: {
      department: {
        type: "choice",
        instructions: "Which team should handle this?",
        criteria: {
          returns: "Exchanges, wrong or damaged items",
          shipping: "Delivery status, delays, lost packages",
          billing: "Charges, invoices, payment problems",
        },
      },
    },
  }),
  score: toJson({
    state:
      "The app crashes whenever I upload a large photo. Resizing it first works.",
    questions: {
      severity: {
        type: "score",
        instructions: "How severe is the issue?",
        criteria: ["Cosmetic", "Workaround exists", "Blocking, no workaround"],
      },
    },
  }),
  boolean: toJson({
    state: "I was charged twice this month. Please refund the extra charge.",
    questions: {
      requestsRefund: {
        type: "boolean",
        instructions: "Is the customer asking for money back?",
        criteria: {
          true: "Asks for a refund, reimbursement or chargeback",
          false: "Anything else",
        },
      },
    },
  }),
}

const HISTORY_KEY = "jev-demo-history"
const MAX_HISTORY = 100
const EMPTY_HISTORY: JevHistoryEntry[] = []

const listeners = new Set<() => void>()
let cachedRaw: string | null = null
let cachedHistory = EMPTY_HISTORY

function readRaw() {
  try {
    return localStorage.getItem(HISTORY_KEY)
  } catch {
    return null
  }
}

export function getHistory() {
  const raw = readRaw()
  if (raw === cachedRaw) return cachedHistory

  cachedRaw = raw
  try {
    cachedHistory = raw ? JSON.parse(raw) : EMPTY_HISTORY
  } catch {
    cachedHistory = EMPTY_HISTORY
  }
  return cachedHistory
}

export function getServerHistory() {
  return EMPTY_HISTORY
}

export function subscribeHistory(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

function writeHistory(history: JevHistoryEntry[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
  } catch {
    // storage full or blocked, the entry is dropped
  }
  listeners.forEach((listener) => listener())
}

export function addHistoryEntry(entry: JevHistoryEntry) {
  writeHistory([entry, ...getHistory()].slice(0, MAX_HISTORY))
}

export function clearHistory() {
  writeHistory(EMPTY_HISTORY)
}

// Short label for a request: its question ids, or a hint why it has none.
export function describeRequest(request: string) {
  try {
    const questions = Object.keys(JSON.parse(request).questions ?? {})
    return questions.length > 0 ? questions.join(", ") : "no questions"
  } catch {
    return "invalid JSON"
  }
}
