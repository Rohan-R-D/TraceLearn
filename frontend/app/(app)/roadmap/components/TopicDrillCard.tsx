'use client';

import React, { useState } from 'react';
import { Card, SkillBar } from '@/components/ui';
import { styled } from '@/stitches.config';
import { ProgressChart } from './ProgressChart';
import Link from 'next/link';

const MasteryCard = styled('div', {
  backgroundColor: '$bgSecondary',
  borderRadius: '16px',
  padding: '32px',
  border: '1px solid $border',
  display: 'flex',
  flexDirection: 'column',
  gap: '$8',
});

const TopicTitle = styled('h2', {
  fontSize: '24px',
  fontWeight: '700',
  color: '$textPrimary',
  margin: 0,
});

const ScoreSection = styled('div', {
  display: 'flex',
  alignItems: 'baseline',
  gap: '$3',
});

const ScoreValue = styled('div', {
  fontSize: '64px',
  fontWeight: '800',
  color: '$danger', // e.g. for 18%
  letterSpacing: '-0.02em',
  lineHeight: 1,
});

const ScoreLabel = styled('div', {
  fontSize: '14px',
  fontWeight: '600',
  color: '$textTertiary',
  textTransform: 'uppercase',
});

const SectionLabel = styled('div', {
  fontSize: '11px',
  fontWeight: '700',
  color: '$textTertiary',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  marginBottom: '$3',
});

const InsightBox = styled('div', {
  backgroundColor: 'rgba(255, 255, 255, 0.03)',
  borderRadius: '8px',
  padding: '$4',
  border: '1px solid $border',
});

const InsightLabel = styled('div', {
  fontSize: '11px',
  fontWeight: '700',
  color: '$textTertiary',
  textTransform: 'uppercase',
  marginBottom: '$2',
});

const InsightText = styled('p', {
  fontSize: '14px',
  color: '$textSecondary',
  lineHeight: '1.6',
  margin: 0,
});

export const TopicDrillCard: React.FC<{ topic: string, score: number, trend: number[], hindsightInsight: string }> = ({ topic, score, trend, hindsightInsight }) => {
  const percentage = Math.round(score * 100);
  const color = score < 0.3 ? '$danger' : score < 0.6 ? '$warning' : '$success';

  return (
    <MasteryCard>
      <div>
        <TopicTitle>{topic}</TopicTitle>
        <ScoreSection style={{ marginTop: '24px' }}>
          <ScoreValue style={{ color: `var(--colors-${color.replace('$', '')})` }}>{percentage}%</ScoreValue>
          <ScoreLabel>Mastery Level</ScoreLabel>
        </ScoreSection>
      </div>

      <div>
        <SectionLabel>Performance Trend</SectionLabel>
        <div style={{ height: '60px', marginTop: '16px' }}>
          <ProgressChart data={trend} color={`var(--colors-${color.replace('$', '')})`} />
        </div>
      </div>

      <InsightBox>
        <InsightLabel>Mentor Insight</InsightLabel>
        <InsightText>{hindsightInsight}</InsightText>
      </InsightBox>
    </MasteryCard>
  );
};
