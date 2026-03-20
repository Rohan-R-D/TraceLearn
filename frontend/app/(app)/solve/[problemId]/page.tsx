'use client';

import React, { useState } from 'react';
import { styled } from '@/stitches.config';
import { ProblemPane } from './components/ProblemPane';
import { EditorPane } from './components/EditorPane';
import { MentorPanel } from './components/MentorPanel';
import { useQuery } from '@tanstack/react-query';
import { getProblem } from '@/lib/api/problems';

const ArenaContainer = styled('div', {
  display: 'flex',
  height: 'calc(100vh - 64px)',
  width: '100%',
  overflow: 'hidden',
  backgroundColor: '$bgPrimary',
});

const ColumnProblem = styled('div', {
  width: '400px',
  borderRight: '1px solid $border',
  backgroundColor: '$bgPrimary',
  display: 'flex',
  flexDirection: 'column',
  flexShrink: 0,
});

const ColumnEditor = styled('div', {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '$editorBg',
  minWidth: '400px',
});

export default function SolvePage({ params }: { params: { problemId: string } }) {
  const [mentorExpanded, setMentorExpanded] = useState(true);

  // Mock data for demo
  const mockProblem = {
    id: 'add-two-numbers',
    title: 'Add Two Numbers',
    difficulty: 'Medium' as const,
    topics: ['Arrays', 'Math', 'Linked List'],
    description: `You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list. 

You may assume the two numbers do not contain any leading zero, except the number 0 itself.`,
    examples: [
        { input: "l1 = [2,4,3], l2 = [5,6,4]", output: "[7,0,8]", explanation: "342 + 465 = 807." }
    ]
  };

  const { data: problem, isLoading } = useQuery({
    queryKey: ['problem', params.problemId],
    queryFn: () => getProblem(params.problemId),
    initialData: mockProblem as any,
  });

  return (
    <ArenaContainer>
      <ColumnProblem>
        <ProblemPane problem={problem as any} />
      </ColumnProblem>
      
      <ColumnEditor>
        <EditorPane problem={problem as any} />
      </ColumnEditor>
      
      <MentorPanel 
        expanded={mentorExpanded} 
        onToggle={() => setMentorExpanded(!mentorExpanded)} 
      />
    </ArenaContainer>
  );
}
