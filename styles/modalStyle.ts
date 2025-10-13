import styled from 'styled-components';
import { COLOR_SCALE } from '@/constants/color';
import BREAKPOINT from '@/constants/breakPoint';

export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(9, 12, 19, 0.55);
  backdrop-filter: saturate(120%) blur(2px); 
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

export const ModalBox = styled.div`
  background: ${COLOR_SCALE.WHITE};
  border-radius: 20px;
  padding: 22px 20px; 
  width: clamp(320px, 92vw, 560px); 
  max-height: 86vh;
  overflow: auto; 
  box-shadow: 0 18px 56px rgba(0, 0, 0, 0.18);
  text-align: center;
  border: 1px solid rgba(0, 0, 0, 0.06);

  @media (max-width: ${BREAKPOINT.SM}) {
    border-radius: 14px;
    padding: 18px 16px;
  }
`;

export const CloseBtn = styled.button`
  margin-top: 14px;
  padding: 11px 22px;
  border-radius: 12px;
  border: 1px solid transparent;
  background: ${COLOR_SCALE.MAIN[600]};
  color: #fff;
  font-size: 1rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
  transition: transform 120ms ease, filter 120ms ease;

  &:hover {
    filter: brightness(0.98);
  }
  &:active {
    transform: translateY(1px);
  }
  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(76, 145, 255, 0.35);
  }
`;
// 텍스트
export const ResultLabel = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${COLOR_SCALE.GREEN[900]};
  margin-bottom: 12px;
`;
export const ResultTitle = styled.h2`
  font-size: 1.45rem;
  font-weight: 900;
  letter-spacing: -0.01em;
  color: ${COLOR_SCALE.GREEN[900]};
  margin: 0 0 6px;
`;

export const ResultSub = styled.p`
  margin: 0;
  font-size: 1.32rem;
  font-weight: 700;
  margin-top: 5px;
  color: ${COLOR_SCALE.MAIN[600]};
`;

export const Highlight = styled.span`
  font-size: 1.6rem;
  font-weight: 900;
  color: ${COLOR_SCALE.GREEN[600]};
`;

export const Dotted = styled.hr`
  margin: 10px auto 6px;
  max-width: 420px;
  border: 0;
  border-top: 2px dotted #e5e7eb;
`;

