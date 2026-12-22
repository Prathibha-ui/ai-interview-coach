import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface AnswerPayload {
  questionId: string;
  question: string;
  rubric: string[];
  transcript: string;
  durationSeconds: number;
  fillerWordCount: number;
  wordsPerMinute: number;
  code?: string;
  testSummary?: string;
}

interface RequestBody {
  interviewType: string;
  answers: AnswerPayload[];
}

// "gemini-flash-latest" is Google's auto-updating alias — it always points
// at their current stable Flash model, so this won't 404 again next time
// Google retires a specific dated version.
const GEMINI_MODEL = "gemini-flash-latest";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

export async function POST(req: Request) {
  let body: RequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { interviewType, answers } = body;

  if (!answers || answers.length === 0) {
    return NextResponse.json({ error: "No answers were submitted." }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Server is missing GEMINI_API_KEY. Get a free key from aistudio.google.com, add it to .env.local, and restart the dev server.",
      },
      { status: 500 }
    );
  }

  const prompt = buildPrompt(interviewType, answers);

  let geminiRes: Response;
  try {
    geminiRes = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "x-goog-api-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          // Ask Gemini to return raw JSON directly — skips the need to
          // strip markdown code fences out of the response text.
          responseMimeType: "application/json",
        },
      }),
    });
  } catch {
    return NextResponse.json(
      { error: "Couldn't reach the scoring service. Check your connection and try again." },
      { status: 502 }
    );
  }

  if (!geminiRes.ok) {
    const errText = await geminiRes.text();
    return NextResponse.json(
      { error: `Scoring service returned an error: ${errText.slice(0, 300)}` },
      { status: 502 }
    );
  }

  const data = await geminiRes.json();
  const rawText: string =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

  const cleaned = rawText.replace(/```json/gi, "").replace(/```/g, "").trim();

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    return NextResponse.json(
      { error: "Couldn't parse the AI's response. Try generating the report again." },
      { status: 502 }
    );
  }

  return NextResponse.json(parsed);
}

function buildPrompt(interviewType: string, answers: AnswerPayload[]): string {
  const answerBlocks = answers
    .map(
      (a, i) => `
Question ${i + 1}: ${a.question}
Expected key points: ${a.rubric.join("; ")}
Candidate's spoken explanation: "${a.transcript || "(no verbal explanation given)"}"
${a.code !== undefined ? `Candidate's code:\n\`\`\`\n${a.code || "(no code written)"}\n\`\`\`` : ""}
${a.testSummary ? `Automated test results: ${a.testSummary}` : ""}
Duration: ${a.durationSeconds}s | Speaking pace: ${a.wordsPerMinute} words/min | Filler words detected: ${a.fillerWordCount}
`
    )
    .join("\n---\n");

  return `You are an expert ${interviewType} interviewer evaluating a candidate's mock interview. Judge how they'd actually come across to a real interviewer — content, structure, and delivery — not just whether facts are technically correct. Where a candidate's code and automated test results are provided, weigh the test pass rate heavily alongside code quality, edge-case handling, and time/space complexity.

${answerBlocks}

Evaluate the full interview and respond in JSON ONLY — no preamble, no markdown code fences — matching exactly this shape:
{
  "overallScore": number (1-10, one decimal place is fine),
  "summary": "2-3 sentence overall impression of the candidate",
  "strengths": ["specific strength referencing what they actually said", "..."],
  "improvements": ["specific, actionable improvement", "..."],
  "perQuestion": [
    { "questionIndex": 1, "score": number (1-10), "feedback": "1-2 sentences specific to their actual answer" }
  ]
}

If filler word counts or speaking pace are notably high or unusually low for any answer, call it out as one of the improvements with a concrete, practical tip (e.g. pausing silently instead of saying "um"). Keep the tone direct and specific but encouraging — like a good mentor, not harsh, and not empty praise.`;
}
