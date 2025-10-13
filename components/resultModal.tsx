import { CloseBtn, ModalBackdrop, ModalBox } from '@/styles/modalStyle';
import React from 'react';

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
