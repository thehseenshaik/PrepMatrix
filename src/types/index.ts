export type Phase1Route = 
  | '/'
  | '/auth/sign-in'
  | '/auth/sign-up'
  | '/onboarding'
  | '/profile'
  | '/companies'
  | '/companies/:companySlug'
  | '/practice'
  | '/predictions'
  | '/my-prep';

export type CompanyTab = 'overview' | 'questions' | 'repeated' | 'expected' | 'prepare';

export type QuestionRound = 'Aptitude' | 'Coding' | 'Technical' | 'SQL' | 'HR' | 'Communication' | 'System Design' | 'Domain-specific';

export interface Company {
  id: string;
  slug: string;
  name: string;
  logo: string;
  careersUrl: string;
  description: string;
  industry: string;
  supportedRoles: string[];
  tier: 'Tier 1 (Product / FinTech)' | 'Tier 2 (Growth SaaS)' | 'GCC & Enterprise';
  packageRange: string;
  locations: string;
  hiringStatus: 'Drives Open' | 'Upcoming (Sept 2026)' | 'Applications Closed';
  eligibilityCriteria: string;
  overviewSummary: string;
  roundsBreakdown: {
    roundName: string;
    description: string;
    eliminationRate: string;
  }[];
  topTopics: { name: string; percentage: number }[];
  recentExperiencesCount: number;
  alumniTips: string[];

  // Visual Theme & Data Metrics
  themeColor: string; // Subtle brand accent color
  bgPattern: 'grid' | 'dots' | 'waves' | 'circuit';
  questionCount: number;
  repeatPatternCount: number;
}

export interface Question {
  id: string;
  questionId: string;
  companyId: string;
  companySlug: string;
  companyName: string;
  title: string;
  year: number;
  driveType: 'On-Campus' | 'Off-Campus' | 'Pool Drive';
  role: string;
  round: QuestionRound;
  category: 'Coding' | 'CS Core' | 'System Design' | 'Aptitude';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  questionText: string;
  topic: string;
  subTopic: string;
  concept: string;
  keyConcepts: string[];
  source: string;
  sourceUrl: string;
  confidenceLevel: 'Alumni Verified Paper' | 'Reconstructed Student Report';
  askedCount: number;
  lastAskedYear: number;
  askedYears: number[];
  isRepeated: boolean;
  repeatLevel?: 'Level 1 — Exact' | 'Level 2 — Token Similarity' | 'Level 3 — Concept Taxonomy';
  repeatScore?: number;
  contributorNote?: string;
  solutionSnippet?: string;
  solutionExplanation?: string;
  practiceVariations?: string[];
  tags: string[];
}

export interface RepeatedPattern {
  id: string;
  companySlug: string;
  companyName?: string;
  title: string;
  predictionStrength: number; // Score out of 100
  patternBand: 'High Priority' | 'Strong Pattern' | 'Moderate Pattern' | 'Emerging Pattern';
  category: 'Algorithm Pattern' | 'System Architecture' | 'CS Core' | 'Quant Method';
  description: string;
  topQuestionsIncluded: string[];
  keyTakeaway: string;
  evidenceExplanation: string;
  frequencyPercentage?: number;
}

export interface ExpectedPrediction {
  id: string;
  companySlug: string;
  companyName: string;
  title: string;
  categoryType: 'Highly Repeated' | 'Repeated Patterns' | 'High-Priority Topics' | 'AI-Generated Practice Variations';
  round: 'OA Round' | 'Technical 1' | 'Technical 2' | 'System Design' | 'HR' | 'Aptitude' | 'SQL';
  questionType: 'Coding' | 'CS Core' | 'System Architecture' | 'Behavioral' | 'Aptitude' | 'SQL';
  questionText: string;
  predictionStrength: number; // 0 - 100
  patternBand: 'High Priority' | 'Strong Pattern' | 'Moderate Pattern' | 'Emerging Pattern';
  isAiGeneratedVariation?: boolean;
  evidenceBreakdown: {
    what: string;
    howStrong: string;
    why: string;
    historicalPattern: string;
    actionNext: string;
  };
  sampleModelAnswer: string;
  patternInsight: string;
  preparationTip: string;
}

export interface PracticeProblem {
  id: string;
  title: string;
  category: 'DSA' | 'System Design' | 'CS Core' | 'Aptitude';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  acceptanceRate: number;
  companies: string[];
  tags: string[];
  description: string;
  solutionHint: string;
  status: 'Solved' | 'In Progress' | 'Unsolved';
}

export interface UserProfile {
  uid: string;
  displayName: string;
  name?: string;
  email: string;
  photoURL: string;
  educationLevel: string;
  branch: string;
  graduationYear: string;
  preferredRole: string;
  createdAt: string;
  updatedAt: string;
  onboardingCompleted: boolean;

  skills?: string[];
  preferredCompanies?: string[];

  role?: string;
  college?: string;
  batch?: string;
  targetCompany?: string;
  readinessScore?: number;
  streakDays?: number;
  solvedProblemsCount?: number;
  totalProblemsCount?: number;
  weeklyGoalHours?: number;
  completedHours?: number;
}
