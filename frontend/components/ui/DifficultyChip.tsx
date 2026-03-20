import { styled } from '../../stitches.config';

export const DifficultyChip = styled('span', {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '$full',
  fontSize: '$xs',
  fontWeight: '$medium',
  padding: '$1 $2',

  variants: {
    level: {
      easy: { backgroundColor: '$successLight', color: '$success' },
      medium: { backgroundColor: '$warningLight', color: '$warning' },
      hard: { backgroundColor: '$dangerLight', color: '$danger' },
    },
  },
});
