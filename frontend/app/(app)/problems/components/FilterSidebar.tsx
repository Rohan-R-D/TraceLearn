'use client';

import React, { useState, useEffect } from 'react';
import { Card, Button } from '@/components/ui';
import { styled } from '@/stitches.config';
import { useRouter, useSearchParams } from 'next/navigation';

const Section = styled('div', {
  marginBottom: '$8',
});

const SectionTitle = styled('h3', {
  fontSize: '11px',
  fontWeight: '700',
  color: '$textTertiary',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  marginBottom: '$4',
  marginTop: 0,
});

const CheckboxRow = styled('label', {
  display: 'flex',
  alignItems: 'center',
  gap: '$3',
  fontSize: '13px',
  fontWeight: '500',
  color: '$textSecondary',
  marginBottom: '12px',
  cursor: 'pointer',
  transition: 'color 0.2s ease',
  '&:hover': { color: '$textPrimary' },
});

const Checkbox = styled('input', {
  appearance: 'none',
  width: '18px',
  height: '18px',
  border: '1px solid $borderStrong',
  borderRadius: '4px',
  backgroundColor: 'rgba(255, 255, 255, 0.03)',
  cursor: 'pointer',
  position: 'relative',
  transition: 'all 0.2s ease',
  
  '&:checked': {
    backgroundColor: '$brand',
    borderColor: '$brand',
    '&::after': {
      content: '""',
      position: 'absolute',
      left: '5px',
      top: '2px',
      width: '4px',
      height: '8px',
      border: 'solid white',
      borderWidth: '0 2px 2px 0',
      transform: 'rotate(45deg)',
    }
  },
  
  '&:hover': {
    borderColor: '$textTertiary',
  }
});

export const FilterSidebar = () => {
  const router = useRouter();
  
  const [filters, setFilters] = useState<{ difficulty: string[], categories: string[], status: string[] }>({
    difficulty: [],
    categories: [],
    status: [],
  });
  
  const difficulties = ['Easy', 'Medium', 'Hard'];
  const categories = ['Arrays', 'Strings', 'HashMap', 'Trees', 'Graphs', 'DP'];
  const statuses = ['Todo', 'Attempted', 'Solved'];

  const handleCheck = (cat: keyof typeof filters, val: string) => {
    setFilters(prev => {
      const next = { ...prev };
      if (next[cat].includes(val)) {
        next[cat] = next[cat].filter(v => v !== val);
      } else {
        next[cat].push(val);
      }
      return next;
    });
  };

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.difficulty.length) params.set('difficulty', filters.difficulty.join(','));
    if (filters.categories.length) params.set('categories', filters.categories.join(','));
    if (filters.status.length) params.set('status', filters.status.join(','));
    
    router.push(`/problems?${params.toString()}`);
  }, [filters, router]);

  const clearFilters = () => {
    setFilters({ difficulty: [], categories: [], status: [] });
  };

  return (
    <Card variant="raised" style={{ padding: '32px', height: '100%', overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: 700, margin: 0, color: 'var(--colors-textPrimary)' }}>Filters</h2>
        <Button variant="ghost" size="sm" onClick={clearFilters} style={{ padding: '0 8px', height: '24px', fontSize: '11px', color: 'var(--colors-textTertiary)' }}>
          Clear
        </Button>
      </div>

      <Section>
        <SectionTitle>Difficulty</SectionTitle>
        {difficulties.map(d => (
          <CheckboxRow key={d}>
            <Checkbox type="checkbox" checked={filters.difficulty.includes(d)} onChange={() => handleCheck('difficulty', d)} />
            {d}
          </CheckboxRow>
        ))}
      </Section>

      <Section>
        <SectionTitle>Categories</SectionTitle>
        {categories.map(t => (
          <CheckboxRow key={t}>
            <Checkbox type="checkbox" checked={filters.categories.includes(t)} onChange={() => handleCheck('categories', t)} />
            {t}
          </CheckboxRow>
        ))}
      </Section>

      <Section>
        <SectionTitle>Status</SectionTitle>
        {statuses.map(s => (
          <CheckboxRow key={s}>
            <Checkbox type="checkbox" checked={filters.status.includes(s)} onChange={() => handleCheck('status', s)} />
            {s}
          </CheckboxRow>
        ))}
      </Section>
    </Card>
  );
};
