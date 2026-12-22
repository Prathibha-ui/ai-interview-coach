export type InterviewTypeId = "hr" | "technical" | "dsa" | "oop" | "dbms";

export interface InterviewType {
  id: InterviewTypeId;
  label: string;
  tagline: string;
  focus: string[];
  questionCount: number;
  /** Hex used for the icon badge — kept within the warm gold/wine family, one shade per type. */
  accent: string;
}

export const INTERVIEW_TYPES: InterviewType[] = [
  {
    id: "hr",
    label: "HR",
    tagline: "Behavioral questions, communication, and how you tell your story.",
    focus: ["Specificity", "Structure (STAR)", "Confidence"],
    questionCount: 6,
    accent: "#d1a44a",
  },
  {
    id: "technical",
    label: "Technical",
    tagline: "Core CS fundamentals across your stack, explained out loud.",
    focus: ["Depth", "Trade-offs", "Clarity"],
    questionCount: 8,
    accent: "#8c4a56",
  },
  {
    id: "dsa",
    label: "DSA",
    tagline: "Problem-solving under pressure — approach before code.",
    focus: ["Time complexity", "Edge cases", "Scaling"],
    questionCount: 6,
    accent: "#c98a4b",
  },
  {
    id: "oop",
    label: "OOP",
    tagline: "Design concepts: inheritance, polymorphism, real trade-offs.",
    focus: ["Core concepts", "Design patterns", "Applied examples"],
    questionCount: 6,
    accent: "#b56b7a",
  },
  {
    id: "dbms",
    label: "DBMS",
    tagline: "Schema design, queries, normalization, transactions.",
    focus: ["Query logic", "Normalization", "Indexing"],
    questionCount: 6,
    accent: "#a97a55",
  },
];

export function getInterviewType(id: string): InterviewType | undefined {
  return INTERVIEW_TYPES.find((t) => t.id === id);
}
