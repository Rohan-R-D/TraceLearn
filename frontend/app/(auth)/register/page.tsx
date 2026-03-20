'use client';

import React, { useState } from 'react';
import { styled } from '../../../stitches.config';
import { Button } from '../../../components/ui/Button';
import { registerWithEmail } from '../../../lib/auth';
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
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) return alert('Passwords do not match');
    try {
      await registerWithEmail(email, password);
      router.push('/onboarding');
    } catch (error) {
      console.error(error);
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
              placeholder="Username" 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              required 
            />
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
