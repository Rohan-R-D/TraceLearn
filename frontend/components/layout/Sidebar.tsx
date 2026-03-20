'use client';

import React from 'react';
import { styled } from '../../stitches.config';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Code2, 
  Map, 
  ListTodo, 
  Settings, 
  HelpCircle,
  Play
} from 'lucide-react';

const SidebarContainer = styled('div', {
  height: '100vh',
  backgroundColor: '$bgPrimary',
  borderRight: '1px solid $border',
  display: 'flex',
  flexDirection: 'column',
  width: '260px',
  overflow: 'hidden',
  flexShrink: 0,
  padding: '$5 $4',
});

const LogoSection = styled('div', {
  marginBottom: '$8',
  padding: '0 $3',
});

const LogoTitle = styled('h1', {
  fontSize: '$lg',
  fontWeight: '600',
  color: '$textPrimary',
  margin: 0,
  letterSpacing: '-0.02em',
});

const LogoSubtitle = styled('div', {
  fontSize: '9px',
  textTransform: 'uppercase',
  color: '$textTertiary',
  letterSpacing: '0.1em',
  marginTop: '2px',
});

const NavSection = styled('nav', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$1',
});

const NavItem = styled('div', {
  display: 'flex',
  alignItems: 'center',
  padding: '10px $3',
  cursor: 'pointer',
  gap: '$3',
  color: '$textSecondary',
  borderRadius: '$md',
  transition: 'all 0.2s ease',
  fontSize: '$sm',
  
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: '$textPrimary',
  },

  variants: {
    active: {
      true: {
        backgroundColor: 'rgba(107, 98, 202, 0.15)',
        color: '$brandLight',
        fontWeight: '500',
      },
    },
  },
});

const BottomSection = styled('div', {
  marginTop: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '$4',
});

const StartPracticeButton = styled('button', {
  background: 'linear-gradient(135deg, $brand 0%, $brandLight 100%)',
  color: 'white',
  border: 'none',
  borderRadius: '$md',
  padding: '$3',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '$2',
  cursor: 'pointer',
  fontWeight: '600',
  fontSize: '$sm',
  transition: 'transform 0.2s ease',
  
  '&:hover': {
    transform: 'translateY(-1px)',
    filter: 'brightness(1.1)',
  },
});

const OtherActions = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$1',
  borderTop: '1px solid $border',
  paddingTop: '$4',
});

export const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const navs = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Solve', path: '/solve', icon: Code2 },
    { label: 'Roadmap', path: '/roadmap', icon: Map },
    { label: 'Problems', path: '/problems', icon: ListTodo },
  ];

  const others = [
    { label: 'Settings', icon: Settings },
    { label: 'Support', icon: HelpCircle },
  ];

  return (
    <SidebarContainer>
      <LogoSection>
        <LogoTitle>TraceLearn</LogoTitle>
        <LogoSubtitle>RETROSPECTIVE INTELLIGENCE</LogoSubtitle>
      </LogoSection>

      <NavSection>
        {navs.map((nav) => {
          const Icon = nav.icon;
          return (
            <NavItem 
              key={nav.path}
              active={pathname?.startsWith(nav.path)}
              onClick={() => router.push(nav.path)}
            >
              <Icon size={18} />
              <span>{nav.label}</span>
            </NavItem>
          );
        })}
      </NavSection>

      <BottomSection>
        <StartPracticeButton onClick={() => router.push('/solve')}>
          <Play size={16} fill="currentColor" />
          START PRACTICE
        </StartPracticeButton>

        <OtherActions>
          {others.map((item) => {
            const Icon = item.icon;
            return (
              <NavItem key={item.label}>
                <Icon size={18} />
                <span>{item.label}</span>
              </NavItem>
            );
          })}
        </OtherActions>
      </BottomSection>
    </SidebarContainer>
  );
};

