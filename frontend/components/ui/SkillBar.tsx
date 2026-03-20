import React, { useEffect, useState } from 'react';
import { styled, keyframes } from '../../stitches.config';

const fillAnimation = keyframes({
  '0%': { width: '0%' },
});

const Container = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$2',
  width: '100%',
});

const LabelRow = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '12px',
  fontWeight: '500',
  color: '$textPrimary',
  fontFamily: 'var(--fonts-sans)',
});

const Percentage = styled('span', {
  color: '$success',
  fontSize: '11px',
});

const Track = styled('div', {
  width: '100%',
  height: '6px',
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  borderRadius: '$full',
  overflow: 'hidden',
});

const Fill = styled('div', {
  height: '100%',
  borderRadius: '$full',
  transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
  animation: `${fillAnimation} 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards`,
});

export interface SkillBarProps {
  topic: string;
  score: number; // 0-100
  showLabel?: boolean;
  color?: string;
}

export const SkillBar: React.FC<SkillBarProps> = ({ topic, score, showLabel = true, color = '$success' }) => {
  const [width, setWidth] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => setWidth(score), 50);
    return () => clearTimeout(timer);
  }, [score]);

  // Map color token to CSS value if it starts with $
  const backgroundColor = color.startsWith('$') ? `var(--colors-${color.slice(1)})` : color;

  return (
    <Container>
      {showLabel && (
        <LabelRow>
          <span>{topic}</span>
          <Percentage style={{ color: backgroundColor }}>{Math.round(score)}%</Percentage>
        </LabelRow>
      )}
      <Track>
        <Fill style={{ width: `${width}%`, backgroundColor }} />
      </Track>
    </Container>
  );
};
