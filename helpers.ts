import type { DifficultyLevel, McqQuestion, QuestionType } from '../../types/nsct';

export interface QInput {
  id: string;
  subjectId: string;
  topicId: string;
  difficulty: DifficultyLevel;
  questionType?: QuestionType;
  concept: string;
  statement: string;
  codeSnippet?: string;
  codeLanguage?: McqQuestion['codeLanguage'];
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  wrongOptionExplanations: [string, string, string, string];
  isScenario?: boolean;
  isNumerical?: boolean;
}

export function makeQ(q: QInput): McqQuestion {
  const inferred: QuestionType =
    q.questionType ||
    (q.difficulty >= 5
      ? 'expert'
      : q.difficulty === 4
      ? 'advanced'
      : q.isScenario || q.isNumerical || q.codeSnippet || q.difficulty === 3
      ? 'application'
      : 'conceptual');
  return { ...q, questionType: inferred };
}
