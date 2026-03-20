'use client';

import React from 'react';
import { Card, SkillBar } from '@/components/ui';
import { useUserStore } from '@/store/userStore';
import { styled } from '@/stitches.config';

const Title = styled('h3', {
  fontSize: '18px',
  fontWeight: '700',
  color: '$textPrimary',
  margin: 0,
});

const Description = styled('p', {
  fontSize: '13px',
  color: '$textTertiary',
  margin: '4px 0 0 0',
});

const Timestamp = styled('div', {
  fontSize: '11px',
  color: '$textTertiary',
  marginTop: '24px',
});

export const SkillScoresCard = () => {
  const { profile } = useUserStore();
  
  // Use mockup data if real data is sparse for demonstration
  const mockupSkills = [
    { topic: 'Arrays & Strings', score: 92, color: '$success' },
    { topic: 'Trees & Graphs', score: 78, color: '$success' },
    { topic: 'Sorting', score: 64, color: '$brand' },
    { topic: 'Dynamic Programming', score: 18, color: '$danger' },
  ];

  const skillScores = (profile?.skillScores && Object.keys(profile.skillScores).length > 0)
    ? Object.entries(profile.skillScores).map(([topic, score]) => ({
        topic,
        score: score as number,
        color: (score as number) > 70 ? '$success' : (score as number) > 40 ? '$brand' : '$danger'
      }))
    : mockupSkills;

  return (
    <Card variant="raised" style={{ padding: '32px' }}>
      <Title>Skill scores — TraceLearn analysis</Title>
      <Description>Performance across core computer science domains</Description>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
        {skillScores.map(skill => (
          <SkillBar 
            key={skill.topic} 
            topic={skill.topic} 
            score={skill.score} 
            color={skill.color}
          />
        ))}
      </div>
      <Timestamp>Updated 2 min ago</Timestamp>
    </Card>
  );
};
