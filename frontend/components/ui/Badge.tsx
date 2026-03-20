import { styled } from '../../stitches.config';

export const Badge = styled('span', {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '$md',
  fontWeight: '$medium',

  variants: {
    status: {
      accepted: { backgroundColor: '$successLight', color: '$success' },
      success: { backgroundColor: '$successLight', color: '$success' },
      wrongAnswer: { backgroundColor: '$dangerLight', color: '$danger' },
      danger: { backgroundColor: '$dangerLight', color: '$danger' },
      tle: { backgroundColor: '$warningLight', color: '$warning' },
      warning: { backgroundColor: '$warningLight', color: '$warning' },
      runtimeError: { backgroundColor: '$dangerLight', color: '$danger' },
      pending: { backgroundColor: '$bgSecondary', color: '$textSecondary' },
      compileError: { backgroundColor: '$dangerLight', color: '$danger' },
    },
    size: {
      sm: { fontSize: '$xs', padding: '$1 $2' },
      md: { fontSize: '$sm', padding: '$2 $3' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
