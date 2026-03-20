'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { styled } from '@/stitches.config';
import { Button, Badge } from '@/components/ui';
import { useSessionStore } from '@/store/sessionStore';
import { useUserStore } from '@/store/userStore';
import { useSubmission } from '@/lib/hooks/useSubmission';
import { Problem } from '@/types';
import { SubmissionDrawer } from './SubmissionDrawer';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

const PaneContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  backgroundColor: '$editorBg',
});

const EditorTopBar = styled('div', {
  height: '48px',
  backgroundColor: '$bgPrimary',
  borderBottom: '1px solid $border',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 $4',
});

const LeftControls = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$4',
});

const RightControls = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$3',
});

const LangSelect = styled('select', {
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  color: '$textPrimary',
  border: '1px solid $border',
  borderRadius: '6px',
  padding: '6px 12px',
  fontSize: '13px',
  fontWeight: '500',
  outline: 'none',
  cursor: 'pointer',
  
  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.08)' },
});

const EditorFooter = styled('div', {
  height: '56px',
  backgroundColor: '$bgPrimary',
  borderTop: '1px solid $border',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 $6',
});

const ActionButtons = styled('div', {
  display: 'flex',
  gap: '$3',
});

const SecondaryButton = styled('button', {
  backgroundColor: 'transparent',
  color: '$textPrimary',
  border: '1px solid $borderStrong',
  padding: '8px 16px',
  borderRadius: '6px',
  fontSize: '13px',
  fontWeight: '600',
  cursor: 'pointer',
  
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  }
});

const PrimaryButton = styled('button', {
  backgroundColor: '$brand',
  color: 'white',
  border: 'none',
  padding: '8px 24px',
  borderRadius: '6px',
  fontSize: '13px',
  fontWeight: '600',
  cursor: 'pointer',
  
  '&:hover': {
    filter: 'brightness(1.1)',
  },
  
  '&:disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  }
});

export const EditorPane: React.FC<{ problem: any }> = ({ problem }) => {
  const [lang, setLang] = useState('java');
  const [drawerOpen, setDrawerOpen] = useState(false);
  
  const { codeDraft, setCodeDraft } = useSessionStore();
  const { profile } = useUserStore();
  const { mutate: submitCode, isPending } = useSubmission();

  const handleEditorChange = (value: string | undefined) => {
    setCodeDraft(value || '');
  };

  const handleSubmit = () => {
    if (!profile?.id) return;
    submitCode({
      problemId: problem.id,
      language: lang,
      code: codeDraft,
    });
  };

  return (
    <PaneContainer>
      <EditorTopBar>
        <LeftControls>
          <LangSelect value={lang} onChange={e => setLang(e.target.value)}>
            <option value="java">Java</option>
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="cpp">C++</option>
          </LangSelect>
        </LeftControls>
        <RightControls>
          <Button variant="ghost" size="sm" onClick={() => setDrawerOpen(true)}>History</Button>
        </RightControls>
      </EditorTopBar>

      <div style={{ flex: 1, position: 'relative' }}>
        <MonacoEditor
          theme="vs-dark"
          language={lang}
          value={codeDraft || `public class Solution {\n    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n        \n    }\n}`}
          onChange={handleEditorChange}
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            padding: { top: 20, bottom: 20 },
            renderLineHighlight: 'all',
            lineNumbersMinChars: 3,
            folding: true,
          }}
        />
      </div>

      <EditorFooter>
        <Button variant="ghost" style={{ color: '$textSecondary', fontSize: '13px' }}>Console</Button>
        <ActionButtons>
           <SecondaryButton>Run Code</SecondaryButton>
           <PrimaryButton onClick={handleSubmit} disabled={isPending}>
             {isPending ? 'Submitting...' : 'Submit'}
           </PrimaryButton>
        </ActionButtons>
      </EditorFooter>

      {drawerOpen && (
        <SubmissionDrawer problemId={problem.id} onClose={() => setDrawerOpen(false)} />
      )}
    </PaneContainer>
  );
};
