import type { ExamBlueprintConfig, McqQuestion } from '../../types/nsct';
import { aimlQuestions } from './aiml';
import { ps01Questions } from './batches/ps_01';
import { ps02Questions } from './batches/ps_02';
import { ps03Questions } from './batches/ps_03';
import { ps04Questions } from './batches/ps_04';
import { ps05Questions } from './batches/ps_05';
import { ps06Questions } from './batches/ps_06';
import { ps07Questions } from './batches/ps_07';
import { ps08Questions } from './batches/ps_08';
import { ps09Questions } from './batches/ps_09';
import { ps10Questions } from './batches/ps_10';
import { ps11Questions } from './batches/ps_11';
import { ps12Questions } from './batches/ps_12';
import { ps13Questions } from './batches/ps_13';
import { ps14Questions } from './batches/ps_14';
import { ps15Questions } from './batches/ps_15';
import { ps16Questions } from './batches/ps_16';
import { prog01Questions } from './batches/prog_01';
import { prog02Questions } from './batches/prog_02';
import { prog03Questions } from './batches/prog_03';
import { prog04Questions } from './batches/prog_04';
import { prog05Questions } from './batches/prog_05';
import { prog06Questions } from './batches/prog_06';
import { prog07Questions } from './batches/prog_07';
import { prog08Questions } from './batches/prog_08';
import { prog09Questions } from './batches/prog_09';
import { prog10Questions } from './batches/prog_10';
import { prog11Questions } from './batches/prog_11';
import { prog12Questions } from './batches/prog_12';
import { prog13Questions } from './batches/prog_13';
import { prog14Questions } from './batches/prog_14';
import { prog15Questions } from './batches/prog_15';
import { prog16Questions } from './batches/prog_16';
import { cyberSecurityQuestions } from './cyberSecurity';
import { databasesQuestions } from './databases';
import { db01Questions } from './batches/db_01';
import { db02Questions } from './batches/db_02';
import { db03Questions } from './batches/db_03';
import { db04Questions } from './batches/db_04';
import { db05Questions } from './batches/db_05';
import { db06Questions } from './batches/db_06';
import { db07Questions } from './batches/db_07';
import { db08Questions } from './batches/db_08';
import { db09Questions } from './batches/db_09';
import { db10Questions } from './batches/db_10';
import { db11Questions } from './batches/db_11';
import { db12Questions } from './batches/db_12';
import { db13Questions } from './batches/db_13';
import { db14Questions } from './batches/db_14';
import { dsaQuestions } from './dsa';
import { dsa01Questions } from './batches/dsa_01';
import { dsa02Questions } from './batches/dsa_02';
import { dsa03Questions } from './batches/dsa_03';
import { dsa04Questions } from './batches/dsa_04';
import { dsa05Questions } from './batches/dsa_05';
import { dsa06Questions } from './batches/dsa_06';
import { dsa07Questions } from './batches/dsa_07';
import { dsa08Questions } from './batches/dsa_08';
import { dsa09Questions } from './batches/dsa_09';
import { dsa10Questions } from './batches/dsa_10';
import { dsa11Questions } from './batches/dsa_11';
import { dsa12Questions } from './batches/dsa_12';
import { networksCloudQuestions } from './networksCloud';
import { osQuestions } from './operatingSystems';
import { problemSolvingQuestions } from './problemSolving';
import { programmingQuestions } from './programming';
import { softwareEngineeringQuestions } from './softwareEngineering';
import { webDevelopmentQuestions } from './webDevelopment';

export const BUILT_IN_QUESTIONS: McqQuestion[] = [
  ...problemSolvingQuestions,
  ...ps01Questions,
  ...ps02Questions,
  ...ps03Questions,
  ...ps04Questions,
  ...ps05Questions,
  ...ps06Questions,
  ...ps07Questions,
  ...ps08Questions,
  ...ps09Questions,
  ...ps10Questions,
  ...ps11Questions,
  ...ps12Questions,
  ...ps13Questions,
  ...ps14Questions,
  ...ps15Questions,
  ...ps16Questions,
  ...programmingQuestions,
  ...prog01Questions,
  ...prog02Questions,
  ...prog03Questions,
  ...prog04Questions,
  ...prog05Questions,
  ...prog06Questions,
  ...prog07Questions,
  ...prog08Questions,
  ...prog09Questions,
  ...prog10Questions,
  ...prog11Questions,
  ...prog12Questions,
  ...prog13Questions,
  ...prog14Questions,
  ...prog15Questions,
  ...prog16Questions,
  ...dsaQuestions,
  ...dsa01Questions,
  ...dsa02Questions,
  ...dsa03Questions,
  ...dsa04Questions,
  ...dsa05Questions,
  ...dsa06Questions,
  ...dsa07Questions,
  ...dsa08Questions,
  ...dsa09Questions,
  ...dsa10Questions,
  ...dsa11Questions,
  ...dsa12Questions,
  ...databasesQuestions,
  ...db01Questions,
  ...db02Questions,
  ...db03Questions,
  ...db04Questions,
  ...db05Questions,
  ...db06Questions,
  ...db07Questions,
  ...db08Questions,
  ...db09Questions,
  ...db10Questions,
  ...db11Questions,
  ...db12Questions,
  ...db13Questions,
  ...db14Questions,
  ...networksCloudQuestions,
  ...softwareEngineeringQuestions,
  ...webDevelopmentQuestions,
  ...aimlQuestions,
  ...osQuestions,
  ...cyberSecurityQuestions,
];

export const BUILT_IN_QUESTION_BY_ID: Record<string, McqQuestion> = Object.fromEntries(
  BUILT_IN_QUESTIONS.map((q) => [q.id, q])
);

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Generates a weighted Full-Length Mock Exam honoring the ExamBlueprintConfig.
 * Ensures zero duplicate questions and preserves subject allocation order/shuffling.
 */
export function generateMockExamQuestions(
  allQuestions: McqQuestion[],
  config: ExamBlueprintConfig
): McqQuestion[] {
  const usedIds = new Set<string>();
  const selected: McqQuestion[] = [];
  const totalRequested = config.totalQuestions;

  const weightEntries = Object.entries(config.weights).filter(([, count]) => count > 0);
  const weightSum = weightEntries.reduce((acc, [, c]) => acc + c, 0) || totalRequested;

  for (const [subjectId, rawCount] of weightEntries) {
    const targetCount =
      weightSum === totalRequested
        ? rawCount
        : Math.round((rawCount / weightSum) * totalRequested);
    const pool = shuffleArray(allQuestions.filter((q) => q.subjectId === subjectId));
    for (const q of pool) {
      if (selected.filter((s) => s.subjectId === subjectId).length >= targetCount) break;
      if (!usedIds.has(q.id)) {
        usedIds.add(q.id);
        selected.push(q);
      }
    }
  }

  // If any subject had fewer than targetCount or rounding left a remainder, fill from unused pool
  if (selected.length < totalRequested) {
    const remainingPool = shuffleArray(allQuestions.filter((q) => !usedIds.has(q.id)));
    for (const q of remainingPool) {
      if (selected.length >= totalRequested) break;
      usedIds.add(q.id);
      selected.push(q);
    }
  }

  return shuffleArray(selected.slice(0, totalRequested));
}
