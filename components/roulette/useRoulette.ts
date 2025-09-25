import { useState, useRef, useCallback, useEffect } from 'react';
import { MotionValue, useAnimationControls } from 'framer-motion';
import type { Segment } from '@/types/rouletteType';
import { fireConfetti, fireRainConfetti } from '@/utils/confetti';
import { COLOR_SCALE } from '@/constants/color';
import { DrawResponse } from '@/types/rouletteType';


type UseRouletteParams = {
  rouletteId: number;
  wheelRotate: MotionValue<number>; //ui에서 전달받는 값
  segments: Segment[];
  onResult?: (result: { index: number; id: number; label: string; segment: Segment }) => void;
};
// 섹터 내부 편차 분포 설정 uniform: 중앙~가장자리 고르게 | edge : 가장자리를 더 자주
type OffsetMode = 'uniform' | 'edge';
const OFFSET_MODE: OffsetMode = 'edge'; // 'uniform'로 바꾸면 균일 분포
const POINTER_OFFSET = 90; // 12시 포인터 보정값 (90°) svg는 3시 방향이 0°이기 때문에 조정.
// --------------------------------------------------------------------------------------------

// 룰렛 훅
export function useRoulette({ rouletteId,wheelRotate ,segments, onResult }: UseRouletteParams) {
  const [spinning, setSpinning] = useState(false); // 중복 스핀 방지 여부

  // 애니메이션 컨트롤
  const wheelCtrl = useAnimationControls(); //바퀴
  const pointerCtrl = useAnimationControls(); // 포인터

  const SECTOR_ANGLE = segments && segments.length > 0 ? 360 / segments.length : 0; //한 섹터가 차지하는 각도 설정 (방어)

  const lastTickRef = useRef(0);
  const lastAngleCheckRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const lastAngleRef = useRef(0); // 연속 스핀을 위한 누적 각도 저장소
//---------------------------------------------------------------------------------------------

 /** 핀 충돌 감지 + 포인터 튕김 */
 const detectPinCollision = (currentAngle: number) => {
  const now = performance.now();

  const prevAngle = lastAngleCheckRef.current;
  const prevTime = lastTimeRef.current;

  const deltaTime = (now - prevTime) / 1000;
  const deltaAngle = currentAngle - prevAngle;
  const angularVelocity = deltaTime > 0 ? deltaAngle / deltaTime : 0;

  lastAngleCheckRef.current = currentAngle;
  lastTimeRef.current = now;

  const normalized = ((currentAngle % 360) + 360) % 360;
  const prevNormalized = ((prevAngle % 360) + 360) % 360;

  const currentSector = Math.floor(normalized / SECTOR_ANGLE);

  const sectorCenter = currentSector * SECTOR_ANGLE + SECTOR_ANGLE / 2;
  const passedCenter =
    (deltaAngle > 0 && prevNormalized < sectorCenter && normalized >= sectorCenter) ||
    (deltaAngle < 0 && prevNormalized > sectorCenter && normalized <= sectorCenter);

  // 동일 섹터에서 여러번 튕김 방지
  if (passedCenter && currentSector !== lastTickRef.current) {
    lastTickRef.current = currentSector;

    const maxBounce = 12;
    const minBounce = 3;
    const maxSpeed = 150;
    const velocityFactor = Math.min(Math.abs(angularVelocity) / maxSpeed, 1);
    const bounceAngle = -(minBounce + (maxBounce - minBounce) * velocityFactor);

    pointerCtrl
      .start({
        rotate: [bounceAngle],
        transition: { type: "spring", stiffness: 800, damping: 18 },
      })
      .then(() => {
        pointerCtrl.start({ rotate: 0, transition: { duration: 0.25 } });
      });
  }
};

  
  useEffect(() => {
    const unsubscribe = wheelRotate.on("change", (v) => {
      detectPinCollision(v);
    });
    return unsubscribe;
  }, [wheelRotate, SECTOR_ANGLE]);

//---------------------------------------------------------------------------------
  // 포인터가 가리키길 원하는 섹터 내 임의 지점 계산에 사용할 샘플러
  const makePhi = useCallback(() => {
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
  }, [OFFSET_MODE, SECTOR_ANGLE]);
//----------------------------------------------------------------------------------
  const spinTo = useCallback(
    
    async (index: number) => {
      //중복 방지
      if (spinning) return;
      // segments가 없거나 0개면 동작하지 않음
      if (!segments || segments.length === 0 || SECTOR_ANGLE === 0) return;
      setSpinning(true);

      // 1) 섹터 내부 편차(중앙 고정보다 다양한 정지점) 적용
      const phi = makePhi(); // 섹터 내 좌/우 편차 각도
      const desiredPointerAngle = index * SECTOR_ANGLE + SECTOR_ANGLE / 2 + phi; // 목표 포인터 각도 (0~360)

      // 2) 최종 각도 계산 ( 포인터 오프셋 및 현재 각도 반영)
      const base = 360 * 6; // 회전수
      const normalizedCurrent = ((lastAngleRef.current % 360) + 360) % 360; // 현재 각도 0~360 정규화
      const deltaToTarget = base + (360 - desiredPointerAngle - POINTER_OFFSET - normalizedCurrent); // 목표까지의 델타 각도
      const finalAngle = lastAngleRef.current + deltaToTarget; // 최종 각도

      // 오버슈트는 시각 효과만 (최종 각도는 finalAngle)
      const overshoot = 3 + Math.random() * 5;
      const midAngle = finalAngle + overshoot;

      const wheelDuration = 4800; // 휠 애니메이션 시간

      // 1) 휠: 감속 (가속도 감소)
      await wheelCtrl.start({
        rotate: midAngle,
        transition: {
          duration: wheelDuration / 1000,
          ease: [0.08, 0.1, 0, 1],
        },
      });
 
      // 2) 휠: 스프링 복귀(오버슈트 → 착지)
      await wheelCtrl.start({
        rotate: finalAngle,
        transition: {
          type: 'spring',
          stiffness: 130,
          damping: 12,
        },
      });

     
      // 3) 결과 계산 (보정 동일)
      const normalized = ((finalAngle % 360) + 360) % 360;
      const pointerAngle = (360 - normalized - POINTER_OFFSET + 360) % 360;
      const EPS = 1e-6; // 소수점 오차 방지
      const realIndex = Math.floor((pointerAngle + EPS) / SECTOR_ANGLE) % segments.length; // 최종 인덱스

      // 4) 상태 정리 + 컨페티 + 콜백
      lastAngleRef.current = finalAngle;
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
      const seg = segments[realIndex];
      onResult?.({
        index: realIndex,
        id: seg.id,
        label: seg.label,
        segment: seg,
      });
    },
    [SECTOR_ANGLE, segments, makePhi, onResult, pointerCtrl, spinning, wheelCtrl]
  );
//-------------------------------------------------------------------------------------------

// api 연동 스핀 함수 
const spin = useCallback(async () => {
  if (spinning) return
  if (!rouletteId || isNaN(Number(rouletteId))) return

  try {
    console.log("🎯 spin 시작 / rouletteId =", rouletteId)

    const response = await fetch(`/api/draw/${rouletteId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })

    console.log("👉 요청 URL:", `/api/draw/${rouletteId}`)
    console.log("🎯 API 요청 완료 / 상태:", response.status)

    // 본문은 무조건 한 번만 파싱
    const raw = await response.text()
    console.log("📦 응답 body 원본:", raw)

    if (!response.ok) {
      console.error('❌ API 오류:', raw)
      return
    }

    // raw는 string이니까 파싱 후 타입 캐스팅
    const data = JSON.parse(raw) as DrawResponse
    console.log("✅ API 응답:", data)

    await spinTo(data.index) // 서버가 뽑아준 index 사용
  } catch (e) {
    console.error('스핀 오류:', e)
  }
}, [rouletteId, spinTo, spinning])


  return { spin, spinTo, spinning, wheelCtrl, pointerCtrl };
}
