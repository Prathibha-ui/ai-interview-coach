const LETTERS = ["I", "n", "t", "e", "r", "v", "A", "I"];
// relative bar heights per letter, evocative of a live level meter — not random, just uneven
const BAR_HEIGHTS = [0.5, 0.8, 0.6, 1, 0.7, 0.9, 1, 0.55];

export default function NameReveal() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-end gap-[2px] sm:gap-1 mb-3" aria-hidden="true">
        {LETTERS.map((_, i) => (
          <span
            key={i}
            className="eq-bar block w-[3px] sm:w-1 rounded-full bg-gradient-to-t from-[#8c4a56] to-[#d1a44a]"
            style={{
              height: `${BAR_HEIGHTS[i] * 22}px`,
              animationDelay: `${i * 70}ms`,
            }}
          />
        ))}
      </div>

      <h1
        className="font-[family-name:var(--font-display)] font-semibold tracking-tight text-6xl sm:text-8xl leading-none"
        aria-label="IntervAI"
      >
        {LETTERS.map((letter, i) => (
          <span
            key={i}
            className="letter-rise"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            {letter}
          </span>
        ))}
      </h1>
    </div>
  );
}
