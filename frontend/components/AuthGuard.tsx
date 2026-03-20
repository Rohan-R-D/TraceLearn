'use client';

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/auth';
import { useUserStore } from '../store/userStore';
import { verifyToken } from '../lib/api/auth';
import { styled } from '../stitches.config';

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
  const { profile, setUser, setProfile, isLoading, setIsLoading } = useUserStore();

  useEffect(() => {
    // Simple mock mode if no API key is provided
    if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
      if (!profile) {
        console.warn('Firebase API key missing. Entering simplified mock auth mode.');
        setUser({ uid: 'mock-user-123', email: 'user@example.com' } as any);
        setProfile({
          id: 'mock-user-123',
          username: 'TraceLearner',
          totalSolved: 42,
          currentRoadmapStage: 'Intermediate',
          skillScores: {
            'Dynamic Programming': 18,
            'Graphs': 42,
            'Trees': 65,
            'Arrays': 88
          },
          behavior: {
            accuracyRate: 0.68,
            avgTime: 24,
            preferredLang: 'Python'
          }
        } as any);
      }
      setIsLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          if (!profile) {
            const userProfile = await verifyToken();
            setProfile(userProfile);
            
            if (!userProfile && pathname !== '/onboarding') {
              router.push('/onboarding');
            }
          }
        } catch (error) {
          console.error('Auth verification failed', error);
        }
      } else {
        if (!pathname.startsWith('/login') && !pathname.startsWith('/register')) {
          router.push('/login');
        }
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setProfile, setIsLoading, router, profile, pathname]);

  if (isLoading) {
    return (
      <LoadingContainer>
        <Spinner />
      </LoadingContainer>
    );
  }

  return <>{children}</>;
};
