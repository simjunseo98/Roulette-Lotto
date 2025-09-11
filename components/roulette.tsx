import React, { useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import { COLOR_SCALE } from '@/constants/color';
import BREAKPOINT from '@/constants/breakPoint';

// 지오메트리 상수 타입지정
type Segment = { label: string; color: string; weight?: number };

// 룰렛의 각 섹터별 데이터, width로 당첨 확률 조정
const DEFAULT_SEGMENTS: Segment[] = [
    { label: '꽝', color: COLOR_SCALE.WHITE, weight: 45 },
    { label: '1,000P\n 포인트', color: COLOR_SCALE.MAIN[100], weight: 10 },
    { label: '10,000P\n 포인트', color: COLOR_SCALE.WHITE, weight: 0.01 },
    { label: '2,000P\n 포인트', color: COLOR_SCALE.MAIN[100], weight: 0.9 },
    { label: '5P\n 포인트', color: COLOR_SCALE.WHITE, weight: 44 },
    { label: '5,000P\n 포인트', color: COLOR_SCALE.MAIN[100], weight: 0.09 },
];

//SVG 좌표계 계산 고정.(룰렛)
const SIZE = 300; // 렌더링 기본 사이즈
const RADIUS = SIZE / 2;
const CENTER = RADIUS;

// 12시 포인터 보정값 (90°) svg는 3시 방향이 0°이기 때문에 조정.
const POINTER_OFFSET = 90;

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
    box-sizing: border-box;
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
    @media (max-width: ${BREAKPOINT.SM}) {
        border-left-width: 16px;
        border-right-width: 16px;
        border-top-width: 40px;
        top: -14px;
    }
`;

// 가중치 배열을 받아, 각 가중치에 비례해 랜덤 인덱스를 반환하는 함수
function weightedPick(weights: number[]) {
    //reduce로 전체 합 구하는 부분
    const total = weights.reduce((a, b) => a + b, 0);
    //0 과 1 사이의 난수를 뽑아 total을 곱해서 0 <= r < total 범위 만들어 r 뽑기.
    const r = Math.random() * total;
    //누적합 담을 변수
    let acc = 0;
    //i를 계속 증가시켜 r이 acc보다 작거나 같아지는 순간의 i를 반환.
    for (let i = 0; i < weights.length; i++) {
        acc += weights[i];
        if (r <= acc) return i;
    }
    //fallback 용
    return weights.length - 1;
}

export default function Roulette({
    //외부에서 받은 props 데이터를 필요한 것만 꺼내서 타입지정해주는 로직.
    //segments(섹터 배열) 기본값 설정.
    //onResult (결과 콜백 함수)
    segments = DEFAULT_SEGMENTS,
    onResult,
}: {
    segments?: Segment[];
    onResult?: (result: { index: number; label: string; segment: Segment }) => void;
}) {
    const [angle, setAngle] = useState(0); // 회전 각도 상태관리
    const [spinning, setSpinning] = useState(false); //회전 여부 관리
    const SECTOR_ANGLE = 360 / segments.length; //원을 섹터 수로 나눈 각도

    //각 segments의 weight만 모아서 배열로 생성, useMemo로 캐시화 하여 성능 최적화
    const weights = useMemo(() => segments.map((s) => s.weight ?? 1), [segments]);

    //onTransitionEnd 기반 수정
    const svgRef = useRef<SVGSVGElement | null>(null);

    // 디버깅용 인덱스 저장 ref
    const pendingRef = useRef<{ prizeIndex: number } | null>(null);

    const spin = () => {
        if (spinning) return;
        setSpinning(true);

        // 당첨 인덱스
        const prizeIndex = weightedPick(weights);

        // 당첨된 난수 값의 변화를 줘서 자연스러운 효과 연출용
        const jitter = (Math.random() - 0.5) * (SECTOR_ANGLE * 0.05);

        //포인터 오프셋을 추가하여 인덱스 값이랑 맞게 조정.
        const base = 360 * 4; // 회전 횟수 조절
        const sectorCenter = prizeIndex * SECTOR_ANGLE + SECTOR_ANGLE / 2 + jitter; // 당첨 섹터의 중앙 각도 + 약간의 랜덤값
        const normalizedCurrent = ((angle % 360) + 360) % 360; // 현재 각도를 0~360 사이로 정규화
        //현재 위치에서 목표 섹터가 12시 방향에 오도록 추가할 각도 계산
        const target = base + (360 - sectorCenter - jitter - POINTER_OFFSET - normalizedCurrent);
        setAngle((prev) => prev + target);

        // 결과 데이터를 보관
        pendingRef.current = { prizeIndex };
    };

    // 트랜지션 완료 핸들러
    const handleTransitionEnd: React.TransitionEventHandler<SVGSVGElement> = (e) => {
        // transform 트랜지션만, 그리고 SVG 자기 자신만
        if (e.target !== svgRef.current) return;
        if (e.propertyName !== 'transform') return;
        if (!spinning) return;

        const finalAngle = angle; // 이미 최신 상태로 반영된 값

        // 실 인덱스 계산(보정 포함)
        const normalized = ((finalAngle % 360) + 360) % 360; //각도 정규화
        const pointerAngle = (360 - normalized - POINTER_OFFSET + 360) % 360; // 포인터가 가리키는 실제 각도
        const EPS = 1e-6; // 소수점 오차 방지

        // 보여지는 결과를 담은 인덱스
        const realIndex = Math.floor((pointerAngle + EPS) / SECTOR_ANGLE) % segments.length;

        // 디버깅 전용: 처음 뽑은 값과 화면 결과 비교
        if (pendingRef.current && pendingRef.current.prizeIndex !== realIndex) {
            console.warn('Index mismatch', {
                prizeIndex: pendingRef.current.prizeIndex,
                realIndex,
            });
        }
        // 정리
        pendingRef.current = null;

        setSpinning(false);

        onResult?.({
            index: realIndex,
            label: segments[realIndex].label,
            segment: segments[realIndex],
        });
    };
    return (
        <Wrap aria-live="polite">
            <Pointer />
            <svg
                ref={svgRef}
                onTransitionEnd={handleTransitionEnd}
                viewBox={`0 0 ${SIZE} ${SIZE}`}
                preserveAspectRatio="xMidYMid meet"
                style={{
                    display: 'block',
                    width: '100%',
                    height: 'auto',
                    borderRadius: '50%',
                }}
            >
                {/*  회전은 g에만 적용, 기준은 viewBox + px 중심 고정 */}
                <g
                    style={{
                        transform: `rotate(${angle}deg)`,
                        transition: spinning ? 'transform 4s cubic-bezier(.19,.93,.29,1)' : 'none',
                        transformOrigin: `${CENTER}px ${CENTER}px`, // px 좌표로 정확히 중앙
                        transformBox: 'view-box' as any, // viewBox 기준
                        willChange: 'transform',
                    }}
                >
                    {/* ios 환경에서 bbox를 viewBox로 고정하기 위한 투명 사각형 (라벨이 bbox를 늘리지 못하게) */}
                    <rect x="0" y="0" width={SIZE} height={SIZE} fill="transparent" pointerEvents="none" />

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
                        const [main, sub] = s.label.split('\n').map((str) => str.trim());
                        return (
                            <text
                                key={i}
                                x={x}
                                y={y}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                fontSize="22"
                                fill={COLOR_SCALE.GRAY[900]}
                                pointerEvents="none" // 안전망
                                style={{ fontWeight: 700 }}
                                transform={`rotate(${a + 90} ${x} ${y})`}
                            >
                                <tspan x={x} dy="0">
                                    {main}
                                </tspan>
                                {sub && (
                                    <tspan x={x} dy="2em" fill={COLOR_SCALE.GRAY[400]} fontSize="10" fontWeight="500">
                                        {sub}
                                    </tspan>
                                )}
                            </text>
                        );
                    })}
                </g>
            </svg>

            <StartBtn onClick={spin} disabled={spinning}>
                {spinning ? 'START' : 'START'}
            </StartBtn>
        </Wrap>
    );
}
