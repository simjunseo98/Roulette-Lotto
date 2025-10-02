import { useState, useCallback } from 'react';

export function useLotto() {
  const [icons, setIcons] = useState<string[]>([]);
  const [luckyIcon, setLuckyIcon] = useState<string[]>([]);
  const [rewards, setRewards] = useState<{ label: string; value: number }[]>([]);
  const [lottoId, setLottoId] = useState<number | null>(null);

  // 서버에서 새로운 복권 발급
  const createLotto = useCallback(async () => {
    const response = await fetch('/api/lotto/lottoCreate', { method: 'POST' })
    const data = await response.json()

    if (response.ok) {
      setLottoId(data.lottoId)
      setIcons(data.icons)
      setLuckyIcon(data.luckyIcons)
      setRewards(data.rewards)
      console.log('새로운 복권 생성:', data)
    } else {
      console.error('복권 생성 실패:', data.error)
    }
  }, [])

  // 긁기 완료 후 결과 확인
  const revealLotto = useCallback(async () => {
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
const resetLotto = useCallback(() => {
  setIcons([]);
  setLuckyIcon([]);
  setRewards([]);
  setLottoId(null);
}, []);

  return {
    icons,
    luckyIcon,
    rewards,
    lottoId,
    resetLotto,
    createLotto,
    revealLotto,
  };
}
