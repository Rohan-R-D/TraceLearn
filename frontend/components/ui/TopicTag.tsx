import { styled } from '../../stitches.config';

export const TopicTag = styled('span', {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '$md',
  fontSize: '$xs',
  fontWeight: '$medium',
  padding: '$1 $2',
  
  variants: {
    color: {
      purple: { backgroundColor: '$brandLight', color: '$bgSecondary' },
      teal: { backgroundColor: '$successLight', color: '$success' },
      blue: { backgroundColor: '$bgPrimary', color: '$brand' },
      gray: { backgroundColor: '$bgSecondary', color: '$textSecondary', border: '1px solid $border' },
    },
  },
  defaultVariants: {
    color: 'gray',
  },
});
