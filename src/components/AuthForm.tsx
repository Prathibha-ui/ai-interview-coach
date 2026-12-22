"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase";
import WaveformBackground from "@/components/WaveformBackground";

type Mode = "login" | "signup";

const COPY: Record<
  Mode,
  { heading: string; sub: string; cta: string; switchText: string; switchHref: string; switchCta: string }
> = {
  login: {
    heading: "Welcome back",
    sub: "Pick up where you left off.",
    cta: "Log in",
    switchText: "New to IntervAI?",
    switchHref: "/signup",
    switchCta: "Create an account",
  },
  signup: {
    heading: "Create your account",
    sub: "Set up in a minute, no card needed.",
    cta: "Get started",
    switchText: "Already have an account?",
    switchHref: "/login",
    switchCta: "Log in",
  },
};

export default function AuthForm({ mode }: { mode: Mode }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const copy = COPY[mode];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const auth = getFirebaseAuth();
      if (mode === "signup") {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      router.push("/dashboard");
    } catch (err) {
      setError(readableAuthError(err));
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setError(null);
    setLoading(true);
    try {
      const auth = getFirebaseAuth();
      await signInWithPopup(auth, new GoogleAuthProvider());
      router.push("/dashboard");
    } catch (err) {
      setError(readableAuthError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex-1 flex items-center justify-center px-6 py-16">
      <WaveformBackground />

      <div className="relative z-10 w-full max-w-sm">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] font-semibold text-xl mb-8 inline-block"
        >
          IntervAI
        </Link>

        <div className="glass-card rounded-2xl p-8">
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
            {copy.heading}
          </h1>
          <p className="mt-1 text-sm text-white/60">{copy.sub}</p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="text-white/70">Email</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 outline-none transition-colors focus:border-[#d1a44a]/60"
                placeholder="you@example.com"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm">
              <span className="text-white/70">Password</span>
              <input
                type="password"
                required
                minLength={6}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 outline-none transition-colors focus:border-[#d1a44a]/60"
                placeholder="At least 6 characters"
              />
            </label>

            {error && (
              <p className="text-sm text-[#ff8b8b]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 rounded-full bg-gradient-to-r from-[#d1a44a] to-[#8c4a56] px-6 py-2.5 font-medium text-[#131015] transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:hover:scale-100"
            >
              {loading ? "Please wait…" : copy.cta}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-white/40">or</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-6 py-2.5 font-medium text-white/90 transition-colors hover:bg-white/[0.08] disabled:opacity-60"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84c-.21 1.13-.84 2.09-1.8 2.73v2.27h2.91c1.7-1.57 2.69-3.88 2.69-6.64z"
              />
              <path
                fill="#34A853"
                d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.27c-.81.54-1.84.86-3.05.86-2.35 0-4.34-1.58-5.05-3.71H.96v2.34C2.44 15.98 5.48 18 9 18z"
              />
              <path
                fill="#FBBC05"
                d="M3.95 10.7c-.18-.54-.28-1.11-.28-1.7s.1-1.16.28-1.7V4.96H.96A8.996 8.996 0 000 9c0 1.45.35 2.83.96 4.04l2.99-2.34z"
              />
              <path
                fill="#EA4335"
                d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0 5.48 0 2.44 2.02.96 4.96l2.99 2.34C4.66 5.16 6.65 3.58 9 3.58z"
              />
            </svg>
            Continue with Google
          </button>

          <p className="mt-6 text-center text-sm text-white/60">
            {copy.switchText}{" "}
            <Link href={copy.switchHref} className="text-[#d1a44a] hover:underline">
              {copy.switchCta}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

function readableAuthError(err: unknown): string {
  const code =
    typeof err === "object" && err !== null && "code" in err
      ? String((err as { code: unknown }).code)
      : "";

  switch (code) {
    case "auth/email-already-in-use":
      return "That email's already registered — try logging in instead.";
    case "auth/invalid-email":
      return "That email address doesn't look right.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Email or password is incorrect.";
    case "auth/popup-closed-by-user":
      return "Sign-in was closed before finishing — try again.";
    case "auth/account-exists-with-different-credential":
      return "That email is already registered a different way — try logging in with email/password instead.";
    case "auth/api-key-not-valid.-please-pass-a-valid-api-key.":
    case "auth/invalid-api-key":
      return "Firebase isn't configured yet — add your project keys to .env.local.";
    default:
      return "Something went wrong. Please try again.";
  }
}
