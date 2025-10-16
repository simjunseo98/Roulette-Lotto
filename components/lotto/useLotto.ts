import { useState, useCallback } from 'react';
import { IconData, RewardData, LottoResult, CreateLottoResponse } from '@/types/lottoType'

export function useLotto() {
  const [icons, setIcons] = useState<IconData[]>([]);
  const [luckyIcons, setLuckyIcons] = useState<IconData[]>([]);
  const [rewards, setRewards] = useState<RewardData[]>([]);
  const [lottoId, setLottoId] = useState<string | null>(null);

  // 서버에서 새로운 복권 발급
  const createLotto = useCallback(async () => {
    const response = await fetch('/api/lotto/lottoCreate', { method: 'POST' })
    const data: CreateLottoResponse = await response.json()

    if (response.ok) {
      setLottoId(data.lottoId)
      setIcons(data.icons)
      setLuckyIcons(data.luckyIcons)
      setRewards(data.rewards)
      console.log('새로운 복권 생성:', data)
    } else {
      console.error('복권 생성 실패:', data.error)
    }
  }, [])

  // 긁기 완료 후 결과 확인
  const revealLotto = useCallback(async ():Promise<LottoResult | null> => {
    if (!lottoId) return null

    const response = await fetch('/api/lotto/lottoResult', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lottoId }),
    })
    const data = await response.json()
    if (response.ok) {
      return { matchedCount: data.matchedCount, rewardPoints: data.rewardPoints }
    } else {
      console.log(data);
      console.error('결과 저장 실패:', data.error)
      return null
    }
  }, [lottoId])
  // 복권 상태 초기화
const resetLotto = useCallback(() => {
  setIcons([]);
  setLuckyIcons([]);
  setRewards([]);
  setLottoId(null);
}, []);

  return {
    icons,
    luckyIcons,
    rewards,
    lottoId,
    resetLotto,
    createLotto,
    revealLotto,
  };
}
