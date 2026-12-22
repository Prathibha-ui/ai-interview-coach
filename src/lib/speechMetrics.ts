const FILLER_REGEX = /\b(um+|uh+|umm+|like|you know|i mean|basically|actually|sort of|kind of)\b/gi;

export function countFillerWords(transcript: string): number {
  const matches = transcript.match(FILLER_REGEX);
  return matches ? matches.length : 0;
}

export function wordsPerMinute(transcript: string, seconds: number): number {
  const wordCount = transcript.trim().split(/\s+/).filter(Boolean).length;
  if (seconds <= 0) return 0;
  return Math.round((wordCount / seconds) * 60);
}
