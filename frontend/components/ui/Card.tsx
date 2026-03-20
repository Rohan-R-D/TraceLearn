import React from 'react';
import { styled } from '../../stitches.config';

const StyledCard = styled('div', {
  variants: {
    variant: {
      raised: {
        backgroundColor: '$bgPrimary',
        border: '1px solid $border',
        borderRadius: '$lg',
      },
      flat: {
        backgroundColor: '$bgSecondary',
        borderRadius: '$md',
      },
      accent: {
        backgroundColor: '$bgPrimary',
        border: '1px solid $border',
        borderLeft: '3px solid $brand',
        borderRadius: '$lg',
      },
    },
  },
  defaultVariants: {
    variant: 'flat',
  },
});

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'raised' | 'flat' | 'accent';
  accentColor?: string;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant, accentColor, style, ...props }, ref) => {
    return (
      <StyledCard
        ref={ref}
        variant={variant}
        style={{
          ...style,
          ...(variant === 'accent' && accentColor ? { borderLeftColor: accentColor } : {}),
        }}
        {...props}
      />
    );
  }
);
Card.displayName = 'Card';
