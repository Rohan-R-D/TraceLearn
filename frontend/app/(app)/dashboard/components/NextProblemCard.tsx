'use client';

import React from 'react';
import { Card, Badge, Button } from '@/components/ui';
import { styled } from '@/stitches.config';
import { useRouter } from 'next/navigation';

const Label = styled('div', {
  fontSize: '11px',
  fontWeight: '600',
  color: '$textTertiary',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  marginBottom: '$3',
});

const ProblemTitle = styled('h2', {
  fontSize: '24px',
  fontWeight: '700',
  color: '$textPrimary',
  margin: '0 0 $2 0',
});

const TagGrid = styled('div', {
  display: 'flex',
  gap: '$2',
  marginBottom: '$6',
});

const Description = styled('p', {
  fontSize: '14px',
  color: '$textSecondary',
  lineHeight: '1.5',
  marginBottom: '$6',
});

const LargeButton = styled('button', {
  width: '100%',
  background: '$brand',
  color: 'white',
  border: 'none',
  padding: '14px',
  borderRadius: '8px',
  fontSize: '14px',
  fontWeight: '700',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '$2',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  
  '&:hover': {
    filter: 'brightness(1.1)',
    transform: 'translateY(-1px)',
  },
});

export const NextProblemCard = () => {
  const router = useRouter();
  
  const problem = {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'Easy' as const,
    topic: 'Stack'
  };

  return (
    <Card variant="raised" style={{ padding: '32px' }}>
      <Label>Next Recommended</Label>
      <ProblemTitle>{problem.title}</ProblemTitle>
      
      <TagGrid>
         <Badge status="success">{problem.difficulty}</Badge>
         <Badge status="warning">{problem.topic}</Badge>
      </TagGrid>

      <Description>
        TraceLearn: You haven't practiced Stack problems this week. This classic Easy problem will help warm up your intuition.
      </Description>
      
      <LargeButton onClick={() => router.push(`/solve/${problem.id}`)}>
        SOLVE NOW
      </LargeButton>
    </Card>
  );
};
