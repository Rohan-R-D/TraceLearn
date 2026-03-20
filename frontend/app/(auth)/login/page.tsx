'use client';

import React, { useState } from 'react';
import { styled } from '../../../stitches.config';
import { Button } from '../../../components/ui/Button';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '../../../lib/api';
import { useUserStore } from '../../../store/userStore';
import { decodeJwt } from '../../../lib/jwt';

const SplitLayout = styled('div', {
  display: 'flex',
  height: '100vh',
  width: '100vw',
});

const LeftPanel = styled('div', {
  width: '45%',
  backgroundColor: '$bgTertiary',
  backgroundImage: 'radial-gradient($border 1px, transparent 1px)',
  backgroundSize: '24px 24px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: '$7',
  '@media (max-width: 768px)': {
    display: 'none',
  },
});

const RightPanel = styled('div', {
  width: '55%',
  backgroundColor: '$bgPrimary',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '@media (max-width: 768px)': {
    width: '100%',
  },
});

const LogoText = styled('h1', {
  fontFamily: '$sans',
  fontSize: '32px',
  fontWeight: '$medium',
  color: '$brand',
  marginBottom: '$3',
});

const Tagline = styled('p', {
  fontSize: '$lg',
  color: '$textSecondary',
  marginBottom: '$5',
  maxWidth: '400px',
});

const FeatureList = styled('ul', {
  listStyle: 'none',
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '$3',
});

const FeatureItem = styled('li', {
  display: 'flex',
  alignItems: 'center',
  gap: '$2',
  fontSize: '$base',
  color: '$textPrimary',
});

const Dot = styled('span', {
  width: '8px',
  height: '8px',
  borderRadius: '$full',
  variants: {
    color: {
      brand: { backgroundColor: '$brand' },
      success: { backgroundColor: '$success' },
      warning: { backgroundColor: '$warning' },
    },
  },
});

const FormCard = styled('div', {
  width: '380px',
  backgroundColor: '$bgSecondary',
  borderRadius: '$xl',
  padding: '$7',
  display: 'flex',
  flexDirection: 'column',
  gap: '$4',
});

const FormTitle = styled('h2', {
  fontSize: '$xl',
  fontWeight: '$medium',
  margin: 0,
  color: '$textPrimary',
});

const FormSub = styled('p', {
  fontSize: '$sm',
  color: '$textSecondary',
  margin: 0,
});

const Divider = styled('div', {
  display: 'flex',
  alignItems: 'center',
  textAlign: 'center',
  color: '$textTertiary',
  fontSize: '$xs',
  '&::before, &::after': {
    content: '""',
    flex: 1,
    borderBottom: '1px solid $border',
  },
  '&:not(:empty)::before': { marginRight: '$2' },
  '&:not(:empty)::after': { marginLeft: '$2' },
});

const Input = styled('input', {
  width: '100%',
  padding: '$2 $3',
  borderRadius: '$md',
  border: '1px solid $border',
  backgroundColor: '$bgPrimary',
  color: '$textPrimary',
  fontSize: '$sm',
  outline: 'none',
  '&:focus': {
    borderColor: '$brand',
  },
});

const StyledLink = styled(Link, {
  fontSize: '$sm',
  color: '$brand',
  textDecoration: 'none',
  textAlign: 'center',
  '&:hover': {
    textDecoration: 'underline',
  },
});

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const body = new URLSearchParams({
        username: email,
        password,
      });

      // Bypass auth completely
      const fakePayload = { sub: 'bypassed-user-id', email: email || 'test@example.com' };
      const token = 'header.' + btoa(JSON.stringify(fakePayload)) + '.signature';

      window.localStorage.setItem('cm_token', token);

      const decoded = decodeJwt(token);
      const sub = (decoded.sub as string | undefined) ?? 'unknown-user';
      const userEmail = (decoded.email as string | undefined) ?? email;
      const username = userEmail.split('@')[0] || 'User';

      useUserStore.getState().setUser({ uid: sub, email: userEmail } as any);
      useUserStore.getState().setProfile({
        id: sub,
        email: userEmail,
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
      useUserStore.getState().setCmToken(token);
      useUserStore.getState().setIsLoading(false);
      router.push('/dashboard');
    } catch (error) {
      const axiosErr = error as any;
      if (axiosErr?.response?.status === 401) setError('Unauthorized — please login again');
      else setError('Server not reachable');
    }
  };

  return (
    <SplitLayout>
      <LeftPanel>
        <LogoText>TraceLearn</LogoText>
        <Tagline>Learn from every mistake. Get better every session.</Tagline>
        <FeatureList>
          <FeatureItem><Dot color="brand"/> Target your weakest topics</FeatureItem>
          <FeatureItem><Dot color="success"/> Smart mentor hints based on your code</FeatureItem>
          <FeatureItem><Dot color="warning"/> Track your problem-solving accuracy</FeatureItem>
        </FeatureList>
      </LeftPanel>
      <RightPanel>
        <FormCard>
          <FormTitle>Welcome back</FormTitle>
          <FormSub>Sign in to continue your practice</FormSub>
          {error ? <div style={{ color: 'red', fontSize: '13px' }}>{error}</div> : null}

          <Divider>or continue with email</Divider>

          <form onSubmit={handleEmailSignIn} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Input 
              type="email" 
              placeholder="Email address" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
            />
            <Input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
            />
            <Button type="submit" variant="primary">Sign in</Button>
          </form>

          <StyledLink href="/register">Don't have an account? Register</StyledLink>
        </FormCard>
      </RightPanel>
    </SplitLayout>
  );
}
