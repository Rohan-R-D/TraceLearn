'use client';

import React from 'react';
import { styled } from '@/stitches.config';
import { MetricCard } from '@/components/ui';
import { useUserStore } from '@/store/userStore';
import { SkillScoresCard } from './components/SkillScoresCard';
import { RecentSubmissionsCard } from './components/RecentSubmissionsCard';
import { NextProblemCard } from './components/NextProblemCard';
import { MentorInsightCard } from './components/MentorInsightCard';

const DashboardContainer = styled('div', {
  padding: '$8',
  display: 'flex',
  flexDirection: 'column',
  gap: '$8',
  maxWidth: '1400px',
  margin: '0 auto',
  width: '100%',
});

const HeaderSection = styled('header', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$1',
});

const WelcomeTitle = styled('h1', {
  fontSize: '32px',
  fontWeight: '700',
  color: '$textPrimary',
  margin: 0,
});

const WelcomeSub = styled('p', {
  fontSize: '$md',
  color: '$textTertiary',
  margin: 0,
  fontFamily: 'var(--fonts-mono)',
});

const Grid3Col = styled('div', {
  display: 'grid',
  gridTemplateColumns: '1fr 340px',
  gap: '$8',
  alignItems: 'start',
  
  '@media (max-width: 1200px)': {
    gridTemplateColumns: '1fr',
  },
});

const MainPanel = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$8',
});

const SidePanel = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$4',
});

const MetricGrid = styled('div', {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '$4',
  
  '@media (max-width: 900px)': {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
});

const BottomMiniGrid = styled('div', {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '$4',
});

export default function DashboardPage() {
  const { profile } = useUserStore();
  
  const accuracyRate = profile?.behavior?.accuracyRate || 0.85;
  const avgMin = profile?.behavior?.avgTime || 18;
  const level = profile?.currentRoadmapStage === 'Basics' ? 1 
              : profile?.currentRoadmapStage === 'Intermediate' ? 2 
              : 14;
              
  return (
    <DashboardContainer>
      <HeaderSection>
        <WelcomeTitle>System Overview</WelcomeTitle>
        <WelcomeSub>Welcome back, developer. Your retrospective analysis is ready.</WelcomeSub>
      </HeaderSection>

      <Grid3Col>
        <MainPanel>
          <MetricGrid>
            <MetricCard 
              label="PROBLEMS SOLVED" 
              value={422} 
              sub="+3 this week" 
            />
            <MetricCard 
              label="ACCURACY" 
              value={`${Math.round(accuracyRate * 100)}%`} 
              trend="up" 
            />
            <MetricCard 
              label="AVG TIME" 
              value={`${avgMin}m`} 
              sub="per problem" 
            />
            <MetricCard 
              label="XP THIS WEEK" 
              value="12,450" 
              sub={`level ${level}`} 
            />
          </MetricGrid>

          <SkillScoresCard />
          <RecentSubmissionsCard />
        </MainPanel>

        <SidePanel>
          <NextProblemCard />
          <MentorInsightCard />
          <BottomMiniGrid>
             <MetricCard label="GLOBAL RANK" value="#2,841" />
             <MetricCard label="STREAK" value="14 Days" />
          </BottomMiniGrid>
        </SidePanel>
      </Grid3Col>
    </DashboardContainer>
  );
}
