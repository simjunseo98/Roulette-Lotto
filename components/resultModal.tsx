import React from 'react';
import styled from 'styled-components';
import { COLOR_SCALE } from '@/constants/color';
import BREAKPOINT from '@/constants/breakPoint';

const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalBox = styled.div`
  background: ${COLOR_SCALE.WHITE};
  border-radius: 16px;
  padding: 32px 24px;
  min-width: 520px;
  min-height: 300px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  text-align: center;

  @media (max-width: ${BREAKPOINT.SM}) {
    min-width: 300px;
    min-height: 200px;
  }
`;

const CloseBtn = styled.button`
  margin-top: 50px;
  padding: 10px 36px;
  border-radius: 8px;
  border: none;
  background: ${COLOR_SCALE.MAIN[400]};
  color: #fff;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
`;

export default function ResultModal({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <ModalBackdrop>
      <ModalBox>
        {children}
        <CloseBtn onClick={onClose}>닫기</CloseBtn>
      </ModalBox>
    </ModalBackdrop>
  );
}
