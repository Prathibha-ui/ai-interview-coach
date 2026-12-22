"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import { Mic, Square, RotateCcw, Loader2, CheckCircle2, TrendingUp, Clock, Gauge, Play } from "lucide-react";
import { getFirebaseAuth } from "@/lib/firebase";
import { getInterviewType } from "@/lib/interviewTypes";
import { getQuestionBank, type Question, type CodeLanguage } from "@/lib/questionBank";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { countFillerWords, wordsPerMinute } from "@/lib/speechMetrics";
import type { InterviewReportData } from "@/lib/reportTypes";
import WaveformBackground from "@/components/WaveformBackground";
import CodeEditor from "@/components/CodeEditor";

interface CollectedAnswer {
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

type Phase = "checking-auth" | "intro" | "question" | "generating" | "report" | "submit-error";

export default function InterviewPage() {
  const params = useParams<{ type: string }>();
  const router = useRouter();
  const typeId = params.type;
  const interviewType = getInterviewType(typeId);
  const questions = getQuestionBank(typeId);

  const [phase, setPhase] = useState<Phase>("checking-auth");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<CollectedAnswer[]>([]);
  const [report, setReport] = useState<InterviewReportData | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (!u) {
        router.replace("/login");
        return;
      }
      setPhase((p) => (p === "checking-auth" ? "intro" : p));
    });
    return () => unsubscribe();
  }, [router]);

  if (!interviewType) {
    return (
      <main className="flex-1 flex items-center justify-center px-6 py-16 text-center">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
            That round doesn&apos;t exist
          </h1>
          <Link href="/dashboard" className="mt-6 inline-block text-[#d1a44a] hover:underline">
            ← Back to dashboard
          </Link>
        </div>
      </main>
    );
  }

  if (!questions) {
    return (
      <main className="flex-1 flex items-center justify-center px-6 py-16 text-center">
        <div className="max-w-md">
          <p className="text-sm text-white/50">{interviewType.label} interview</p>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold mt-2">
            Coming up next
          </h1>
          <p className="mt-3 text-white/60">
            The question set for this round is still being built.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 inline-block rounded-full border border-white/15 px-6 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/5"
          >
            ← Back to dashboard
          </Link>
        </div>
      </main>
    );
  }

  async function handleAnswerSubmit(
    transcript: string,
    durationSeconds: number,
    code?: string,
    testSummary?: string
  ) {
    const q = questions![questionIndex];
    const collected: CollectedAnswer = {
      questionId: q.id,
      question: q.text,
      rubric: q.rubric,
      transcript,
      durationSeconds: Math.round(durationSeconds),
      fillerWordCount: countFillerWords(transcript),
      wordsPerMinute: wordsPerMinute(transcript, durationSeconds),
      ...(code !== undefined ? { code } : {}),
      ...(testSummary !== undefined ? { testSummary } : {}),
    };

    const nextAnswers = [...answers, collected];
    setAnswers(nextAnswers);

    if (questionIndex + 1 < questions!.length) {
      setQuestionIndex((i) => i + 1);
      return;
    }

    // last question — generate the report
    setPhase("generating");
    setSubmitError(null);
    try {
      const res = await fetch("/api/interview/report", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ interviewType: interviewType!.label, answers: nextAnswers }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Something went wrong generating your report.");
        setPhase("submit-error");
        return;
      }
      setReport(data as InterviewReportData);
      setPhase("report");
    } catch {
      setSubmitError("Couldn't reach the server. Check your connection and try again.");
      setPhase("submit-error");
    }
  }

  async function retryReport() {
    setPhase("generating");
    setSubmitError(null);
    try {
      const res = await fetch("/api/interview/report", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ interviewType: interviewType!.label, answers }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Something went wrong generating your report.");
        setPhase("submit-error");
        return;
      }
      setReport(data as InterviewReportData);
      setPhase("report");
    } catch {
      setSubmitError("Couldn't reach the server. Check your connection and try again.");
      setPhase("submit-error");
    }
  }

  return (
    <main className="relative flex-1 px-6 py-12 sm:py-16">
      <WaveformBackground opacity={0.3} />

      <div className="relative z-10 mx-auto max-w-2xl">
        {phase === "checking-auth" && (
          <p className="text-center text-white/50 text-sm">Loading…</p>
        )}

        {phase === "intro" && (
          <IntroScreen
            typeLabel={interviewType.label}
            questionCount={questions.length}
            onStart={() => setPhase("question")}
          />
        )}

        {phase === "question" && (
          <>
            <div className="mb-6 flex items-center justify-between text-sm text-white/50">
              <span>{interviewType.label} interview</span>
              <span>
                Question {questionIndex + 1} of {questions.length}
              </span>
            </div>
            <QuestionCard
              key={questions[questionIndex].id}
              question={questions[questionIndex]}
              isLast={questionIndex + 1 === questions.length}
              onSubmit={handleAnswerSubmit}
            />
          </>
        )}

        {phase === "generating" && (
          <div className="glass-card rounded-2xl p-10 flex flex-col items-center text-center">
            <Loader2 className="animate-spin text-[#d1a44a]" size={28} />
            <p className="mt-4 text-white/70">
              Reading through your answers and putting the report together…
            </p>
          </div>
        )}

        {phase === "submit-error" && (
          <div className="glass-card rounded-2xl p-8 text-center">
            <p className="text-[#ff8b8b]">{submitError}</p>
            <button
              onClick={retryReport}
              className="mt-6 rounded-full bg-gradient-to-r from-[#d1a44a] to-[#8c4a56] px-6 py-2.5 font-medium text-[#131015]"
            >
              Try again
            </button>
          </div>
        )}

        {phase === "report" && report && (
          <ReportScreen typeLabel={interviewType.label} report={report} answers={answers} />
        )}
      </div>
    </main>
  );
}

function IntroScreen({
  typeLabel,
  questionCount,
  onStart,
}: {
  typeLabel: string;
  questionCount: number;
  onStart: () => void;
}) {
  return (
    <div className="glass-card rounded-2xl p-8 text-center">
      <p className="text-sm text-white/50">{typeLabel} interview</p>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold mt-2">
        {questionCount} questions
      </h1>
      <p className="mt-3 text-white/60">
        Answer out loud using your mic — you&apos;ll see your words appear live. Once
        you&apos;re done with all {questionCount}, you&apos;ll get a score and specific
        feedback, including things like filler words and pacing.
      </p>
      <p className="mt-3 text-xs text-white/40">
        Works best in Chrome or Edge. You&apos;ll be asked for microphone permission.
      </p>
      <button
        onClick={onStart}
        className="mt-8 rounded-full bg-gradient-to-r from-[#d1a44a] to-[#8c4a56] px-8 py-3 font-medium text-[#131015] transition-transform hover:scale-[1.02] active:scale-[0.98]"
      >
        Begin
      </button>
    </div>
  );
}

function QuestionCard({
  question,
  isLast,
  onSubmit,
}: {
  question: Question;
  isLast: boolean;
  onSubmit: (
    transcript: string,
    durationSeconds: number,
    code?: string,
    testSummary?: string
  ) => void;
}) {
  if (question.code) {
    return <CodeQuestionCard question={question} isLast={isLast} onSubmit={onSubmit} />;
  }
  return <VoiceQuestionCard question={question} isLast={isLast} onSubmit={onSubmit} />;
}

const LANGUAGE_OPTIONS: { id: CodeLanguage; label: string }[] = [
  { id: "javascript", label: "JavaScript" },
  { id: "python", label: "Python" },
  { id: "java", label: "Java" },
  { id: "cpp", label: "C++" },
];

interface TestResult {
  label: string;
  pass: boolean;
  detail: string;
}

function CodeQuestionCard({
  question,
  isLast,
  onSubmit,
}: {
  question: Question;
  isLast: boolean;
  onSubmit: (
    transcript: string,
    durationSeconds: number,
    code?: string,
    testSummary?: string
  ) => void;
}) {
  const codeConfig = question.code!;
  const [language, setLanguage] = useState<CodeLanguage>("javascript");
  const [code, setCode] = useState(codeConfig.starterCode.javascript);
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState<string | null>(null);
  const [results, setResults] = useState<TestResult[] | null>(null);

  function handleLanguageChange(lang: CodeLanguage) {
    setLanguage(lang);
    setCode(codeConfig.starterCode[lang]);
    setResults(null);
    setRunError(null);
  }

  async function handleRun() {
    setRunning(true);
    setRunError(null);
    setResults(null);
    try {
      const source = codeConfig.harness[language].replace("{{USER_CODE}}", code);
      const res = await fetch("/api/code/run", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ language, source }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRunError(data.error || "Something went wrong running your code.");
        return;
      }
      if (data.compileOutput) {
        setRunError(`Compile error:\n${data.compileOutput}`);
        return;
      }
      if (data.stderr) {
        setRunError(`Runtime error:\n${data.stderr}`);
        return;
      }
      const lines = (data.stdout as string)
        .split("\n")
        .map((l: string) => l.trim())
        .filter(Boolean);
      const parsed: TestResult[] = codeConfig.testCaseLabels.map((label, i) => {
        const line = lines[i] ?? "FAIL: no output";
        return { label, pass: line.startsWith("PASS"), detail: line };
      });
      setResults(parsed);
    } catch {
      setRunError("Couldn't reach the code execution service. Check your connection and try again.");
    } finally {
      setRunning(false);
    }
  }

  function handleContinue() {
    const passCount = results?.filter((r) => r.pass).length;
    const testSummary =
      results && passCount !== undefined
        ? `${passCount}/${results.length} test cases passed (${language})`
        : `Not run before continuing (${language})`;
    onSubmit("", 0, code, testSummary);
  }

  const canContinue = code.trim().length > 0;

  return (
    <div className="glass-card rounded-2xl p-8">
      <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold leading-snug">
        {question.text}
      </h2>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-xs font-medium text-white/50">Your code</p>
        <select
          value={language}
          onChange={(e) => handleLanguageChange(e.target.value as CodeLanguage)}
          className="rounded-lg border border-white/15 bg-black/30 px-3 py-1.5 text-xs text-white/80 outline-none"
        >
          {LANGUAGE_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id} className="bg-[#131015]">
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-2">
        <CodeEditor value={code} onChange={setCode} language={language} />
      </div>

      {runError && (
        <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-[#ff8b8b]/30 bg-[#ff8b8b]/10 p-3 text-xs text-[#ff8b8b]">
          {runError}
        </pre>
      )}

      {results && (
        <div className="mt-4 space-y-2">
          <p className="text-xs font-medium text-white/50">
            {results.filter((r) => r.pass).length}/{results.length} tests passed
          </p>
          {results.map((r, i) => (
            <div
              key={i}
              className="flex items-start gap-2 rounded-lg border px-3 py-2 text-xs"
              style={{
                borderColor: r.pass ? "#8ce8b040" : "#e08a8a40",
                background: r.pass ? "#8ce8b010" : "#e08a8a10",
              }}
            >
              <span style={{ color: r.pass ? "#8ce8b0" : "#e08a8a" }}>
                {r.pass ? "✓" : "✗"}
              </span>
              <div>
                <p className="text-white/70">{r.label}</p>
                {!r.pass && <p className="mt-0.5 text-white/40">{r.detail}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-center justify-between">
        <button
          onClick={handleRun}
          disabled={running || code.trim().length === 0}
          className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 disabled:opacity-40"
        >
          {running ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />}
          {running ? "Running…" : "Run"}
        </button>

        <button
          onClick={handleContinue}
          disabled={!canContinue}
          className="rounded-full bg-gradient-to-r from-[#d1a44a] to-[#8c4a56] px-6 py-2.5 text-sm font-medium text-[#131015] disabled:opacity-30 disabled:cursor-not-allowed"
        >
          {isLast ? "Finish & get feedback" : "Continue"}
        </button>
      </div>
    </div>
  );
}

function VoiceQuestionCard({
  question,
  isLast,
  onSubmit,
}: {
  question: Question;
  isLast: boolean;
  onSubmit: (transcript: string, durationSeconds: number) => void;
}) {
  const { transcript, listening, isSupported, micError, start, stop, reset } =
    useSpeechRecognition();

  const [recordingState, setRecordingState] = useState<"idle" | "recording" | "stopped">(
    isSupported ? "idle" : "stopped"
  );
  const [editableAnswer, setEditableAnswer] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const startTimeRef = useRef<number>(0);
  const durationRef = useRef<number>(0);

  useEffect(() => {
    if (recordingState !== "recording") return;
    const interval = setInterval(() => {
      setElapsed(Math.round((Date.now() - startTimeRef.current) / 1000));
    }, 250);
    return () => clearInterval(interval);
  }, [recordingState]);

  // For unsupported browsers, start a loose timer as soon as the card mounts.
  useEffect(() => {
    if (!isSupported) {
      startTimeRef.current = Date.now();
    }
  }, [isSupported]);

  function handleStart() {
    reset();
    setEditableAnswer("");
    startTimeRef.current = Date.now();
    setRecordingState("recording");
    start();
  }

  function handleStop() {
    stop();
    durationRef.current = (Date.now() - startTimeRef.current) / 1000;
    setEditableAnswer(transcript);
    setRecordingState("stopped");
  }

  function handleReRecord() {
    reset();
    setEditableAnswer("");
    setElapsed(0);
    setRecordingState("idle");
  }

  function handleContinue() {
    const duration = isSupported
      ? durationRef.current
      : (Date.now() - startTimeRef.current) / 1000;
    onSubmit(editableAnswer.trim(), duration);
  }

  const canContinue = editableAnswer.trim().length > 0 && recordingState !== "recording";

  return (
    <div className="glass-card rounded-2xl p-8">
      <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold leading-snug">
        {question.text}
      </h2>

      {micError && <p className="mt-3 text-sm text-[#ff8b8b]">{micError}</p>}

      {!isSupported && (
        <p className="mt-3 text-xs text-white/40">
          Your browser doesn&apos;t support live speech-to-text — type your answer instead.
        </p>
      )}

      <div className="mt-5">
        {isSupported && recordingState !== "stopped" ? (
          <div className="rounded-xl border border-white/10 bg-black/20 p-4 min-h-[100px] text-white/80 text-sm leading-relaxed">
            {transcript || (
              <span className="text-white/30">
                {recordingState === "recording"
                  ? "Listening…"
                  : "Your answer will appear here as you speak."}
              </span>
            )}
          </div>
        ) : (
          <textarea
            value={editableAnswer}
            onChange={(e) => setEditableAnswer(e.target.value)}
            rows={5}
            placeholder="Type your answer here…"
            className="w-full rounded-xl border border-white/10 bg-black/20 p-4 text-sm leading-relaxed text-white/90 outline-none focus:border-[#d1a44a]/50 resize-none"
          />
        )}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {isSupported && recordingState === "idle" && (
            <button
              onClick={handleStart}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d1a44a] to-[#8c4a56] px-5 py-2.5 text-sm font-medium text-[#131015]"
            >
              <Mic size={16} /> Start recording
            </button>
          )}

          {isSupported && recordingState === "recording" && (
            <button
              onClick={handleStop}
              className="flex items-center gap-2 rounded-full border border-[#ff8b8b]/50 bg-[#ff8b8b]/10 px-5 py-2.5 text-sm font-medium text-[#ff8b8b]"
            >
              <Square size={14} /> Stop · {elapsed}s
            </button>
          )}

          {isSupported && recordingState === "stopped" && (
            <button
              onClick={handleReRecord}
              className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:bg-white/5"
            >
              <RotateCcw size={14} /> Re-record
            </button>
          )}
        </div>

        <button
          onClick={handleContinue}
          disabled={!canContinue}
          className="rounded-full bg-gradient-to-r from-[#d1a44a] to-[#8c4a56] px-6 py-2.5 text-sm font-medium text-[#131015] disabled:opacity-30 disabled:cursor-not-allowed"
        >
          {isLast ? "Finish & get feedback" : "Continue"}
        </button>
      </div>
    </div>
  );
}

function scoreColor(score: number): string {
  if (score >= 7.5) return "#8ce8b0";
  if (score >= 5) return "#d1a44a";
  return "#e08a8a";
}

function ScoreRing({ score }: { score: number }) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(1, score / 10));
  const offset = circumference * (1 - pct);
  const color = scoreColor(score);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={140} height={140} viewBox="0 0 140 140" className="-rotate-90">
        <circle
          cx={70}
          cy={70}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={10}
        />
        <circle
          cx={70}
          cy={70}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.16,1,0.3,1)" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span
          className="font-[family-name:var(--font-display)] text-4xl font-semibold"
          style={{ color }}
        >
          {score}
        </span>
        <span className="text-xs text-white/40">out of 10</span>
      </div>
    </div>
  );
}

function ReportScreen({
  typeLabel,
  report,
  answers,
}: {
  typeLabel: string;
  report: InterviewReportData;
  answers: CollectedAnswer[];
}) {
  const totalFillerWords = answers.reduce((sum, a) => sum + a.fillerWordCount, 0);
  const paceValues = answers.filter((a) => a.wordsPerMinute > 0).map((a) => a.wordsPerMinute);
  const avgPace = paceValues.length
    ? Math.round(paceValues.reduce((a, b) => a + b, 0) / paceValues.length)
    : 0;
  const totalSeconds = answers.reduce((sum, a) => sum + a.durationSeconds, 0);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const remainderSeconds = totalSeconds % 60;

  return (
    <div>
      <div className="glass-card fade-up rounded-2xl p-8 text-center mb-6">
        <p className="text-sm text-white/50">{typeLabel} interview — results</p>
        <div className="mt-5 flex justify-center">
          <ScoreRing score={report.overallScore} />
        </div>
        <p className="mt-5 text-white/70 max-w-md mx-auto">{report.summary}</p>
      </div>

      <div
        className="glass-card fade-up rounded-2xl p-6 mb-6 grid grid-cols-3 gap-4 text-center"
        style={{ animationDelay: "80ms" }}
      >
        <div className="flex flex-col items-center gap-1.5">
          <Clock size={18} className="text-white/40" />
          <span className="font-[family-name:var(--font-display)] text-lg font-semibold">
            {totalMinutes}:{remainderSeconds.toString().padStart(2, "0")}
          </span>
          <span className="text-xs text-white/40">total speaking time</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 border-x border-white/10">
          <Gauge size={18} className="text-white/40" />
          <span className="font-[family-name:var(--font-display)] text-lg font-semibold">
            {avgPace || "—"}
          </span>
          <span className="text-xs text-white/40">avg words/min</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <span
            className="text-lg"
            style={{ color: totalFillerWords > answers.length * 3 ? "#e08a8a" : "#8ce8b0" }}
          >
            ●
          </span>
          <span className="font-[family-name:var(--font-display)] text-lg font-semibold">
            {totalFillerWords}
          </span>
          <span className="text-xs text-white/40">filler words</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="glass-card fade-up rounded-2xl p-6" style={{ animationDelay: "140ms" }}>
          <h3 className="flex items-center gap-2 font-[family-name:var(--font-display)] font-semibold text-[#8ce8b0]">
            <CheckCircle2 size={18} /> What worked
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-white/70">
            {report.strengths.map((s, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-[#8ce8b0] mt-0.5">•</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card fade-up rounded-2xl p-6" style={{ animationDelay: "200ms" }}>
          <h3 className="flex items-center gap-2 font-[family-name:var(--font-display)] font-semibold text-[#d1a44a]">
            <TrendingUp size={18} /> What to improve
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-white/70">
            {report.improvements.map((s, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-[#d1a44a] mt-0.5">•</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="glass-card fade-up rounded-2xl p-6 mb-8" style={{ animationDelay: "260ms" }}>
        <h3 className="font-[family-name:var(--font-display)] font-semibold mb-4">
          Question by question
        </h3>
        <div className="space-y-4">
          {report.perQuestion.map((q) => {
            const color = scoreColor(q.score);
            return (
              <div
                key={q.questionIndex}
                className="border-t border-white/10 pt-4 first:border-0 first:pt-0"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/50">Question {q.questionIndex}</span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                    style={{ color, background: `${color}1a`, border: `1px solid ${color}40` }}
                  >
                    {q.score}/10
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-white/70">{q.feedback}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/dashboard"
          className="inline-block rounded-full border border-white/15 px-6 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/5"
        >
          ← Back to dashboard
        </Link>
      </div>
    </div>
  );
}
