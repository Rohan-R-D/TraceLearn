'use client';

import React from 'react';
import { styled } from '@/stitches.config';

const TrackContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$8',
  position: 'relative',
  paddingLeft: '24px',
  
  '&::before': {
    content: '""',
    position: 'absolute',
    left: '7px',
    top: '24px',
    bottom: '24px',
    width: '2px',
    background: 'linear-gradient(to bottom, $brand 0%, $border 100%)',
    zIndex: 0,
  }
});

const StageCard = styled('div', {
  backgroundColor: '$bgSecondary',
  borderRadius: '12px',
  padding: '$6',
  border: '1px solid $border',
  display: 'flex',
  flexDirection: 'column',
  gap: '$2',
  position: 'relative',
  transition: 'all 0.2s ease',
  cursor: 'pointer',
  
  '&:hover': {
    transform: 'translateX(4px)',
    borderColor: '$brand',
  },
  
  variants: {
    status: {
      completed: { backgroundColor: 'rgba(255, 255, 255, 0.02)' },
      current: { 
        borderColor: '$brand', 
        backgroundColor: 'rgba(107, 98, 202, 0.05)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
      },
      locked: { opacity: 0.5, cursor: 'not-allowed' },
    }
  }
});

const StageLabel = styled('div', {
  fontSize: '11px',
  fontWeight: '700',
  color: '$textTertiary',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
});

const StageTitle = styled('h3', {
  fontSize: '18px',
  fontWeight: '700',
  color: '$textPrimary',
  margin: 0,
});

const StatusBadge = styled('div', {
  fontSize: '10px',
  fontWeight: '600',
  padding: '4px 8px',
  borderRadius: '4px',
  width: 'fit-content',
  marginTop: '$2',
  
  variants: {
    status: {
      completed: { backgroundColor: '$successLight', color: '$success' },
      current: { backgroundColor: '$brandLight', color: '$bgSecondary' },
      locked: { backgroundColor: '$border', color: '$textTertiary' },
    }
  }
});

const NodeDot = styled('div', {
  position: 'absolute',
  left: '-24px',
  top: '24px',
  width: '16px',
  height: '16px',
  borderRadius: '$full',
  backgroundColor: '$bgPrimary',
  border: '3px solid $border',
  zIndex: 1,
  transform: 'translateX(-50%)',
  
  variants: {
    status: {
      completed: { borderColor: '$success', backgroundColor: '$success' },
      current: { borderColor: '$brand', backgroundColor: '$brand' },
      locked: { borderColor: '$border' },
    }
  }
});

export const StageTrack: React.FC<{ currentStage: string }> = ({ currentStage }) => {
  const stages = [
    { id: 1, name: 'Fundamentals', topics: '7/7 COMPLETED', status: 'completed' as const },
    { id: 2, name: 'Arrays & Hashing', topics: 'CURRENT FOCUS', status: 'current' as const },
    { id: 3, name: 'Stack', topics: 'LOCKED', status: 'locked' as const },
    { id: 4, name: 'Linked List', topics: 'LOCKED', status: 'locked' as const },
  ];

  return (
    <TrackContainer>
      {stages.map((stage) => (
        <div key={stage.id} style={{ position: 'relative' }}>
          <NodeDot status={stage.status} />
          <StageCard status={stage.status}>
            <StageLabel>Stage {stage.id}</StageLabel>
            <StageTitle>{stage.name}</StageTitle>
            <StatusBadge status={stage.status}>{stage.topics}</StatusBadge>
          </StageCard>
        </div>
      ))}
    </TrackContainer>
  );
};
