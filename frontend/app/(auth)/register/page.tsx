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

export default function RegisterPage() {
  const [primaryLang, setPrimaryLang] = useState('python');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password !== confirmPassword) return alert('Passwords do not match');
    try {
      const res = await api.post('/auth/register', {
        email,
        password,
        primary_lang: primaryLang,
      });

      const token: string | undefined = res.data?.access_token;
      if (!token) throw new Error('Register failed: token missing');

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
          preferredLang: (primaryLang || 'python').toString(),
        },
        submissionsSinceAnalysis: 0,
      } as any);
      useUserStore.getState().setCmToken(token);
      useUserStore.getState().setIsLoading(false);

      router.push('/dashboard');
    } catch (error) {
      const axiosErr = error as any;
      if (axiosErr?.response?.status === 400) setError('Email already registered');
      else if (axiosErr?.response?.status === 401) setError('Unauthorized — please login again');
      else setError('Server not reachable');
    }
  };

  return (
    <SplitLayout>
      <LeftPanel>
        <LogoText>TraceLearn</LogoText>
        <Tagline>Start learning with an AI mentor today.</Tagline>
      </LeftPanel>
      <RightPanel>
        <FormCard>
          <FormTitle>Create an account</FormTitle>
          <FormSub>Join TraceLearn practice platform</FormSub>

          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Input 
              type="text" 
              placeholder="Primary language (e.g., python)" 
              value={primaryLang} 
              onChange={e => setPrimaryLang(e.target.value)} 
              required 
            />
            {error ? <div style={{ color: 'red', fontSize: '13px' }}>{error}</div> : null}
            <Input 
              type="email" 
              placeholder="Email address" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
            <Input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
            <Input 
              type="password" 
              placeholder="Confirm Password" 
              value={confirmPassword} 
              onChange={e => setConfirmPassword(e.target.value)} 
              required 
            />
            <Button type="submit" variant="primary">Register</Button>
          </form>

          <StyledLink href="/login">Already have an account? Sign in</StyledLink>
        </FormCard>
      </RightPanel>
    </SplitLayout>
  );
}
