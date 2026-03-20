'use client';

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useUserStore } from '../store/userStore';
import { styled } from '../stitches.config';
import { decodeJwt } from '../lib/jwt';

const LoadingContainer = styled('div', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100vh',
  width: '100vw',
  backgroundColor: '$bgPrimary',
  color: '$textPrimary',
});

const Spinner = styled('div', {
  width: '40px',
  height: '40px',
  border: '3px solid $border',
  borderTopColor: '$brand',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite',
  '@keyframes spin': {
    to: { transform: 'rotate(360deg)' },
  },
});

export const AuthGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { profile, setUser, setProfile, isLoading, setIsLoading, clearUser, setCmToken } = useUserStore();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const token = window.localStorage.getItem('cm_token');
    if (!token) {
      if (profile) clearUser();
      setIsLoading(false);
      if (!pathname.startsWith('/login') && !pathname.startsWith('/register')) {
        router.push('/login');
      }
      return;
    }

    if (profile) {
      setIsLoading(false);
      return;
    }

    const decoded = decodeJwt(token);
    const email = (decoded.email as string | undefined) ?? 'user@example.com';
    const sub = (decoded.sub as string | undefined) ?? 'unknown-user';
    const username = email.split('@')[0] || 'User';

    setCmToken(token);
    setUser({ uid: sub, email } as any);
    setProfile({
      id: sub,
      email,
      username,
      totalSolved: 0,
      currentRoadmapStage: 'Basics',
      weakTopics: [],
      skillScores: {},
      behavior: {
        avgTime: 0,
        accuracyRate: 0,
        preferredLang: 'Python',
      },
      submissionsSinceAnalysis: 0,
    } as any);

    setIsLoading(false);
  }, [clearUser, setUser, setProfile, setIsLoading, setCmToken, router, profile, pathname]);

  if (isLoading) {
    return (
      <LoadingContainer>
        <Spinner />
      </LoadingContainer>
    );
  }

  return <>{children}</>;
};
