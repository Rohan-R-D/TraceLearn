'use client';

import React, { useState } from 'react';
import { styled } from '../../../stitches.config';
import { Button } from '../../../components/ui/Button';
import { useRouter } from 'next/navigation';
import { updateProfile } from '../../../lib/api/profile';
import { useUserStore } from '../../../store/userStore';

const OnboardingContainer = styled('div', {
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '$bgPrimary',
});

const WizardCard = styled('div', {
  width: '600px',
  backgroundColor: '$bgSecondary',
  borderRadius: '$lg',
  padding: '$6',
});

const HeaderRow = styled('div', {
  display: 'flex',
  justifyContent: 'center',
  gap: '$2',
  marginBottom: '$6',
});

const Dot = styled('div', {
  width: '12px',
  height: '12px',
  borderRadius: '$full',
  variants: {
    active: {
      true: { backgroundColor: '$brand' },
      false: { border: '2px solid $border' },
    },
  },
});

const Title = styled('h2', {
  fontSize: '$xl',
  color: '$textPrimary',
  marginBottom: '$4',
  textAlign: 'center',
});

const RadioGrid = styled('div', {
  display: 'grid',
  gap: '$3',
});

const OptionCard = styled('div', {
  padding: '$4',
  border: '1px solid $border',
  borderRadius: '$md',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '$3',
  '&:hover': {
    backgroundColor: '$bgTertiary',
  },
  variants: {
    selected: {
      true: {
        borderColor: '$brand',
        backgroundColor: '$brandLight',
        color: '$bgSecondary',
        '& *': { color: '$bgSecondary' },
      },
    },
  },
});

const OptionTitle = styled('div', {
  fontWeight: '$medium',
  fontSize: '$base',
});

const OptionDesc = styled('div', {
  fontSize: '$sm',
  color: '$textSecondary',
});

const CheckGrid = styled('div', {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '$3',
});

const Footer = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: '$6',
});

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [experience, setExperience] = useState('Beginner');
  const [languages, setLanguages] = useState<string[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const router = useRouter();
  const { user } = useUserStore();

  const toggleLanguage = (lang: string) => {
    if (languages.includes(lang)) setLanguages(languages.filter(l => l !== lang));
    else setLanguages([...languages, lang]);
  };

  const toggleTopic = (topic: string) => {
    if (topics.includes(topic)) setTopics(topics.filter(t => t !== topic));
    else setTopics([...topics, topic]);
  };

  const submit = async () => {
    if (user) {
      try {
        await updateProfile(user.uid, {
          weakTopics: topics,
          behavior: {
            avgTime: 0,
            accuracyRate: 0,
            preferredLang: languages[0] || 'Python',
          },
        });
        router.push('/dashboard');
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <OnboardingContainer>
      <WizardCard>
        <HeaderRow>
          <Dot active={step >= 1} />
          <Dot active={step >= 2} />
          <Dot active={step >= 3} />
        </HeaderRow>

        {step === 1 && (
          <>
            <Title>What's your experience level?</Title>
            <RadioGrid>
              {[
                { label: 'Beginner', desc: 'New to algorithms and data structures.' },
                { label: 'Intermediate', desc: 'Can solve easy and some medium problems.' },
                { label: 'Advanced', desc: 'Comfortable with complex problems and optimization.' },
              ].map(opt => (
                <OptionCard key={opt.label} selected={experience === opt.label} onClick={() => setExperience(opt.label)}>
                  <div style={{ flex: 1 }}>
                    <OptionTitle>{opt.label}</OptionTitle>
                    <OptionDesc>{opt.desc}</OptionDesc>
                  </div>
                </OptionCard>
              ))}
            </RadioGrid>
          </>
        )}

        {step === 2 && (
          <>
            <Title>Which language do you prefer?</Title>
            <CheckGrid>
              {['Python', 'JavaScript', 'Java', 'C++', 'Go'].map(lang => (
                <OptionCard key={lang} selected={languages.includes(lang)} onClick={() => toggleLanguage(lang)}>
                  <OptionTitle>{lang}</OptionTitle>
                </OptionCard>
              ))}
            </CheckGrid>
          </>
        )}

        {step === 3 && (
          <>
            <Title>Which topics feel hardest?</Title>
            <OptionDesc style={{ marginBottom: '16px', textAlign: 'center' }}>
              Select all that apply — TraceLearn will focus here first
            </OptionDesc>
            <CheckGrid>
              {['Arrays', 'Strings', 'Trees', 'Graphs', 'DP', 'Recursion', 'Sorting', 'Hash Maps'].map(topic => (
                <OptionCard key={topic} selected={topics.includes(topic)} onClick={() => toggleTopic(topic)}>
                  <OptionTitle>{topic}</OptionTitle>
                </OptionCard>
              ))}
            </CheckGrid>
          </>
        )}

        <Footer style={{ justifyContent: step === 1 ? 'flex-end' : 'space-between' }}>
          {step > 1 && (
            <Button variant="ghost" onClick={() => setStep(step - 1)}>Back</Button>
          )}
          {step < 3 ? (
            <Button variant="primary" onClick={() => setStep(step + 1)}>Next</Button>
          ) : (
            <Button variant="primary" onClick={submit}>Start learning</Button>
          )}
        </Footer>
      </WizardCard>
    </OnboardingContainer>
  );
}
