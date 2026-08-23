import { Question, RepeatedPattern, ExpectedPrediction } from '../types';

export interface RepeatDetectionResult {
  repeatLevel: 'Level 1 — Exact' | 'Level 2 — Token Similarity' | 'Level 3 — Concept Taxonomy' | 'Unique';
  repeatScore: number; // 0 - 100
  patternBand: 'High Priority' | 'Strong Pattern' | 'Moderate Pattern' | 'Emerging Pattern';
  explanation: string;
  matchedQuestionIds: string[];
  isLimitedData?: boolean;
}

/**
 * Deterministic Repeat & Concept Pattern Intelligence Engine
 * Honest 3-layer matching: Exact text, Token Jaccard similarity, and Concept Taxonomy.
 */
export const detectRepeatLevel = (
  targetQuestion: Question, 
  allQuestions: Question[]
): RepeatDetectionResult => {
  const otherQuestions = allQuestions.filter(q => q.id !== targetQuestion.id);

  if (otherQuestions.length < 2) {
    return {
      repeatLevel: 'Unique',
      repeatScore: 35,
      patternBand: 'Emerging Pattern',
      explanation: 'Limited historical data available in PrepMatrix records for this topic.',
      matchedQuestionIds: [],
      isLimitedData: true
    };
  }

  const normTarget = normalizeText(targetQuestion.questionText);

  // Level 1: Normalized Exact Match
  for (const q of otherQuestions) {
    if (normalizeText(q.questionText) === normTarget) {
      return {
        repeatLevel: 'Level 1 — Exact',
        repeatScore: 96,
        patternBand: 'High Priority',
        explanation: `Exact text duplicate identified across ${targetQuestion.askedYears.length || 2} placement drive seasons (${targetQuestion.askedYears.join(', ')}).`,
        matchedQuestionIds: [q.id]
      };
    }
  }

  // Level 2: Deterministic Token Jaccard Similarity (>= 0.70)
  for (const q of otherQuestions) {
    const similarity = computeJaccardSimilarity(targetQuestion.questionText, q.questionText);
    if (similarity >= 0.70) {
      return {
        repeatLevel: 'Level 2 — Token Similarity',
        repeatScore: 88,
        patternBand: 'Strong Pattern',
        explanation: `Near-duplicate token structure with ${(similarity * 100).toFixed(0)}% keyword alignment detected across drive papers.`,
        matchedQuestionIds: [q.id]
      };
    }
  }

  // Level 3: Concept Taxonomy Matching
  const conceptMatches = otherQuestions.filter(
    q => (q.topic && q.topic === targetQuestion.topic) || (q.concept && q.concept === targetQuestion.concept)
  );

  if (conceptMatches.length >= 1) {
    return {
      repeatLevel: 'Level 3 — Concept Taxonomy',
      repeatScore: 78,
      patternBand: 'Moderate Pattern',
      explanation: `Concept pattern (${targetQuestion.concept}) repeated ${conceptMatches.length + 1} times across technical OA rounds.`,
      matchedQuestionIds: conceptMatches.map(m => m.id)
    };
  }

  return {
    repeatLevel: 'Unique',
    repeatScore: 45,
    patternBand: 'Emerging Pattern',
    explanation: 'Single appearance recorded in PrepMatrix historical database.',
    matchedQuestionIds: []
  };
};

/**
 * Calculates Evidence-Based Prediction Strength (0-100)
 */
export const calculatePredictionStrength = (
  askedCount: number,
  distinctYearsCount: number,
  lastAskedYear: number,
  hasExactRepeat: boolean
): { score: number; band: 'High Priority' | 'Strong Pattern' | 'Moderate Pattern' | 'Emerging Pattern' } => {
  let score = 40;

  score += Math.min(askedCount * 12, 36);
  score += Math.min(distinctYearsCount * 10, 30);

  if (lastAskedYear >= 2025) score += 15;
  if (hasExactRepeat) score += 10;

  score = Math.min(Math.max(score, 25), 98);

  let band: 'High Priority' | 'Strong Pattern' | 'Moderate Pattern' | 'Emerging Pattern' = 'Moderate Pattern';
  if (score >= 85) band = 'High Priority';
  else if (score >= 70) band = 'Strong Pattern';
  else if (score >= 50) band = 'Moderate Pattern';
  else band = 'Emerging Pattern';

  return { score, band };
};

const normalizeText = (str: string): string => {
  return str.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
};

const computeJaccardSimilarity = (strA: string, strB: string): number => {
  const tokensA = new Set(normalizeText(strA).split(' '));
  const tokensB = new Set(normalizeText(strB).split(' '));

  if (tokensA.size === 0 || tokensB.size === 0) return 0;

  let intersection = 0;
  tokensA.forEach(t => {
    if (tokensB.has(t)) intersection++;
  });

  const union = tokensA.size + tokensB.size - intersection;
  return union === 0 ? 0 : intersection / union;
};
