'use client';

import React from 'react';
import { styled } from '@/stitches.config';
import { useUserStore } from '@/store/userStore';
import { StageTrack } from './components/StageTrack';
import { TopicDrillCard } from './components/TopicDrillCard';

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

const ContentWrapper = styled('div', {
  display: 'grid',
  gridTemplateColumns: 'minmax(400px, 1fr) 400px',
  gap: '$8',
  alignItems: 'start',
  
  '@media (max-width: 1024px)': {
    gridTemplateColumns: '1fr',
  },
});

export default function RoadmapPage() {
  const { profile } = useUserStore();

  return (
    <PageContainer>
      <HeaderSection>
        <TitleGroup>
          <Title>Path to Mastery</Title>
          <Subtitle>Visualizing your skill development and learning milestones</Subtitle>
        </TitleGroup>
      </HeaderSection>

      <ContentWrapper>
        <StageTrack currentStage={profile?.currentRoadmapStage || 'Basics'} />
        <div>
           <h2 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '24px', color: 'var(--colors-textPrimary)' }}>
             Detailed Mastery Breakdown
           </h2>
           <TopicDrillCard 
             topic="Dynamic Programming" 
             score={0.18} 
             trend={[0.1, 0.12, 0.15, 0.18, 0.16, 0.18, 0.18]} 
             hindsightInsight="Focus on base case initialization" 
           />
        </div>
      </ContentWrapper>
    </PageContainer>
  );
}
