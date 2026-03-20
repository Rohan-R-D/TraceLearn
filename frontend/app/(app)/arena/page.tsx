'use client';

import React, { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { styled } from '@/stitches.config';
import { Button, Card } from '@/components/ui';
import { api } from '@/lib/api';
import { useSessionStore } from '@/store/sessionStore';
import { RunResult, RunTestResult, Problem } from '@/types';

const LANGUAGE_OPTIONS = [
  { id: 71, label: 'Python 3', value: 'python', starter: 'def solve(input_data):\n    # Your code here\n    pass\n' },
  { id: 93, label: 'JavaScript', value: 'javascript', starter: 'function solve(inputData) {\n    // Your code here\n    return "";\n}\n' },
  { id: 62, label: 'Java', value: 'java', starter: 'class Solution {\n    public static void main(String[] args) {\n        // Your code here\n    }\n}\n' }
];

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

const ArenaContainer = styled('div', {
  minHeight: 'calc(100vh - 64px)',
  width: '100%',
  display: 'flex',
  gap: '$6',
  padding: '$6',
  backgroundColor: '$bgPrimary',
  flexWrap: 'wrap',
});

const LeftCol = styled('div', {
  flex: '0 0 420px',
  maxWidth: '420px',
});

const RightCol = styled('div', {
  flex: '1 1 600px',
  minWidth: '320px',
});

const SectionTitle = styled('h2', {
  fontSize: '$xl',
  fontWeight: '$medium',
  margin: 0,
  color: '$textPrimary',
});

const SectionSub = styled('p', {
  margin: '$2 0 0 0',
  color: '$textSecondary',
  fontSize: '$sm',
  lineHeight: 1.5,
});

const TestCaseRow = styled('div', {
  padding: '$3 $4',
  border: '1px solid $border',
  borderRadius: '$md',
  backgroundColor: '$bgSecondary',
  marginTop: '$3',
});

const CodeBox = styled('div', {
  border: '1px solid $border',
  borderRadius: '$lg',
  overflow: 'hidden',
  backgroundColor: '$bgSecondary',
});

const FooterRow = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '$4',
  padding: '$4',
  borderTop: '1px solid $border',
});

const ErrorText = styled('div', {
  marginTop: '$3',
  color: '$warning',
  fontSize: '$sm',
});

function toMonacoLanguage(languageLabel: string): string {
  const v = (languageLabel || '').toLowerCase();
  if (v.includes('python')) return 'python';
  if (v.includes('javascript')) return 'javascript';
  if (v.includes('node') || v.includes('js')) return 'javascript';
  if (v.includes('c++')) return 'cpp';
  return 'plaintext';
}

export default function ArenaPage() {
  const {
    currentProblem,
    setCurrentProblem,
    currentLanguageId,
    setCurrentLanguageId,
    currentCode,
    setCurrentCode,
    lastRunResult,
    setLastRunResult,
    aiFeedback,
    setAiFeedback,
    isSubmitting,
    setIsSubmitting,
  } = useSessionStore();

  const [monacoLang, setMonacoLang] = useState('python');
  const [arenaError, setArenaError] = useState<string | null>(null);
  const [starterLoaded, setStarterLoaded] = useState(false);

  const challengeIdNumber = useMemo(() => {
    if (!currentProblem) return null;
    const id = Number(currentProblem.id);
    if (!Number.isFinite(id)) return null;
    return id;
  }, [currentProblem]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setArenaError(null);
        setLastRunResult(null);
        setAiFeedback(null);
        const res = await api.get('/challenges/next');
        if (cancelled) return;

        const ch = res.data as any;
        const problem: Problem = {
          id: String(ch.id),
          title: ch.title ?? 'Challenge',
          description: ch.description ?? '',
          difficulty: 'easy',
          topic: '',
          subtopic: '',
          testCases: Array.isArray(ch.tests)
            ? ch.tests.map((t: any) => ({
                input: String(t.stdin ?? ''),
                expectedOutput: String(t.expected_output ?? ''),
              }))
            : [],
        };

        setCurrentProblem(problem);
        setCurrentLanguageId(Number(ch.language_id));
        setMonacoLang(toMonacoLanguage(ch.language_label ?? 'Python 3'));
        if (!starterLoaded) {
          setCurrentCode(String(ch.starter_code ?? ''));
          setStarterLoaded(true);
        }
      } catch (e: any) {
        if (cancelled) return;
        if (e?.response?.status === 401) {
          setArenaError('Unauthorized — please login again');
        } else {
          setArenaError('Server not reachable');
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [setCurrentProblem, setCurrentLanguageId, setCurrentCode, setLastRunResult, setMonacoLang, starterLoaded]);

  async function runOneTest(caseNumber: number, input: string, expectedOutput: string): Promise<RunTestResult> {
    if (!challengeIdNumber || !currentLanguageId) {
      throw new Error('Missing challenge metadata');
    }

    const res = await api.post('/submissions/run', {
      challenge_id: challengeIdNumber,
      source_code: currentCode,
      language_id: currentLanguageId,
      stdin: input,
    });

    const stdout: string = String(res.data?.stdout ?? '');
    const stderr: string = String(res.data?.stderr ?? '');
    const actualTrimmed = stdout.trim();
    const expectedTrimmed = String(expectedOutput ?? '').trim();
    const passed = actualTrimmed === expectedTrimmed;

    return {
      case_number: caseNumber,
      input,
      expected: String(expectedOutput ?? ''),
      actual: stdout,
      passed,
      error: passed ? null : stderr || null,
      ai_feedback: res.data?.ai_feedback,
    } as any;
  }

  const handleRun = async () => {
    setArenaError(null);
    setIsSubmitting(true);
    try {
      if (!currentProblem || !currentLanguageId || !challengeIdNumber) {
        setArenaError('Challenge not loaded');
        return;
      }

      const tests = currentProblem.testCases ?? [];
      const results: RunTestResult[] = [];
      let stdoutLast = '';
      let stderrLast = '';
      let passedCount = 0;
      let aiFeedbackLast = null;

      for (let i = 0; i < tests.length; i += 1) {
        const tc = tests[i];
        const result = await runOneTest(i + 1, tc.input, tc.expectedOutput) as any;
        results.push(result);
        if (result.passed) passedCount += 1;

        stdoutLast = result.actual;
        stderrLast = result.error ? String(result.error) : '';
        if (result.ai_feedback) aiFeedbackLast = result.ai_feedback;
      }

      const outcome = passedCount === tests.length ? 'passed' : 'failed';
      const runResult: RunResult = {
        outcome,
        tests_passed: passedCount,
        tests_total: tests.length,
        test_results: results,
        stdout: stdoutLast,
        stderr: stderrLast,
        runtime_ms: null,
      };

      setLastRunResult(runResult);
      setAiFeedback(aiFeedbackLast);
    } catch (e: any) {
      if (e?.response?.status === 401) setArenaError('Unauthorized — please login again');
      else setArenaError('Execution failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ArenaContainer>
      <LeftCol>
        <SectionTitle>{currentProblem?.title ?? 'Loading...'}</SectionTitle>
        <SectionSub>{currentProblem?.description ?? ''}</SectionSub>

        <div style={{ marginTop: '$5' }}>
          <SectionTitle style={{ fontSize: '$lg' }}>Test Cases</SectionTitle>
          {(currentProblem?.testCases ?? []).map((tc, idx) => (
            <TestCaseRow key={idx}>
              <div style={{ fontWeight: 600, fontSize: '$sm' }}>Case {idx + 1}</div>
              <div style={{ fontSize: '$xs', color: '$textTertiary', marginTop: '$1' }}>
                Input: <span style={{ fontFamily: 'var(--fonts-mono)' }}>{tc.input}</span>
              </div>
              <div style={{ fontSize: '$xs', color: '$textTertiary', marginTop: '$1' }}>
                Expected: <span style={{ fontFamily: 'var(--fonts-mono)' }}>{tc.expectedOutput}</span>
              </div>
            </TestCaseRow>
          ))}
        </div>

        {arenaError ? <ErrorText>{arenaError}</ErrorText> : null}

        <div style={{ marginTop: '$4' }}>
          <Card variant="flat" style={{ padding: '$4' }}>
            <div style={{ fontWeight: 700, marginBottom: '$4', color: '$textPrimary' }}>AI feedback</div>
            {aiFeedback ? (
              <>
                <div style={{ fontSize: '$sm', color: '$textPrimary', marginBottom: '$3', lineHeight: 1.6 }}>
                  {aiFeedback.analysis}
                </div>
                <div style={{ fontSize: '$sm', color: '$textSecondary', lineHeight: 1.6 }}>
                  <ul style={{ paddingLeft: '20px', margin: 0 }}>
                    {aiFeedback.reasoning.map((reason: string, idx: number) => (
                      <li key={idx} style={{ marginBottom: '6px' }}>{reason}</li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <div style={{ fontSize: '$sm', color: '$textSecondary' }}>
                AI feedback will be available soon
              </div>
            )}
          </Card>
        </div>
      </LeftCol>

      <RightCol>
        <CodeBox>
          <MonacoEditor
            height="420px"
            theme="vs-dark"
            language={monacoLang}
            value={currentCode}
            onChange={(v) => setCurrentCode(v ?? '')}
            options={{
              fontSize: 14,
              fontFamily: "'JetBrains Mono', monospace",
              minimap: { enabled: false },
            }}
          />

          <FooterRow>
            <div style={{ display: 'flex', gap: '$4', alignItems: 'center' }}>
              <select 
                style={{ padding: '6px 12px', borderRadius: '4px', background: 'var(--colors-bgSecondary)', color: 'var(--colors-textPrimary)', border: '1px solid var(--colors-border)', outline: 'none' }}
                value={currentLanguageId || ''}
                onChange={(e) => {
                  const newId = Number(e.target.value);
                  setCurrentLanguageId(newId);
                  const langOpt = LANGUAGE_OPTIONS.find(l => l.id === newId);
                  if (langOpt) {
                    setMonacoLang(langOpt.value);
                    setCurrentCode(langOpt.starter);
                  }
                }}
              >
                <option value="" disabled>Language</option>
                {LANGUAGE_OPTIONS.map(opt => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
              </select>
              <div style={{ fontSize: '$sm', color: '$textSecondary' }}>
                {isSubmitting ? 'Running...' : 'Ready'}
              </div>
            </div>
            <Button onClick={handleRun} disabled={isSubmitting}>
              Run Code
            </Button>
          </FooterRow>
        </CodeBox>

        {lastRunResult ? (
          <div style={{ marginTop: '$5' }}>
            <Card variant="accent" style={{ padding: '$4' }}>
              <div style={{ fontWeight: 800 }}>
                {lastRunResult.outcome === 'passed' ? 'Passed' : 'Failed'} (
                {lastRunResult.tests_passed}/{lastRunResult.tests_total})
              </div>
              <div style={{ marginTop: '$2', fontSize: '$sm', color: '$textSecondary' }}>
                Runtime: {lastRunResult.runtime_ms === null ? 'N/A' : `${lastRunResult.runtime_ms}ms`}
              </div>
            </Card>

            <div style={{ marginTop: '$4' }}>
              {lastRunResult.test_results.map((tr) => (
                <TestCaseRow key={tr.case_number}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '$3' }}>
                    <div style={{ fontWeight: 700 }}>Case {tr.case_number}</div>
                    <div style={{ color: tr.passed ? '$success' : '$warning', fontWeight: 700 }}>
                      {tr.passed ? 'Passed' : 'Failed'}
                    </div>
                  </div>
                  <div style={{ marginTop: '$2', fontSize: '$xs', color: '$textTertiary' }}>
                    Input: <span style={{ fontFamily: 'var(--fonts-mono)' }}>{tr.input}</span>
                  </div>
                  <div style={{ marginTop: '$1', fontSize: '$xs', color: '$textTertiary' }}>
                    Expected: <span style={{ fontFamily: 'var(--fonts-mono)' }}>{tr.expected}</span>
                  </div>
                  <div style={{ marginTop: '$1', fontSize: '$xs', color: '$textTertiary' }}>
                    Actual: <span style={{ fontFamily: 'var(--fonts-mono)' }}>{tr.actual}</span>
                  </div>
                </TestCaseRow>
              ))}
            </div>

            <div style={{ marginTop: '$4' }}>
              <Card variant="flat" style={{ padding: '$4' }}>
                <div style={{ fontWeight: 800, marginBottom: '$2' }}>stdout</div>
                <div style={{ fontFamily: 'var(--fonts-mono)', fontSize: '$xs', color: '$textSecondary' }}>
                  {lastRunResult.stdout || '(empty)'}
                </div>
              </Card>
            </div>
          </div>
        ) : null}
      </RightCol>
    </ArenaContainer>
  );
}

