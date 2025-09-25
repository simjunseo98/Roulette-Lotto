import { Wrap, StartBtn, Pointer } from '@/styles/rouletteStyle';
import { motion, useMotionValue } from 'framer-motion';
import { COLOR_SCALE } from '@/constants/color';
import { useRoulette } from './useRoulette';
import type { Segment } from '@/types/rouletteType';

//SVG 좌표계 계산 고정.(룰렛)
const SIZE = 300; // 렌더링 기본 사이즈
const RADIUS = SIZE / 2;
const CENTER = RADIUS;

//segments : 섹터 배열
//onResult : 섹션의 인덱스와 데이터 결과 콜백
export default function Roulette({
  rouletteId,
  segments,
  onResult,
}: {
  rouletteId: number;
  segments: Segment[];
  onResult?: (result: { index: number; id: number; label: string; segment: Segment }) => void;
}) {
  const SECTOR_ANGLE = 360 / segments.length; //한 섹터가 차지하는 각도 설정
  const wheelRotate = useMotionValue(0); // 실시간 애니메이션 값 추적용
  const { spin, spinning, wheelCtrl, pointerCtrl } = useRoulette({ rouletteId, wheelRotate, segments, onResult }); //커스텀 훅 사용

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
            rotate: wheelRotate, // 실시간 회전 값 바인딩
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
          {/* 섹션 경계 핀 */}
          {segments.map((_, i) => {
            const angle = (i * SECTOR_ANGLE * Math.PI) / 180;
            const pinOffset = -4; // 바퀴 반지름보다 바깥쪽으로 위치
            const pinRadius = 5; // 핀 크기
            const x = CENTER + (RADIUS + pinOffset) * Math.cos(angle);
            const y = CENTER + (RADIUS + pinOffset) * Math.sin(angle);
            return (
              <circle
                key={`pin-${i}`}
                cx={x}
                cy={y}
                r={pinRadius}
                fill={COLOR_SCALE.GRAY[100]}
                stroke={COLOR_SCALE.GRAY[700]}
                strokeWidth="1"
              />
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
