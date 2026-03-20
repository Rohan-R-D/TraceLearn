'use client';

import React from 'react';
import { styled } from '../../stitches.config';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

const LayoutContainer = styled('div', {
  display: 'flex',
  height: '100vh',
  width: '100vw',
  overflow: 'hidden',
  background: '$bgGradient',
});

const MainColumn = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  overflow: 'hidden',
});

const ContentArea = styled('main', {
  flex: 1,
  overflow: 'auto',
  backgroundColor: '$bgTertiary',
});

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <LayoutContainer>
      <Sidebar />
      <MainColumn>
        <TopBar />
        <ContentArea>
          {children}
        </ContentArea>
      </MainColumn>
    </LayoutContainer>
  );
};
