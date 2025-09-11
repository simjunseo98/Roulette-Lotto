import React from 'react';
import styled from 'styled-components';
import { COLOR_SCALE } from '@/constants/color';

const ModalBackdrop = styled.div`
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
`;

const ModalBox = styled.div`
    background: ${COLOR_SCALE.WHITE};
    border-radius: 16px;
    padding: 32px 24px;
    min-width: 260px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
    text-align: center;
`;

const ResultLabel = styled.div`
    font-size: 2rem;
    font-weight: 700;
    color: ${COLOR_SCALE.GREEN[900]};
    margin-bottom: 12px;
`;

const CloseBtn = styled.button`
    margin-top: 24px;
    padding: 8px 24px;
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
    result,
    onClose,
}: {
    open: boolean;
    result?: { index: number; label: string; segment: any };
    onClose: () => void;
}) {
    if (!open || !result) return null;
    // label 줄바꿈 처리
    const [main, sub] = result.label.split('\n').map((str) => str.trim());
    return (
        <ModalBackdrop>
            <ModalBox>
                <ResultLabel>
                    {main}
                    {sub && (
                        <div style={{ color: COLOR_SCALE.MAIN[500], fontSize: '1.2rem', fontWeight: 600 }}>{sub}</div>
                    )}
                </ResultLabel>
                <CloseBtn onClick={onClose}>닫기</CloseBtn>
            </ModalBox>
        </ModalBackdrop>
    );
}
