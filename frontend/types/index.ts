export interface UserProfile {
  id: string;
  email: string;
  username: string;
  skillScores: Record<string, number>;
  weakTopics: string[];
  behavior: {
    avgTime: number;
    accuracyRate: number;
    preferredLang: string;
  };
  currentRoadmapStage: string;
  submissionsSinceAnalysis: number;
  totalSolved: number;
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  subtopic: string;
  testCases: TestCase[];
}

export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface Submission {
  id: string;
  userId: string;
  problemId: string;
  language: string;
  code: string;
  status: 'accepted' | 'wrongAnswer' | 'tle' | 'runtimeError' | 'pending' | 'compileError';
  passedTests: number;
  totalTests: number;
  timeTakenSec: number;
  submittedAt: string;
}

export interface MentorHint {
  hintText: string;
  hintType: 'error' | 'concept' | 'pattern' | 'insight';
  errorType?: string;
}

export interface SkillScore {
  topic: string;
  score: number;
  attemptCount: number;
}
