export interface PerQuestionFeedback {
  questionIndex: number;
  score: number;
  feedback: string;
}

export interface InterviewReportData {
  overallScore: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  perQuestion: PerQuestionFeedback[];
}
