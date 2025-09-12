import React, { useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import { motion, useAnimationControls } from 'framer-motion';
import { fireConfetti, fireRainConfetti } from '@/utils/confetti';
import { COLOR_SCALE } from '@/constants/color';
import BREAKPOINT from '@/constants/breakPoint';

// 지오메트리 상수 타입지정
type Segment = {
  label: string;
  color: string;
  weight?: number;
};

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

// 가중치 배열을 받아, 각 가중치에 비례해 랜덤 인덱스를 반환하는 함수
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

//segments : 섹터 배열
//onResult : 섹션의 인덱스와 데이터 결과 콜백
export default function Roulette({
  segments = DEFAULT_SEGMENTS,
  onResult,
}: {
  segments?: Segment[];
  onResult?: (result: { index: number; label: string; segment: Segment }) => void;
}) {
  const [angle, setAngle] = useState(0); // 누적 회전각
  const [spinning, setSpinning] = useState(false); // 중복 스핀 방지 여부
  const SECTOR_ANGLE = 360 / segments.length; //한 섹터가 차지하는 각도 설정

  //확률용 가중치 배열. 매 스핀마다 새로 계산할 필요 없으므로 useMemo로 캐싱
  const weights = useMemo(() => segments.map((s) => s.weight ?? 1), [segments]);

  // 애니메이션 컨트롤
  const wheelCtrl = useAnimationControls(); //바퀴
  const pointerCtrl = useAnimationControls(); // 포인터

  // 연속 스핀을 위한 누적 각도 저장소
  const lastAngleRef = useRef(0);

  // 섹터 내부 편차 분포 설정 uniform: 중앙~가장자리 고르게 | edge : 가장자리를 더 자주
  type OffsetMode = 'uniform' | 'edge';
  const OFFSET_MODE: OffsetMode = 'edge'; // 'uniform'로 바꾸면 균일 분포

  // 포인터가 가리키길 원하는 섹터 내 임의 지점 계산에 사용할 샘플러
  const makePhi = () => {
    //각도 불일치 방지를 위한 안전 여유각
    const SAFE_DEG = Math.max(2, SECTOR_ANGLE * 0.02);
    // 중앙에서 좌/우로 가능한 최대 편차
    const SPAN = SECTOR_ANGLE / 2 - SAFE_DEG;

    const sampleUniform = () => (Math.random() * 2 - 1) * SPAN;

    const sampleEdge = () => {
      // 60%는 가장자리 대역(70~100%), 40%는 중앙 대역(0~40%)
      if (Math.random() < 0.6) {
        const mag = SPAN * (0.7 + 0.3 * Math.random());
        return (Math.random() < 0.5 ? -1 : 1) * mag;
      }
      return (Math.random() * 2 - 1) * (SPAN * 0.4);
    };

    return OFFSET_MODE === 'edge' ? sampleEdge() : sampleUniform();
  };

  // 바운스 타이밍 배열 (ms 단위, 감속 느낌에 맞게 조정)
  const bounceTimings = [80, 80, 90, 100, 110, 120, 140, 160, 200, 250, 320, 400];
  const spin = async () => {
    //중복 방지
    if (spinning) return;
    setSpinning(true);

    // 1) 당첨 인덱스 선택
    const prizeIndex = weightedPick(weights);

    // 2) 섹터 내부 편차(중앙 고정보다 다양한 정지점) 적용
    const phi = makePhi(); // 섹터 내 좌/우 편차 각도
    const desiredPointerAngle = prizeIndex * SECTOR_ANGLE + SECTOR_ANGLE / 2 + phi; // 최종 지점

    // 3) 최종 각도 계산 ( 포인터 오프셋 및 현재 각도 반영)
    const base = 360 * 4; // 회전수
    const normalizedCurrent = ((lastAngleRef.current % 360) + 360) % 360;
    const deltaToTarget = base + (360 - desiredPointerAngle - POINTER_OFFSET - normalizedCurrent);

    const finalAngle = lastAngleRef.current + deltaToTarget;

    // 오버슈트는 시각 효과만 (최종 각도는 finalAngle)
    const overshoot = 1 + Math.random() * 5;
    const midAngle = finalAngle + overshoot;
    // 바운스 루프
    let bounceIndex = 0;
    let isBouncing = true;
    const bounceLoop = async () => {
      while (isBouncing && bounceIndex < bounceTimings.length) {
        await pointerCtrl.start({
          rotate: [0, 18, -6, 0],
          transition: { duration: bounceTimings[bounceIndex] / 1000, ease: 'easeInOut' },
        });
        bounceIndex++;
      }
    };
    // 바운스 시작 (비동기)
    bounceLoop();

    // 4) 휠: 감속 → 오버슈트 지점
    await wheelCtrl.start({
      rotate: midAngle,
      transition: {
        duration: 4.5,
        ease: [0.12, 0.9, 0.24, 1],
      },
    });
    // 바운스 종료
    isBouncing = false;
    // // 5) 포인터: 스핀 중 바운스 반복
    // pointerCtrl.start({
    //   rotate: [0, 12, -6, 0],
    //   transition: {
    //     duration: 0.32,
    //     repeat: Infinity,
    //     ease: 'easeInOut',
    //   },
    // });
    // 6) 휠: 스프링 복귀(오버슈트 → 착지)
    await wheelCtrl.start({
      rotate: finalAngle,
      transition: {
        type: 'spring',
        stiffness: 130,
        damping: 12,
      },
    });
    // 7) 포인터 바운스 정지/원위치
    await pointerCtrl.start({
      rotate: 0,
      transition: { duration: 0.18 },
    });

    // 8) 결과 계산 (보정 동일)
    const normalized = ((finalAngle % 360) + 360) % 360;
    const pointerAngle = (360 - normalized - POINTER_OFFSET + 360) % 360;
    const EPS = 1e-6; // 소수점 오차 방지
    const realIndex = Math.floor((pointerAngle + EPS) / SECTOR_ANGLE) % segments.length; // 최종 인덱스

    // 9) 상태 정리 + 컨페티 + 콜백
    lastAngleRef.current = finalAngle;
    setAngle(finalAngle);
    setSpinning(false);

    const isLose = /꽝/.test(segments[realIndex].label);

    if (isLose) {
      // 비 내리는 컨페티
      fireRainConfetti({
        duration: 1600,
        colors: [COLOR_SCALE.GRAY[400], COLOR_SCALE.BLUE[100], COLOR_SCALE.GRAY[300]],
        scalar: 0.8,
      });
    } else {
      // 승리 컨페티
      fireConfetti({
        colors: [COLOR_SCALE.MAIN[100], COLOR_SCALE.GREEN[700], COLOR_SCALE.WHITE],
      });
    }

    onResult?.({
      index: realIndex,
      label: segments[realIndex].label,
      segment: segments[realIndex],
    });
  };

  return (
    <Wrap aria-live="polite">
      {/* 포인터: 바운스용 모션 래퍼 */}
      <motion.div
        style={{
          position: 'absolute',
          left: '44%',
          top: '-30px',
          transform: 'translateX(-50%)',
          zIndex: 3,
          pointerEvents: 'none',
          width: '0',
          height: '0',
          transformOrigin: '0% 50%',
        }}
        animate={pointerCtrl}
      >
        <Pointer />
      </motion.div>

      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        preserveAspectRatio="xMidYMid meet"
        style={{
          display: 'block',
          width: '100%',
          height: 'auto',
          borderRadius: '50%',
        }}
      >
        {/* 휠 그룹: transform은 여기에만 적용 */}
        <motion.g
          animate={wheelCtrl}
          style={{
            transformOrigin: `${CENTER}px ${CENTER}px`,
            transformBox: 'fill-box',
            willChange: 'transform',
          }}
        >
          {/* ios 환경을 위한 bbox를 viewBox로 고정하기 위한 투명 사각형 */}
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
                pointerEvents="none"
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
        </motion.g>
      </svg>

      <StartBtn onClick={spin} disabled={spinning}>
        {spinning ? 'START' : 'START'}
      </StartBtn>
    </Wrap>
  );
}
