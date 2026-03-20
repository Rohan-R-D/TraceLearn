import { styled } from '../../stitches.config';

export const Button = styled('button', {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: 'none',
  borderRadius: '$md',
  fontWeight: '$medium',
  fontFamily: '$sans',
  cursor: 'pointer',
  transition: 'transform 120ms ease, opacity 120ms ease, background-color 120ms ease',
  boxShadow: 'none',

  '&:active': {
    transform: 'scale(0.97)',
  },
  '&:disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
    transform: 'none',
  },

  variants: {
    variant: {
      primary: {
        backgroundColor: '$brand',
        color: '$bgPrimary',
        '&:hover:not(:disabled)': { backgroundColor: '$brandMid' },
      },
      ghost: {
        backgroundColor: 'transparent',
        border: '1px solid $border',
        color: '$textPrimary',
        '&:hover:not(:disabled)': { backgroundColor: '$bgTertiary' },
      },
      danger: {
        backgroundColor: '$danger',
        color: '$bgSecondary',
        '&:hover:not(:disabled)': { backgroundColor: '$dangerLight', color: '$danger' },
      },
      success: {
        backgroundColor: '$success',
        color: '$bgSecondary',
        '&:hover:not(:disabled)': { backgroundColor: '$successLight', color: '$success' },
      },
    },
    size: {
      sm: { fontSize: '$sm', padding: '$1 $3', height: '28px' },
      md: { fontSize: '$base', padding: '$2 $4', height: '36px' },
      lg: { fontSize: '$lg', padding: '$3 $5', height: '44px' },
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});
