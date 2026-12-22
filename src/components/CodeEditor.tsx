"use client";

import Editor from "@monaco-editor/react";
import type { CodeLanguage } from "@/lib/questionBank";

const MONACO_LANGUAGE: Record<CodeLanguage, string> = {
  javascript: "javascript",
  python: "python",
  java: "java",
  cpp: "cpp",
};

export default function CodeEditor({
  value,
  onChange,
  language,
  height = 260,
}: {
  value: string;
  onChange: (value: string) => void;
  language: CodeLanguage;
  height?: number;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10">
      <Editor
        height={height}
        language={MONACO_LANGUAGE[language]}
        theme="vs-dark"
        value={value}
        onChange={(v) => onChange(v ?? "")}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          padding: { top: 12 },
          fontFamily:
            "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
        }}
      />
    </div>
  );
}
