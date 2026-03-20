import { create } from 'zustand';
import { Problem, Submission, MentorHint } from '../types';

interface SessionState {
  currentProblem: Problem | null;
  submissionResult: Submission | null;
  mentorHints: MentorHint[];
  isSubmitting: boolean;
  codeDraft: string;
  setCurrentProblem: (problem: Problem | null) => void;
  setSubmissionResult: (submission: Submission | null) => void;
  addMentorHint: (hint: MentorHint) => void;
  setIsSubmitting: (isSubmitting: boolean) => void;
  setCodeDraft: (code: string) => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  currentProblem: null,
  submissionResult: null,
  mentorHints: [],
  isSubmitting: false,
  codeDraft: '',
  setCurrentProblem: (currentProblem) => set({ currentProblem }),
  setSubmissionResult: (submissionResult) => set({ submissionResult }),
  addMentorHint: (hint) => set((state) => ({ mentorHints: [...state.mentorHints, hint] })),
  setIsSubmitting: (isSubmitting) => set({ isSubmitting }),
  setCodeDraft: (codeDraft) => set({ codeDraft }),
  clearSession: () => set({
    currentProblem: null,
    submissionResult: null,
    mentorHints: [],
    isSubmitting: false,
    codeDraft: '',
  }),
}));
