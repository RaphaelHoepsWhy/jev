import { experimental_evaluate, type Experimental_EvaluationQuestion } from "ai"

// Playground passthrough: forwards any jev request and returns the full result.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (typeof body !== "object" || body === null || !("state" in body)) {
    return Response.json(
      { error: { name: "InvalidRequest", message: "Missing state" } },
      { status: 400 },
    )
  }
  if (typeof body.questions !== "object" || body.questions === null) {
    return Response.json(
      { error: { name: "InvalidRequest", message: "Missing questions" } },
      { status: 400 },
    )
  }

  try {
    const result = await experimental_evaluate({
      model: "typesafe-ai/jev",
      state: body.state,
      questions: body.questions as Record<
        string,
        Experimental_EvaluationQuestion
      >,
      abortSignal: request.signal,
    })
    return Response.json(result)
  } catch (error) {
    const { name, message } =
      error instanceof Error ? error : new Error(String(error))
    return Response.json({ error: { name, message } }, { status: 500 })
  }
}
