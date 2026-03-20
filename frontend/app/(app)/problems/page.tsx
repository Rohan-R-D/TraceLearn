'use client';

import React from 'react';
import { styled } from '@/stitches.config';
import { FilterSidebar } from './components/FilterSidebar';
import { ProblemTable } from './components/ProblemTable';

const PageContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  backgroundColor: '$bgPrimary',
  padding: '$8',
  maxWidth: '1400px',
  margin: '0 auto',
  width: '100%',
  gap: '$8',
});

const ContentWrapper = styled('div', {
  display: 'grid',
  gridTemplateColumns: '240px 1fr',
  gap: '$8',
  alignItems: 'start',
  
  '@media (max-width: 1024px)': {
    gridTemplateColumns: '1fr',
  },
});

const HeaderSection = styled('header', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});

const TitleGroup = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$1',
});

const Title = styled('h1', {
  fontSize: '32px',
  fontWeight: '700',
  color: '$textPrimary',
  margin: 0,
});

const Subtitle = styled('p', {
  fontSize: '$md',
  color: '$textTertiary',
  margin: 0,
  fontFamily: 'var(--fonts-mono)',
});

const RecommendButton = styled('button', {
  background: 'linear-gradient(135deg, $brand 0%, $brandLight 100%)',
  color: 'white',
  border: 'none',
  padding: '$3 $6',
  borderRadius: '$md',
  fontWeight: '600',
  fontSize: '$sm',
  cursor: 'pointer',
  transition: 'transform 0.2s ease',
  
  '&:hover': {
    transform: 'translateY(-1px)',
    filter: 'brightness(1.1)',
  },
});

export default function ProblemsPage() {
  return (
    <PageContainer>
      <HeaderSection>
        <TitleGroup>
          <Title>Problem Analysis</Title>
          <Subtitle>Explore and analyze the retrospective dataset</Subtitle>
        </TitleGroup>
        <RecommendButton>Recommend for me</RecommendButton>
      </HeaderSection>

      <ContentWrapper>
        <FilterSidebar />
        <ProblemTable />
      </ContentWrapper>
    </PageContainer>
  );
}
