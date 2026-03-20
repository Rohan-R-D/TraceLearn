'use client';

import React from 'react';
import { Card, HintCard } from '@/components/ui';
import { styled } from '@/stitches.config';
import { useUserStore } from '@/store/userStore';
import Link from 'next/link';

import { Lightbulb } from 'lucide-react';

const Label = styled('div', {
  fontSize: '11px',
  fontWeight: '600',
  color: '$textTertiary',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  marginBottom: '$6',
});

const InsightContent = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$4',
  alignItems: 'center',
  textAlign: 'center',
});

const IconWrapper = styled('div', {
  width: '48px',
  height: '48px',
  borderRadius: '$full',
  backgroundColor: 'rgba(107, 98, 202, 0.15)',
  color: '$brandLight',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

const InsightText = styled('p', {
  fontSize: '15px',
  color: '$textSecondary',
  lineHeight: '1.6',
  margin: 0,
});

const StyledLink = styled(Link, {
  display: 'block',
  fontSize: '13px',
  color: '$brandLight',
  textDecoration: 'none',
  fontWeight: '600',
  marginTop: '$6',
  textAlign: 'center',
  '&:hover': { color: '$brand' }
});

export const MentorInsightCard = () => {
  const { profile } = useUserStore();
  
  const weakTopic = profile?.weakTopics?.[0] || 'Dynamic Programming';

  return (
    <Card variant="raised" style={{ padding: '32px' }}>
      <Label>Mentor Insight</Label>
      
      <InsightContent>
        <IconWrapper>
          <Lightbulb size={24} />
        </IconWrapper>
        <InsightText>
          You've been struggling with {weakTopic.toLowerCase()}. I've curated a list of introductory problems to help you build intuition and master base cases.
        </InsightText>
      </InsightContent>
      
      <StyledLink href="/roadmap">SEE FULL ROADMAP</StyledLink>
    </Card>
  );
};
