import React from 'react';
import { styled } from '../../stitches.config';

const Container = styled('div', {
  backgroundColor: '$bgSecondary',
  borderRadius: '$md',
  padding: '$3',
  display: 'flex',
  flexDirection: 'column',
  gap: '$1',
  borderLeft: '3px solid',

  variants: {
    type: {
      error: { borderLeftColor: '$danger' },
      concept: { borderLeftColor: '$brand' },
      pattern: { borderLeftColor: '$warning' },
      insight: { borderLeftColor: '$success' },
    },
  },
  defaultVariants: {
    type: 'concept',
  },
});

const LabelTag = styled('span', {
  fontSize: '$xs',
  fontWeight: '$medium',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',

  variants: {
    type: {
      error: { color: '$danger' },
      concept: { color: '$brand' },
      pattern: { color: '$warning' },
      insight: { color: '$success' },
    },
  },
});

const Text = styled('p', {
  fontSize: '$sm',
  color: '$textPrimary',
  margin: 0,
});

export interface HintCardProps {
  label: string;
  text: string;
  type: 'error' | 'concept' | 'pattern' | 'insight';
}

export const HintCard: React.FC<HintCardProps> = ({ label, text, type }) => {
  return (
    <Container type={type}>
      <LabelTag type={type}>{label}</LabelTag>
      <Text>{text}</Text>
    </Container>
  );
};
