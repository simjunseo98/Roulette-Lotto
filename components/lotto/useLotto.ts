import { useState, useCallback } from 'react';
import { ICON_POOL, getLuckyIcons, getSlotIcons } from '@/utils/iconPull';
import { generateRewards } from '@/utils/lottoReward';

export function useLotto() {
  const [icons, setIcons] = useState<string[]>([]);
  const [luckyIcon, setLuckyIcon] = useState<string[]>([]);
  const [rewards, setRewards] = useState<{ label: string; value: number }[]>([]);

  // 복권 아이콘 초기화  설정 함수
  const initLotto = useCallback(() => {
    const lucky = getLuckyIcons();
    const slots = getSlotIcons();
    const rewardObjs = generateRewards(slots.length);

    setLuckyIcon(lucky);
    setIcons(slots);
    setRewards(rewardObjs);
  }, []);

  // 결과 계산 함수
  const calculateResult = useCallback(
    (icons: string[], lucky: string[], rewards: { label: string; value: number }[]) => {
      let matchedCount = 0;
      let rewardPoints = 0;

      icons.forEach((icon, idx) => {
        if (lucky.includes(icon)) {
          matchedCount++;
          rewardPoints += rewards[idx].value; // 숫자 값 기반 계산
        }
      });

      return { matchedCount, rewardPoints };
    },
    []
  );

  return {
    icons,
    luckyIcon,
    rewards,
    initLotto,
    calculateResult,
  };
}
