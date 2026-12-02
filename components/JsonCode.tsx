const TOKEN_PATTERN =
  /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g

type JsonCodeProps = {
  code: string
}

// Highlights JSON tokens, and stays readable while the JSON is still invalid.
export default function JsonCode({ code }: JsonCodeProps) {
  const parts = []
  let lastIndex = 0

  for (const match of code.matchAll(TOKEN_PATTERN)) {
    const [token, string, colon, literal, number] = match
    if (match.index > lastIndex) parts.push(code.slice(lastIndex, match.index))
    lastIndex = match.index + token.length

    if (string && colon) {
      parts.push(
        <span key={match.index}>
          <span className="text-sky-700 dark:text-sky-300">{string}</span>
          {colon}
        </span>,
      )
      continue
    }
    if (string) {
      parts.push(
        <span
          key={match.index}
          className="text-emerald-700 dark:text-emerald-300"
        >
          {string}
        </span>,
      )
      continue
    }
    if (literal) {
      parts.push(
        <span
          key={match.index}
          className="text-violet-600 dark:text-violet-300"
        >
          {literal}
        </span>,
      )
      continue
    }
    parts.push(
      <span key={match.index} className="text-amber-600 dark:text-amber-300">
        {number}
      </span>,
    )
  }
  parts.push(code.slice(lastIndex))

  return <>{parts}</>
}
