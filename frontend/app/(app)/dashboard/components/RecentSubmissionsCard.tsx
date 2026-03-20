'use client';

import React from 'react';
import { Card, Badge } from '@/components/ui';
import { useQuery } from '@tanstack/react-query';
import { getSubmissions } from '@/lib/api/submissions';
import { useUserStore } from '@/store/userStore';
import { styled } from '@/stitches.config';
import Link from 'next/link';

const TitleRow = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '$3',
});

const Title = styled('h3', {
  fontSize: '18px',
  fontWeight: '700',
  color: '$textPrimary',
  margin: 0,
});

const StyledLink = styled(Link, {
  fontSize: '13px',
  color: '$brandLight',
  textDecoration: 'none',
  fontWeight: '500',
  '&:hover': { color: '$brand' }
});

const SubmissionRow = styled('div', {
  display: 'grid',
  gridTemplateColumns: '100px 1fr 100px',
  alignItems: 'center',
  gap: '$4',
  padding: '16px 0',
  borderBottom: '1px solid $border',
  '&:last-child': {
    borderBottom: 'none',
  }
});

const ProblemTitle = styled('span', {
  fontSize: '14px',
  fontWeight: '500',
  color: '$textPrimary',
});

const TimeText = styled('span', {
  fontSize: '12px',
  color: '$textTertiary',
  textAlign: 'right',
});

const StatusBadge = styled('div', {
  fontSize: '10px',
  fontWeight: '700',
  padding: '4px 8px',
  borderRadius: '4px',
  display: 'inline-flex',
  justifyContent: 'center',
  textTransform: 'uppercase',
  width: 'fit-content',
  
  variants: {
    status: {
      accepted: {
        backgroundColor: '$successLight',
        color: '$success',
      },
      wrongAnswer: {
        backgroundColor: '$dangerLight',
        color: '$danger',
      },
      tle: {
        backgroundColor: '$warningLight',
        color: '$warning',
      }
    }
  }
});

export const RecentSubmissionsCard = () => {
  const { user } = useUserStore();
  
  // Mockup data for demo
  const mockSubmissions = [
    { id: '1', problemId: 'LRU Cache', status: 'accepted', time: '14m ago' },
    { id: '2', problemId: 'Longest Palindrome', status: 'wrongAnswer', time: '2h ago' },
    { id: '3', problemId: 'Three Sum', status: 'accepted', time: 'Yesterday' },
    { id: '4', problemId: 'Merge Intervals', status: 'tle', time: '2 days ago' },
  ];

  return (
    <Card variant="raised" style={{ padding: '32px' }}>
      <TitleRow>
        <Title>Recent Submissions</Title>
        <StyledLink href="/problems?filter=attempted">View all</StyledLink>
      </TitleRow>
      
      <div style={{ marginTop: '16px' }}>
        {mockSubmissions.map((sub) => (
          <SubmissionRow key={sub.id}>
            <StatusBadge status={sub.status as any}>
              {sub.status === 'wrongAnswer' ? 'Wrong Answer' : sub.status}
            </StatusBadge>
            <ProblemTitle>{sub.problemId}</ProblemTitle>
            <TimeText>{sub.time}</TimeText>
          </SubmissionRow>
        ))}
      </div>
    </Card>
  );
};
