import styled from 'styled-components';

import { COLOR_SCALE } from '@/constants/color';
import BREAKPOINT from '@/constants/breakPoint';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: ${COLOR_SCALE.MAIN[50]};

  @media (max-width: ${BREAKPOINT.SM}) {
        max-width: 120vw;
        padding: 0 0 16x 0;
        background-size: cover;
        background-position: bottom center;
    }
`;

export const Title = styled.h1`
  font-size: 7rem;
  margin-bottom: 5rem;
  color: ${COLOR_SCALE.GRAY[700]};
  @media (max-width: ${BREAKPOINT.SM}) {
    font-size: 2.4rem;
    }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 2.5rem;
  @media (max-width: ${BREAKPOINT.SM}) {
    display: grid;
    }
`;

export const NavButton = styled.a`
  display: inline-block;
  padding: 5rem 10rem;
  background: ${COLOR_SCALE.MAIN[800]};
  color: white;
  border-radius: 12px;
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: ${COLOR_SCALE.MAIN[600]};
  }
  @media (max-width: ${BREAKPOINT.SM}) {
    padding: 2rem 4rem;
    }
`;