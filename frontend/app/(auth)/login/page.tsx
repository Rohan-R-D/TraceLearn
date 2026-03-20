'use client';

import React, { useState } from 'react';
import { styled } from '../../../stitches.config';
import { Button } from '../../../components/ui/Button';
import { signInWithEmail, signInWithGoogle, signInWithGithub } from '../../../lib/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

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
  const router = useRouter();

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmail(email, password);
      router.push('/dashboard');
    } catch (error) {
      console.error(error);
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

          <Button variant="ghost" onClick={() => signInWithGoogle().then(() => router.push('/dashboard'))}>
            Google
          </Button>
          <Button variant="ghost" onClick={() => signInWithGithub().then(() => router.push('/dashboard'))}>
            GitHub
          </Button>

          <Divider>or continue with email</Divider>

          <form onSubmit={handleEmailSignIn} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
            <Button type="submit" variant="primary">Sign in</Button>
          </form>

          <StyledLink href="/register">Don't have an account? Register</StyledLink>
        </FormCard>
      </RightPanel>
    </SplitLayout>
  );
}
