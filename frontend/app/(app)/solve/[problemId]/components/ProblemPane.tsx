'use client';

import React from 'react';
import { styled } from '@/stitches.config';
import { Problem } from '@/types';
import { Badge } from '@/components/ui';
import ReactMarkdown from 'react-markdown';

const PaneContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
});

const TabRow = styled('div', {
  display: 'flex',
  gap: '$6',
  padding: '0 $6',
  borderBottom: '1px solid $border',
  backgroundColor: '$bgPrimary',
  height: '48px',
  alignItems: 'center',
});

const Tab = styled('div', {
  fontSize: '13px',
  fontWeight: '600',
  color: '$textTertiary',
  cursor: 'pointer',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  transition: 'color 0.2s ease',
  
  '&:hover': { color: '$textPrimary' },
  
  variants: {
    active: {
      true: {
        color: '$textPrimary',
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '2px',
          backgroundColor: '$brand',
        }
      }
    }
  }
});

const ScrollArea = styled('div', {
  flex: 1,
  overflowY: 'auto',
  padding: '$8',
  backgroundColor: '$bgPrimary',
});

const ProblemHeader = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$3',
  marginBottom: '$6',
});

const Title = styled('h1', {
  fontSize: '28px',
  fontWeight: '700',
  color: '$textPrimary',
  margin: 0,
});

const BadgeRow = styled('div', {
  display: 'flex',
  gap: '$2',
  alignItems: 'center',
});

const MarkdownContent = styled('div', {
  fontSize: '15px',
  color: '$textSecondary',
  lineHeight: '1.7',
  
  '& p': { marginBottom: '$4' },
  '& h3': { color: '$textPrimary', marginTop: '$6', marginBottom: '$3' },
  
  '& pre': {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: '$4',
    borderRadius: '8px',
    border: '1px solid $border',
    margin: '$4 0',
    fontFamily: 'var(--fonts-mono)',
    fontSize: '13px',
  },
  
  '& code:not(pre code)': {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: '2px 4px',
    borderRadius: '4px',
    color: '$brandLight',
    fontFamily: 'var(--fonts-mono)',
  }
});

export const ProblemPane: React.FC<{ problem: any }> = ({ problem }) => {
  return (
    <PaneContainer>
      <TabRow>
        <Tab active>Description</Tab>
        <Tab>Solutions</Tab>
        <Tab>Submissions</Tab>
      </TabRow>
      
      <ScrollArea>
        <ProblemHeader>
          <Title>{problem.title}</Title>
          <BadgeRow>
             <Badge status="warning" size="sm" style={{ fontWeight: 700 }}>{problem.difficulty}</Badge>
             <div style={{ fontSize: '12px', color: 'var(--colors-textTertiary)' }}>
               Topics: <span style={{ color: 'var(--colors-textSecondary)' }}>{problem.topics?.join(', ')}</span>
             </div>
          </BadgeRow>
        </ProblemHeader>

        <MarkdownContent>
          <ReactMarkdown>{problem.description || 'No description provided.'}</ReactMarkdown>
          
          {problem.examples?.map((ex: any, i: number) => (
            <div key={i}>
              <h3>Example {i + 1}</h3>
              <pre>
                <strong>Input:</strong> {ex.input}<br />
                <strong>Output:</strong> {ex.output}<br />
                {ex.explanation && <><strong>Explanation:</strong> {ex.explanation}</>}
              </pre>
            </div>
          ))}
        </MarkdownContent>
      </ScrollArea>
    </PaneContainer>
  );
};
