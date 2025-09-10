import React, { useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import { COLOR_SCALE } from '@/constants/color';
import BREAKPOINT from '@/constants/breakPoint';
import Image from 'next/image';

// 지오메트리 상수 타입지정
type Segment = { label: string; color: string; weight?: number };

// 데이터랑 지오메트리 상수 설정 width로 확률 조정
const DEFAULT_SEGMENTS: Segment[] = [
    { label: '꽝', color: COLOR_SCALE.WHITE, weight: 45 },
    { label: '1,000P', color: COLOR_SCALE.MAIN[100], weight: 10 },
    { label: '10,000P', color: COLOR_SCALE.WHITE, weight: 1 },
    { label: '2,000P', color: COLOR_SCALE.MAIN[100], weight: 5 },
    { label: '5P', color: COLOR_SCALE.WHITE, weight: 30 },
    { label: '5,000P', color: COLOR_SCALE.MAIN[100], weight: 9 },
];

//SVG 좌표계 계산 고정.
const SIZE = 300; // 렌더링 기본 사이즈
const RADIUS = SIZE / 2;
const CENTER = RADIUS;

const Wrap = styled.div`
    position: relative;
    width: 100%;
    max-width: 450px;
    aspect-ratio: 1/1;
    margin: 0 auto;
    background: ${COLOR_SCALE.BLUE[50]};
    border-radius: 50%;
    border: 8px solid ${COLOR_SCALE.GREEN[900]};
    box-shadow: 0 4px 24px 0 ${COLOR_SCALE.GRAY[200]};

    @media (max-width: ${BREAKPOINT.SM}) {
        max-width: 90vw;
    }
`;

const StartBtn = styled.button<{ disabled?: boolean }>`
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

const Pointer = styled.div`
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 24px solid transparent;
    border-right: 24px solid transparent;
    border-top: 54px solid ${COLOR_SCALE.GRAY[500]};
    border-top-right-radius: 36px;
    border-top-left-radius: 36px;
    z-index: 3;
`;

function weightedPick(weights: number[]) {
    const total = weights.reduce((a, b) => a + b, 0);
    const r = Math.random() * total;
    let acc = 0;
    for (let i = 0; i < weights.length; i++) {
        acc += weights[i];
        if (r <= acc) return i;
    }
    return weights.length - 1;
}

export default function Roulette({
    segments = DEFAULT_SEGMENTS,
    onResult,
}: {
    segments?: Segment[];
    onResult?: (label: string, index: number) => void;
}) {
    const [angle, setAngle] = useState(0);
    const [spinning, setSpinning] = useState(false);
    const SECTOR_ANGLE = 360 / segments.length;

    const weights = useMemo(() => segments.map((s) => s.weight ?? 1), [segments]);

    const spin = () => {
        if (spinning) return;
        setSpinning(true);

        // 가중치 기반 당첨 인덱스
        const prizeIndex = weightedPick(weights);

        // 포인터는 12시 방향. 섹터 중앙이 포인터와 만나게 보정(-SECTOR_ANGLE/2).
        // 랜덤 오프셋으로 결과 위치가 살짝 달라 보이도록(시각적 다양성)
        const jitter = (Math.random() - 0.5) * (SECTOR_ANGLE * 0.2);

        const base = 360 * 3; // 회전 횟수 조절
        const target = base + (360 - (prizeIndex * SECTOR_ANGLE + SECTOR_ANGLE / 2 + jitter));

        setAngle((prev) => prev + target);

        // 애니메이션 시간은 CSS와 맞춤.
        setTimeout(() => {
            setSpinning(false);
            onResult?.(segments[prizeIndex].label, prizeIndex);
        }, 4100);
    };

    return (
        <Wrap aria-live="polite">
            <Pointer>{/* <Image src="/pointer.svg" alt="Pointer" width={64} height={64} /> */}</Pointer>
            <svg
                viewBox={`0 0 ${SIZE} ${SIZE}`}
                width="100%"
                height="100%"
                style={{
                    transform: `rotate(${angle}deg)`,
                    transition: spinning ? 'transform 4s cubic-bezier(.19,.93,.29,1)' : 'none',
                    borderRadius: '50%',
                }}
            >
                {/* 파이 섹션 */}
                {segments.map((s, i) => {
                    const start = i * SECTOR_ANGLE;
                    const end = (i + 1) * SECTOR_ANGLE;
                    const x1 = CENTER + RADIUS * Math.cos((Math.PI * start) / 180);
                    const y1 = CENTER + RADIUS * Math.sin((Math.PI * start) / 180);
                    const x2 = CENTER + RADIUS * Math.cos((Math.PI * end) / 180);
                    const y2 = CENTER + RADIUS * Math.sin((Math.PI * end) / 180);
                    const largeArc = SECTOR_ANGLE > 180 ? 1 : 0;
                    return (
                        <path
                            key={i}
                            d={`M${CENTER},${CENTER} L${x1},${y1} A${RADIUS},${RADIUS} 0 ${largeArc} 1 ${x2},${y2} Z`}
                            fill={s.color}
                            stroke={COLOR_SCALE.GRAY[300]}
                            strokeWidth="2"
                        />
                    );
                })}

                {/* 라벨 */}
                {segments.map((s, i) => {
                    const a = (i + 0.5) * SECTOR_ANGLE;
                    const x = CENTER + RADIUS * 0.65 * Math.cos((Math.PI * a) / 180);
                    const y = CENTER + RADIUS * 0.65 * Math.sin((Math.PI * a) / 180);
                    return (
                        <text
                            key={i}
                            x={x}
                            y={y}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize="16"
                            fill={COLOR_SCALE.GREEN[900]}
                            style={{ fontWeight: 700 }}
                        >
                            {s.label}
                        </text>
                    );
                })}
            </svg>

            <StartBtn onClick={spin} disabled={spinning}>
                {spinning ? 'START' : 'START'}
            </StartBtn>
        </Wrap>
    );
}
