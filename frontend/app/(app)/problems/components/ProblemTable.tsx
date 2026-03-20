'use client';

import React from 'react';
import { styled } from '@/stitches.config';
import { DifficultyChip, TopicTag, Button } from '@/components/ui';
import { useRouter } from 'next/navigation';

import { Search, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui';

const TableContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$4',
  width: '100%',
});

const SearchWrapper = styled('div', {
  display: 'flex',
  alignItems: 'center',
  backgroundColor: '$bgSecondary',
  borderRadius: '$md',
  padding: '0 $4',
  height: '44px',
  border: '1px solid $border',
  width: '100%',
  
  '&:focus-within': {
    borderColor: '$brand',
  },
});

const SearchInput = styled('input', {
  background: 'transparent',
  border: 'none',
  outline: 'none',
  color: '$textPrimary',
  fontSize: '$sm',
  marginLeft: '$3',
  width: '100%',
  '&::placeholder': { color: '$textTertiary' },
});

const TableHeader = styled('div', {
  display: 'grid',
  gridTemplateColumns: '80px 1fr 120px 100px',
  padding: '12px $4',
  borderBottom: '1px solid $borderStrong',
  color: '$textTertiary',
  fontSize: '11px',
  fontWeight: '700',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
});

const TableRow = styled('div', {
  display: 'grid',
  gridTemplateColumns: '80px 1fr 120px 100px',
  padding: '16px $4',
  borderBottom: '1px solid $border',
  alignItems: 'center',
  cursor: 'pointer',
  transition: 'background-color 0.2s ease',
  
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
  },
});

const Title = styled('span', {
  fontSize: '14px',
  fontWeight: '500',
  color: '$textPrimary',
});

const Acceptance = styled('span', {
  fontSize: '13px',
  color: '$textSecondary',
});

const StatusIcon = styled('div', {
  display: 'flex',
  justifyContent: 'center',
  color: '$success',
});

const EmptyCircle = styled('div', {
  width: '18px',
  height: '18px',
  borderRadius: '$full',
  border: '1px solid $borderStrong',
  margin: '0 auto',
});

export const ProblemTable = () => {
  const router = useRouter();

  const problems = [
    { id: '1', title: 'Two Sum', acceptance: '53.2%', goal: 'Easy', status: 'solved' },
    { id: '2', title: 'Add Two Numbers', acceptance: '44.8%', goal: 'Medium', status: 'none' },
    { id: '3', title: 'Longest Palindrome', acceptance: '33.1%', goal: 'Medium', status: 'none' },
    { id: '4', title: 'Median of Two Arrays', acceptance: '35.1%', goal: 'Hard', status: 'solved' },
    { id: '5', title: 'Reverse Integer', acceptance: '28.5%', goal: 'Easy', status: 'none' },
    { id: '6', title: 'String to Integer', acceptance: '11.8%', goal: 'Medium', status: 'none' },
  ];

  return (
    <TableContainer>
      <SearchWrapper>
        <Search size={18} color="var(--colors-textTertiary)" />
        <SearchInput placeholder="Search within the retrospective dataset..." />
      </SearchWrapper>

      <div style={{ backgroundColor: '$bgSecondary', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--colors-border)' }}>
        <TableHeader>
          <div style={{ textAlign: 'center' }}>Status</div>
          <div>Title</div>
          <div>Acceptance</div>
          <div>Goal</div>
        </TableHeader>

        {problems.map(p => (
          <TableRow key={p.id} onClick={() => router.push(`/solve/${p.id}`)}>
            <StatusIcon>
              {p.status === 'solved' ? <CheckCircle2 size={18} /> : <EmptyCircle />}
            </StatusIcon>
            <Title>{p.title}</Title>
            <Acceptance>{p.acceptance}</Acceptance>
            <div>
              <Badge status={p.goal === 'Easy' ? 'success' : p.goal === 'Medium' ? 'warning' : 'danger'} size="sm">
                {p.goal}
              </Badge>
            </div>
          </TableRow>
        ))}
      </div>
    </TableContainer>
  );
};
