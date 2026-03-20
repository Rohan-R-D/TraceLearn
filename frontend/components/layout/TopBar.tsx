'use client';

import React from 'react';
import { styled } from '../../stitches.config';
import { 
  Search, 
  Flame, 
  Trophy, 
  Bell,
  Swords
} from 'lucide-react';

const TopBarContainer = styled('div', {
  height: '64px',
  backgroundColor: '$bgPrimary',
  borderBottom: '1px solid $border',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 $6',
});

const SearchSection = styled('div', {
  display: 'flex',
  alignItems: 'center',
  backgroundColor: '$bgTertiary',
  borderRadius: '$md',
  padding: '0 $3',
  width: '400px',
  height: '36px',
  border: '1px solid $border',
  
  '&:focus-within': {
    borderColor: '$brand',
  },
});

const SearchInput = styled('input', {
  background: 'transparent',
  border: 'none',
  outline: 'none',
  color: '$textPrimary',
  fontSize: '$sm',
  marginLeft: '$2',
  width: '100%',
  
  '&::placeholder': {
    color: '$textTertiary',
  },
});

const NavLinks = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$8',
  marginLeft: '$8',
});

const ArenaLink = styled('a', {
  display: 'flex',
  alignItems: 'center',
  gap: '$2',
  fontSize: '$sm',
  fontWeight: '600',
  color: '$textSecondary',
  textDecoration: 'none',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  padding: '6px 16px',
  borderRadius: '20px',
  border: '1px solid transparent',
  
  '&:hover': {
    color: '$brand',
    backgroundColor: 'rgba(107, 98, 202, 0.08)',
    borderColor: 'rgba(107, 98, 202, 0.2)',
    boxShadow: '0 0 12px rgba(107, 98, 202, 0.1)',
  },
  
  '& svg': {
    transition: 'transform 0.2s ease',
  },
  
  '&:hover svg': {
    transform: 'scale(1.1) rotate(-5deg)',
  },
});

const RightSection = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$4',
});

const IconButton = styled('button', {
  background: 'transparent',
  border: 'none',
  color: '$textSecondary',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '$1',
  borderRadius: '$sm',
  
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: '$textPrimary',
  },
});

const UserSection = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$3',
  marginLeft: '$2',
  padding: '2px',
  borderLeft: '1px solid $border',
  paddingLeft: '$4',
});

const Avatar = styled('div', {
  width: '32px',
  height: '32px',
  borderRadius: '$full',
  backgroundColor: '$brand',
  background: 'url("https://api.dicebear.com/7.x/avataaars/svg?seed=Felix") center/cover',
  border: '1px solid $borderStrong',
});

export const TopBar = () => {
  return (
    <TopBarContainer>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <SearchSection>
          <Search size={16} color="var(--colors-textTertiary)" />
          <SearchInput placeholder="Search problems..." />
        </SearchSection>

        <NavLinks>
          <ArenaLink>
            <Swords size={18} />
            Arena
          </ArenaLink>
        </NavLinks>
      </div>

      <RightSection>
        <IconButton>
          <Bell size={18} />
        </IconButton>
        
        <UserSection>
          <Avatar />
        </UserSection>
      </RightSection>
    </TopBarContainer>
  );
};

