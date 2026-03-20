import { createStitches } from '@stitches/react';

export const {
  styled,
  css,
  globalCss,
  keyframes,
  getCssText,
  theme,
  createTheme,
  config,
} = createStitches({
  theme: {
    colors: {
      brand: '#6B62CA',
      brandLight: '#8C85E0',
      brandMid: '#5B52C0',
      success: '#4ADE80',
      successLight: 'rgba(74, 222, 128, 0.1)',
      warning: '#FACC15',
      warningLight: 'rgba(250, 204, 21, 0.1)',
      danger: '#F87171',
      dangerLight: 'rgba(248, 113, 113, 0.1)',
      bgPrimary: '#0B0C11',
      bgSecondary: '#13141C',
      bgTertiary: '#08090D',
      bgGradient: 'radial-gradient(circle at top left, #1C1C2A 0%, #0B0C11 100%)',
      textPrimary: '#FFFFFF',
      textSecondary: '#94A3B8',
      textTertiary: '#64748B',
      border: 'rgba(255, 255, 255, 0.06)',
      borderStrong: 'rgba(255, 255, 255, 0.12)',
      editorBg: '#0B0C11',
      editorSurface: '#13141C',
    },
    space: {
      1: '4px',
      2: '8px',
      3: '12px',
      4: '16px',
      5: '24px',
      6: '32px',
      7: '40px',
      8: '48px',
    },
    radii: {
      sm: '4px',
      md: '8px',
      lg: '12px',
      xl: '16px',
      full: '9999px',
    },
    fontSizes: {
      xs: '11px',
      sm: '12px',
      md: '13px',
      base: '15px',
      lg: '18px',
      xl: '22px',
    },
    fonts: {
      sans: "'IBM Plex Sans', sans-serif",
      mono: "'JetBrains Mono', monospace",
    },
    fontWeights: {
      normal: '400',
      medium: '500',
    },
    shadows: {
      none: 'none',
    },
  },
});

export const darkTheme = createTheme({
  colors: {
    bgPrimary: '#141421',
    bgSecondary: '#1C1C2A',
    bgTertiary: '#0A0A12',
    bgGradient: 'linear-gradient(135deg, #1C1C2A 0%, #0A0A12 100%)',
    textPrimary: '#E8E6F0',
    textSecondary: '#9B99B0',
    border: 'rgba(255,255,255,0.08)',
  },
});

export const globalStyles = globalCss({
  '@import': [
    "url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap')"
  ],
  '*': { boxSizing: 'border-box', margin: 0 },
  body: {
    background: '$bgTertiary',
    color: '$textPrimary',
    fontFamily: '$sans',
    margin: 0,
    WebkitFontSmoothing: 'antialiased',
    minHeight: '100vh',
  },
  'html, body': {
    height: '100%',
  },
});
