'use client';

import React from 'react';
import { styled } from '@/stitches.config';
import { HintCard } from '@/components/ui';
import { useSessionStore } from '@/store/sessionStore';

const PanelContainer = styled('div', {
  height: '100%',
  backgroundColor: '$bgSecondary',
  borderLeft: '1px solid $border',
  display: 'flex',
  flexDirection: 'column',
  transition: 'width 250ms cubic-bezier(0.4, 0, 0.2, 1)',
  overflow: 'hidden',
  flexShrink: 0,
  
  variants: {
    expanded: {
      true: { width: '320px' },
      false: { width: '48px' },
    },
  },
});

const Header = styled('div', {
  height: '48px',
  display: 'flex',
  alignItems: 'center',
  padding: '0 $4',
  borderBottom: '1px solid $border',
  cursor: 'pointer',
  gap: '$3',
  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.03)' },
});

const Title = styled('span', {
  fontSize: '14px',
  fontWeight: '700',
  color: '$textPrimary',
  letterSpacing: '-0.01em',
});

const SectionLabel = styled('div', {
  fontSize: '11px',
  fontWeight: '700',
  color: '$textTertiary',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  marginBottom: '$3',
});

const ContentWrapper = styled('div', {
  flex: 1,
  padding: '$6',
  overflowY: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '$8',
});

const AnalysisText = styled('p', {
  fontSize: '14px',
  color: '$textSecondary',
  lineHeight: '1.6',
  margin: 0,
});

const ChainList = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$4',
});

const ChainItem = styled('div', {
  display: 'flex',
  gap: '$3',
  fontSize: '13px',
  color: '$textSecondary',
  
  '&::before': {
    content: '""',
    width: '6px',
    height: '6px',
    borderRadius: '$full',
    backgroundColor: '$brand',
    marginTop: '6px',
    flexShrink: 0,
  }
});

export const MentorPanel: React.FC<{ expanded: boolean, onToggle: () => void }> = ({ expanded, onToggle }) => {
  return (
    <PanelContainer expanded={expanded}>
      <Header onClick={onToggle}>
        <div style={{ width: 20, height: 20, borderRadius: 4, background: 'linear-gradient(135deg, #6B62CA 0%, #A8A1F0 100%)' }} />
        {expanded && <Title>TraceLearn IA</Title>}
      </Header>
      
      {expanded && (
        <ContentWrapper>
          <div>
            <SectionLabel>Code Analysis</SectionLabel>
            <AnalysisText>
              The current implementation has a time complexity of O(max(m, n)) and space complexity of O(max(m, n)). You're correctly using a carry variable to handle digits {">"} 9.
            </AnalysisText>
          </div>

          <div>
            <SectionLabel>Reasoning Chain</SectionLabel>
            <ChainList>
              <ChainItem>Initializes a dummy node to act as the head of the result list.</ChainItem>
              <ChainItem>Iterates through both input lists simultaneously using a while loop.</ChainItem>
              <ChainItem>Calculates the sum of current digits and the carry from the previous step.</ChainItem>
              <ChainItem>Updates the carry for the next position (sum / 10).</ChainItem>
              <ChainItem>Creates a new node with the current digit (sum % 10).</ChainItem>
            </ChainList>
          </div>
        </ContentWrapper>
      )}
    </PanelContainer>
  );
};
