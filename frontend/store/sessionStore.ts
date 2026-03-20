import { create } from 'zustand';
import { Problem, Submission, MentorHint, RunResult } from '../types';

interface SessionState {
  currentProblem: Problem | null;
  currentLanguageId: number | null;
  submissionResult: Submission | null;
  mentorHints: MentorHint[];
  isSubmitting: boolean;
  codeDraft: string;
  currentCode: string;
  lastRunResult: RunResult | null;
  aiFeedback: { analysis: string; reasoning: string[] } | null;
  setCurrentProblem: (problem: Problem | null) => void;
  setCurrentLanguageId: (languageId: number | null) => void;
  setSubmissionResult: (submission: Submission | null) => void;
  addMentorHint: (hint: MentorHint) => void;
  setIsSubmitting: (isSubmitting: boolean) => void;
  setCodeDraft: (code: string) => void;
  setCurrentCode: (code: string) => void;
  setLastRunResult: (result: RunResult | null) => void;
  setAiFeedback: (feedback: { analysis: string; reasoning: string[] } | null) => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  currentProblem: null,
  currentLanguageId: null,
  submissionResult: null,
  mentorHints: [],
  isSubmitting: false,
  codeDraft: '',
  currentCode: '',
  lastRunResult: null,
  aiFeedback: null,
  setCurrentProblem: (currentProblem) => set({ currentProblem }),
  setCurrentLanguageId: (currentLanguageId) => set({ currentLanguageId }),
  setSubmissionResult: (submissionResult) => set({ submissionResult }),
  addMentorHint: (hint) => set((state) => ({ mentorHints: [...state.mentorHints, hint] })),
  setIsSubmitting: (isSubmitting) => set({ isSubmitting }),
  setCodeDraft: (codeDraft) => set({ codeDraft, currentCode: codeDraft }),
  setCurrentCode: (currentCode) => set({ currentCode, codeDraft: currentCode }),
  setLastRunResult: (lastRunResult) => set({ lastRunResult }),
  setAiFeedback: (aiFeedback) => set({ aiFeedback }),
  clearSession: () => set({
    currentProblem: null,
    currentLanguageId: null,
    submissionResult: null,
    mentorHints: [],
    isSubmitting: false,
    codeDraft: '',
    currentCode: '',
    lastRunResult: null,
    aiFeedback: null,
  }),
}));
