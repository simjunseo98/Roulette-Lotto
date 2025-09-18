import styled from 'styled-components';
import { COLOR_SCALE } from '@/constants/color';
import BREAKPOINT from '@/constants/breakPoint';

export const Wrap = styled.div`
  position: relative;
  width: 100%;
  max-width: 450px;
  aspect-ratio: 1/1;
  margin: 0 auto;
  background: ${COLOR_SCALE.BLUE[50]};
  border-radius: 50%;
  border: 8px solid ${COLOR_SCALE.GREEN[900]};
  box-shadow: 0 4px 24px 0 ${COLOR_SCALE.GRAY[200]};
  box-sizing: border-box;
  @media (max-width: ${BREAKPOINT.SM}) {
    max-width: 90vw;
  }
`;

export const StartBtn = styled.button<{ disabled?: boolean }>`
  position: absolute;
  inset: 50% auto auto 50%;
  transform: translate(-50%, -50%);
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(180deg, ${COLOR_SCALE.MAIN[200]} 0%, ${COLOR_SCALE.GREEN[700]} 100%);
  color: ${COLOR_SCALE.WHITE};
  font-size: 24px;
  font-weight: 800;
  box-shadow: 0 4px 16px 0 ${COLOR_SCALE.GRAY[300]};
  cursor: pointer;
  z-index: 2;

  @media (max-width: ${BREAKPOINT.SM}) {
    width: 70px;
    height: 70px;
    font-size: 18px;
  }
`;

export const Pointer = styled.div`
  width: 0;
  height: 0;
  border-left: 24px solid transparent;
  border-right: 24px solid transparent;
  border-top: 54px solid ${COLOR_SCALE.GRAY[500]};
  border-top-right-radius: 36px;
  border-top-left-radius: 36px;
  @media (max-width: ${BREAKPOINT.SM}) {
    border-left-width: 16px;
    border-right-width: 16px;
    border-top-width: 40px;
    top: -14px;
  }
`;
