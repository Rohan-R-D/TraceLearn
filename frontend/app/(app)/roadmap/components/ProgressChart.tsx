'use client';

import React from 'react';
import { LineChart, Line, ResponsiveContainer, Tooltip, TooltipProps } from 'recharts';

export const ProgressChart: React.FC<{ data: number[], color: string }> = ({ data, color }) => {
  const chartData = data.map((val, i) => ({ value: val * 100, day: i }));

  const CustomTooltip = ({ active, payload }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: 'var(--colors-bgSecondary)', padding: '4px 8px', border: '1px solid var(--colors-border)', borderRadius: '4px', fontSize: '12px', color: 'var(--colors-textPrimary)' }}>
          {`${Math.round(payload[0].value || 0)}%`}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ width: '100%', height: '100px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--colors-border)', strokeWidth: 1, strokeDasharray: '3 3' }} />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            strokeWidth={2} 
            dot={false}
            activeDot={{ r: 4, stroke: color, strokeWidth: 2, fill: 'var(--colors-bgPrimary)' }} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
