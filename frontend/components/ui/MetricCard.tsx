import React from 'react';
import { styled } from '../../stitches.config';

const CardContainer = styled('div', {
  backgroundColor: '$bgSecondary',
  borderRadius: '$md',
  padding: '24px',
  display: 'flex',
  flexDirection: 'column',
  gap: '$2',
  border: '1px solid $border',
  transition: 'all 0.2s ease',
  
  '&:hover': {
    borderColor: '$borderStrong',
    transform: 'translateY(-2px)',
  },
});

const Label = styled('span', {
  fontSize: '11px',
  fontWeight: '600',
  color: '$textTertiary',
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
});

const ValueRow = styled('div', {
  display: 'flex',
  alignItems: 'baseline',
  gap: '$2',
});

const Value = styled('span', {
  fontSize: '28px',
  fontWeight: '700',
  color: '$textPrimary',
});

const SubText = styled('span', {
  fontSize: '12px',
  color: '$textTertiary',
});

const TrendText = styled('span', {
  fontSize: '14px',
  fontWeight: '500',
  variants: {
    dir: {
      up: { color: '$success' },
      down: { color: '$danger' },
    },
  },
});

export interface MetricCardProps {
  label: string;
  value: string | number;
  sub?: string;
  trend?: 'up' | 'down' | null;
}

export const MetricCard: React.FC<MetricCardProps> = ({ label, value, sub, trend }) => {
  return (
    <CardContainer>
      <Label>{label}</Label>
      <ValueRow>
        <Value>{value}</Value>
        {trend === 'up' && <TrendText dir="up">↗up</TrendText>}
        {trend === 'down' && <TrendText dir="down">↘down</TrendText>}
      </ValueRow>
      {sub && <SubText>{sub}</SubText>}
    </CardContainer>
  );
};
