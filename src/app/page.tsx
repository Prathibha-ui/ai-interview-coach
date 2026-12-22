import Link from "next/link";
import WaveformBackground from "@/components/WaveformBackground";
import NameReveal from "@/components/NameReveal";

export default function LandingPage() {
  return (
    <main className="relative flex-1 flex flex-col items-center justify-center px-6 py-24 overflow-hidden">
      <WaveformBackground />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
        <NameReveal />

        <p
          className="fade-up mt-6 font-[family-name:var(--font-body)] text-base sm:text-lg text-white/70"
          style={{ animationDelay: "700ms" }}
        >
          Mock interviews that score every answer and adapt the next
          question — HR, Technical, DSA, OOP, DBMS.
        </p>

        <div
          className="fade-up mt-10 flex flex-col sm:flex-row gap-4"
          style={{ animationDelay: "900ms" }}
        >
          <Link
            href="/signup"
            className="rounded-full bg-gradient-to-r from-[#d1a44a] to-[#8c4a56] px-8 py-3 font-medium text-[#131015] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Get started
          </Link>
          <Link
            href="/login"
            className="rounded-full border border-white/20 px-8 py-3 font-medium text-white/90 backdrop-blur-sm transition-colors hover:bg-white/5"
          >
            Log in
          </Link>
        </div>
      </div>
    </main>
  );
}
