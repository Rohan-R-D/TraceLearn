import { create } from 'zustand';
import { UserProfile } from '../types';
import { User } from 'firebase/auth';

export interface UserStats {
  totalSubmissions: number;
  passedSubmissions: number;
  successRate: number;
}

interface UserState {
  user: User | null;
  profile: UserProfile | null;
  cmToken: string | null;
  isLoading: boolean;
  userStats: UserStats | null;
  setUser: (user: User | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  setCmToken: (token: string | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  setUserStats: (stats: UserStats | null) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  profile: null,
  cmToken: null,
  isLoading: true,
  userStats: null,
  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setCmToken: (cmToken) => set({ cmToken }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setUserStats: (userStats) => set({ userStats }),
  clearUser: () =>
    set({
      user: null,
      profile: null,
      cmToken: null,
      isLoading: false,
      userStats: null,
    }),
}));
