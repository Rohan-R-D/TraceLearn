import React from 'react';
import { globalStyles, darkTheme } from '@/stitches.config';
import StitchesRegistry from '@/components/StitchesRegistry';
import Providers from '@/components/Providers';

export const metadata = {
  title: 'TraceLearn - AI Coding Mentor',
  description: 'Practice coding with an AI mentor',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StitchesRegistry>
          <Providers>
            {children}
          </Providers>
        </StitchesRegistry>
      </body>
    </html>
  );
}
