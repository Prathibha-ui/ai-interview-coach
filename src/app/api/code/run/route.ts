import { NextResponse } from "next/server";

export const runtime = "nodejs";

const LANGUAGE_IDS: Record<string, number> = {
  javascript: 63, // Node.js
  python: 71,
  java: 62,
  cpp: 54,
};

export async function POST(req: Request) {
  let body: { language: string; source: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { language, source } = body;
  const languageId = LANGUAGE_IDS[language];
  if (!languageId) {
    return NextResponse.json({ error: "Unsupported language." }, { status: 400 });
  }

  const apiKey = process.env.JUDGE0_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Server is missing JUDGE0_API_KEY. Get a free key from rapidapi.com (search 'Judge0 CE', subscribe to the free Basic plan), add it to .env.local, and restart the dev server.",
      },
      { status: 500 }
    );
  }

  let judgeRes: Response;
  try {
    judgeRes = await fetch(
      "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true",
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "X-RapidAPI-Key": apiKey,
          "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
        },
        body: JSON.stringify({
          source_code: source,
          language_id: languageId,
        }),
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Couldn't reach the code execution service. Check your connection and try again." },
      { status: 502 }
    );
  }

  if (!judgeRes.ok) {
    const errText = await judgeRes.text();
    return NextResponse.json(
      { error: `Code execution service returned an error: ${errText.slice(0, 300)}` },
      { status: 502 }
    );
  }

  const data = await judgeRes.json();

  return NextResponse.json({
    stdout: data.stdout ?? "",
    stderr: data.stderr ?? "",
    compileOutput: data.compile_output ?? "",
    status: data.status?.description ?? "Unknown",
  });
}
