'use client';

import React from 'react';
import { styled } from '@/stitches.config';
import { Badge } from '@/components/ui';

const DrawerOverlay = styled('div', {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.4)',
  zIndex: 10,
});

const DrawerPanel = styled('div', {
  position: 'absolute',
  top: 0,
  right: 0,
  bottom: 0,
  width: '300px',
  backgroundColor: '$bgPrimary',
  borderLeft: '1px solid $border',
  boxShadow: '-4px 0 16px rgba(0,0,0,0.1)',
  zIndex: 11,
  display: 'flex',
  flexDirection: 'column',
  transform: 'translateX(0)',
  animation: 'slideIn 300ms ease',
  '@keyframes slideIn': {
    from: { transform: 'translateX(100%)' },
    to: { transform: 'translateX(0)' },
  },
});

const Header = styled('div', {
  padding: '$4',
  borderBottom: '1px solid $border',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});

const Title = styled('h3', {
  margin: 0,
  fontSize: '$md',
  color: '$textPrimary',
});

const CloseBtn = styled('button', {
  background: 'none',
  border: 'none',
  fontSize: '$lg',
  color: '$textSecondary',
  cursor: 'pointer',
});

const Row = styled('div', {
  padding: '$3 $4',
  borderBottom: '1px solid $border',
  display: 'flex',
  flexDirection: 'column',
  gap: '$2',
  '&:hover': { backgroundColor: '$bgSecondary' }
});

const RowTop = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});

const ViewCode = styled('button', {
  background: 'none',
  border: 'none',
  color: '$brand',
  fontSize: '$xs',
  cursor: 'pointer',
  '&:hover': { textDecoration: 'underline' }
});

export const SubmissionDrawer: React.FC<{ problemId: string, onClose: () => void }> = ({ problemId, onClose }) => {
  const history = [
    { id: '1', time: '10 mins ago', status: 'wrongAnswer' as const, lang: 'python' },
    { id: '2', time: '1 hour ago', status: 'tle' as const, lang: 'python' },
  ];

  return (
    <>
      <DrawerOverlay onClick={onClose} />
      <DrawerPanel>
        <Header>
          <Title>Submission History</Title>
          <CloseBtn onClick={onClose}>×</CloseBtn>
        </Header>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {history.map(item => (
            <Row key={item.id}>
              <RowTop>
                <Badge status={item.status} size="sm">{item.status}</Badge>
                <div style={{ fontSize: '12px', color: 'var(--colors-textTertiary)' }}>{item.time}</div>
              </RowTop>
              <RowTop>
                <div style={{ fontSize: '12px', color: 'var(--colors-textSecondary)' }}>{item.lang}</div>
                <ViewCode>View code</ViewCode>
              </RowTop>
            </Row>
          ))}
        </div>
      </DrawerPanel>
    </>
  );
};
