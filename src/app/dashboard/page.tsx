"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import {
  MessageCircle,
  Cpu,
  GitBranch,
  Layers,
  Database,
  type LucideIcon,
} from "lucide-react";
import { getFirebaseAuth } from "@/lib/firebase";
import { INTERVIEW_TYPES, type InterviewTypeId } from "@/lib/interviewTypes";
import WaveformBackground from "@/components/WaveformBackground";

const ICONS: Record<InterviewTypeId, LucideIcon> = {
  hr: MessageCircle,
  technical: Cpu,
  dsa: GitBranch,
  oop: Layers,
  dbms: Database,
};

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (!u) {
        router.replace("/login");
        return;
      }
      setUser(u);
      setCheckingAuth(false);
    });
    return () => unsubscribe();
  }, [router]);

  async function handleSignOut() {
    const auth = getFirebaseAuth();
    await signOut(auth);
    router.replace("/login");
  }

  if (checkingAuth) {
    return (
      <main className="flex-1 flex items-center justify-center">
        <p className="text-white/50 text-sm">Loading…</p>
      </main>
    );
  }

  const firstName =
    user?.displayName?.split(" ")[0] || user?.email?.split("@")[0] || "there";

  return (
    <main className="relative flex-1 px-6 py-12 sm:py-16">
      <WaveformBackground opacity={0.35} />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="glass-card rounded-2xl px-6 py-6 sm:px-8 sm:py-7 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm text-white/50">Welcome back</p>
            <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold mt-1">
              Hey, {firstName}
            </h1>
            <p className="mt-2 text-sm text-white/50">
              0 sessions completed — pick a round below to start your first.
            </p>
          </div>
          <button
            onClick={handleSignOut}
            className="self-start sm:self-auto rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:bg-white/5 whitespace-nowrap"
          >
            Sign out
          </button>
        </div>

        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-medium text-white/80">
            Choose a round
          </h2>
          <span className="text-xs text-white/40">
            {INTERVIEW_TYPES.length} interview types
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INTERVIEW_TYPES.map((type) => {
            const Icon = ICONS[type.id];
            return (
              <Link
                key={type.id}
                href={`/interview/${type.id}`}
                className="glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-6"
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{
                    background: `${type.accent}22`,
                    border: `1px solid ${type.accent}45`,
                  }}
                >
                  <Icon size={20} color={type.accent} strokeWidth={1.75} />
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold mt-4">
                  {type.label}
                </h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">
                  {type.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {type.focus.map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-white/50"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between text-xs text-white/40">
                  <span>{type.questionCount} questions</span>
                  <span
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                    style={{ color: type.accent }}
                  >
                    Start →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
