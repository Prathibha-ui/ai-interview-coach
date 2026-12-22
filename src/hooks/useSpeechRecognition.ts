"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Wraps the browser's native SpeechRecognition (Web Speech API).
 * Chrome/Edge only for now — Firefox and Safari don't reliably support it.
 * Keeps a running final transcript across multiple start/stop cycles for
 * the same question; call `reset()` when moving to a new question.
 */
export function useSpeechRecognition() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef("");
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [micError, setMicError] = useState<string | null>(null);

  useEffect(() => {
    const SpeechRecognitionCtor =
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setIsSupported(false);
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscriptRef.current += result[0].transcript + " ";
        } else {
          interim += result[0].transcript;
        }
      }
      setTranscript((finalTranscriptRef.current + interim).trim());
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onerror = (event: any) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        setMicError("Microphone access was blocked. Allow it in your browser's site settings and try again.");
      } else if (event.error === "no-speech") {
        // benign — just means it timed out waiting for you to talk
      } else {
        setMicError("Something interrupted the recording. Try again.");
      }
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      try {
        recognition.stop();
      } catch {
        // already stopped
      }
    };
  }, []);

  const start = useCallback(() => {
    setMicError(null);
    setListening(true);
    try {
      recognitionRef.current?.start();
    } catch {
      // already running — ignore
    }
  }, []);

  const stop = useCallback(() => {
    setListening(false);
    try {
      recognitionRef.current?.stop();
    } catch {
      // already stopped
    }
  }, []);

  const reset = useCallback(() => {
    finalTranscriptRef.current = "";
    setTranscript("");
    setMicError(null);
  }, []);

  return { transcript, listening, isSupported, micError, start, stop, reset };
}
