export interface Faq {
  id: string;
  question: string;
  answer: string;
  questionEn?: string;
  answerEn?: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
}

export interface FaqDraft {
  id: string | null;
  question: string;
  answer: string;
  questionEn: string;
  answerEn: string;
  isActive: boolean;
}

export function getLocalizedFaq(
  faq: Pick<Faq, "question" | "answer" | "questionEn" | "answerEn">,
  locale: "id" | "en"
): { question: string; answer: string } {
  if (locale === "en") {
    return {
      question: faq.questionEn?.trim() || faq.question,
      answer: faq.answerEn?.trim() || faq.answer,
    };
  }
  return {
    question: faq.question,
    answer: faq.answer,
  };
}
