import { useState, useRef, useCallback } from 'react';
import { useAnimationControls } from 'framer-motion';
import type { Segment } from '@/types/rouletteType';
import { fireConfetti, fireRainConfetti } from '@/utils/confetti';
import { COLOR_SCALE } from '@/constants/color';
import { DrawResponse } from '@/types/rouletteType';
import { supabase } from '@/lib/supabase';


type UseRouletteParams = {
  rouletteId: number;
  segments: Segment[];
  onResult?: (result: { index: number; id: number; label: string; segment: Segment }) => void;
};

const POINTER_OFFSET = 90; // 12시 포인터 보정값 (90°) svg는 3시 방향이 0°이기 때문에 조정.
const bounceTimings = [80, 80, 90, 100, 110, 120, 140, 160, 200, 250, 320, 400]; // 바운스 타이밍 배열 (ms 단위, 감속 느낌에 맞게 조정)

// 룰렛 훅
export function useRoulette({ rouletteId, segments, onResult }: UseRouletteParams) {
  const [spinning, setSpinning] = useState(false); // 중복 스핀 방지 여부

  // 애니메이션 컨트롤
  const wheelCtrl = useAnimationControls(); //바퀴
  const pointerCtrl = useAnimationControls(); // 포인터

  const lastAngleRef = useRef(0); // 연속 스핀을 위한 누적 각도 저장소
  const SECTOR_ANGLE = segments && segments.length > 0 ? 360 / segments.length : 0; //한 섹터가 차지하는 각도 설정 (방어)

  // 섹터 내부 편차 분포 설정 uniform: 중앙~가장자리 고르게 | edge : 가장자리를 더 자주
  type OffsetMode = 'uniform' | 'edge';
  const OFFSET_MODE: OffsetMode = 'edge'; // 'uniform'로 바꾸면 균일 분포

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
      const base = 360 * 4; // 회전수
      const normalizedCurrent = ((lastAngleRef.current % 360) + 360) % 360; // 현재 각도 0~360 정규화
      const deltaToTarget = base + (360 - desiredPointerAngle - POINTER_OFFSET - normalizedCurrent); // 목표까지의 델타 각도
      const finalAngle = lastAngleRef.current + deltaToTarget; // 최종 각도

      // 바운스 루프
      let bounceIndex = 0;
      let isBouncing = true;
      const bounceLoop = async () => {
        while (isBouncing && bounceIndex < bounceTimings.length) {
          await pointerCtrl.start({
            rotate: [0, -6, 12, 0],
            transition: { duration: bounceTimings[bounceIndex] / 1000, ease: 'easeInOut' },
          });
          bounceIndex++;
        }
      };
      // 바운스 시작 (비동기)
      bounceLoop();
      // 오버슈트는 시각 효과만 (최종 각도는 finalAngle)
      const overshoot = 1 + Math.random() * 5;
      const midAngle = finalAngle + overshoot;

      // 3) 휠: 감속 → 오버슈트 지점
      await wheelCtrl.start({
        rotate: midAngle,
        transition: {
          duration: 4.5,
          ease: [0.12, 0.9, 0.24, 1],
        },
      });
      // 4) 바운스 종료
      isBouncing = false;

      // 5) 휠: 스프링 복귀(오버슈트 → 착지)
      await wheelCtrl.start({
        rotate: finalAngle,
        transition: {
          type: 'spring',
          stiffness: 130,
          damping: 12,
        },
      });
      // 6) 포인터 바운스 정지/원위치
      await pointerCtrl.start({
        rotate: 0,
        transition: { duration: 0.18 },
      });

      // 7) 결과 계산 (보정 동일)
      const normalized = ((finalAngle % 360) + 360) % 360;
      const pointerAngle = (360 - normalized - POINTER_OFFSET + 360) % 360;
      const EPS = 1e-6; // 소수점 오차 방지
      const realIndex = Math.floor((pointerAngle + EPS) / SECTOR_ANGLE) % segments.length; // 최종 인덱스

      // 8) 상태 정리 + 컨페티 + 콜백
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
  const spin = useCallback(async () => {
    if (spinning) return;
    // segments가 없거나 0개면 동작하지 않음 방어 코드
    if (rouletteId === undefined || rouletteId === null || isNaN(Number(rouletteId))) return;

// 1) rouletteId 상태 확인
  console.log("🎯 spin 시작 / rouletteId =", rouletteId);

// 세션 정보 가져오기
const {
  data: { session },
  error: sessionError,
} = await supabase.auth.getSession();
  // 2) 세션 확인
 console.log("🔑 세션 토큰 =", session?.access_token);
   // 3) invoke 호출 전 body 확인
  console.log("📦 요청 body =", { id: Number(rouletteId) });
if (sessionError) {
  console.error('세션 오류:', sessionError);
  return;
}

    try {
  const { data, error } = await supabase.functions.invoke<DrawResponse>("quick-service", {
    
  method: "POST",
body: { id: Number(rouletteId) },
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${session?.access_token}`, // 세션 토큰
  },
});
console.log("📩 invoke 결과 data =", data);
console.log("🎯 보내는 body =", JSON.stringify({ id: Number(rouletteId) }));
console.log("🎯 보내는 headers =", {
  "Content-Type": "application/json",
  Authorization: `Bearer ${session?.access_token}`,
});
 // 4) invoke 응답 확인
  
  console.log("📩 invoke 결과 error =", error);

    if (error) {
      console.error('연결 오류:', error);
      throw error;
    }
if(data){
  console.log("응답 성공",data);
    await spinTo(data.index); // 서버가 뽑아준 index 사용
}
}catch (e) {
    console.error('스핀 오류:', e);
  }
    // onResult는 spinTo 내부에서 호출됨
  }, [rouletteId, spinTo, spinning]);

  return { spin, spinTo, spinning, wheelCtrl, pointerCtrl };
}
