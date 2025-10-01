import { useEffect, useState } from 'react';
import { useLotto } from './useLotto';
import LottoCard from './lottoCard';
import ResultModal from '../resultModal';
import { COLOR_SCALE } from '@/constants/color';

export default function LottoContainer() {
  const { icons, luckyIcon, rewards, initLotto, calculateResult } = useLotto();
  const [modalOpen, setModalOpen] = useState(false);
  const [result, setResult] = useState<{ matchedCount: number; rewardPoints: number } | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [lottoId, setLottoId] = useState<number | null>(null);

  // 새로운 복권 생성 → API 호출
  const createLotto = async () => {
    try {
      const response = await fetch('/api/lotto/lottoCreate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ icons, luckyIcons: luckyIcon, rewards }),
      });
      const data = await response.json();
      if (response.ok) {
        console.log('Lotto 생성 성공, ID:', data.lottoId);
        setLottoId(data.lottoId);
      } else {
        console.error('Lotto 생성 실패:', data.error);
      }
    } catch (err) {
      console.error('Lotto 생성 API 오류:', err);
    }
  };
  // 컴포넌트 마운트 시 초기화하여 초기 복권 불러오기.
  useEffect(() => {
    initLotto();
  }, [initLotto]);
  // 🎲 복권 생성 → DB 반영
  useEffect(() => {
    if (icons.length && luckyIcon.length && rewards.length) {
      createLotto(); // ✅ 여기서 /api/lotto/create 호출
    }
  }, [icons, luckyIcon, rewards]);

  // 긁기 버튼 클릭 핸들러
  const handleActivate = () => {
    setEnabled(true);
  };

  // 긁기 완료 후처리 핸들러
  const handleReveal = async () => {
    const result = calculateResult(icons, luckyIcon, rewards);
    setResult(result);
    setModalOpen(true);
    setEnabled(false); // 결과가 나오면 긁기 중단

    if (lottoId) {
      try {
        const response = await fetch('/api/lotto/lottoResult', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            lottoId,
            matchedCount: result.matchedCount,
            rewardPoints: result.rewardPoints,
          }),
        });
        const data = await response.json();
        if (!response.ok) {
          console.error('결과 저장 실패:', data.error);
        }
      } catch (err) {
        console.error('결과 저장 API 오류:', err);
      }
    }
  };

  // 모달 닫은 후처리 핸들러
  const handleCloseModal = () => {
    setModalOpen(false);
    setEnabled(false); // 모달 닫힐 때 긁기 방지
    setResetKey((prev) => prev + 1); // 스크래치 레이어 초기화
    initLotto(); // 새로운 복권 세트로 초기화
  };
  return (
    <>
      <LottoCard
        luckyIcon={luckyIcon}
        icons={icons}
        rewards={rewards.map((reward) => reward.label)}
        onRevealed={handleReveal}
        enabled={enabled}
        onActivate={handleActivate}
        resetKey={resetKey}
      />
      {/* 결과 모달 */}
      <ResultModal open={modalOpen} onClose={handleCloseModal}>
        {result && (
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: COLOR_SCALE.GREEN[900] }}>🎉 복권 결과</h2>
            <p style={{ marginTop: '8px', fontSize: '1.2rem', fontWeight: 600, color: COLOR_SCALE.MAIN[500] }}>
              {result.matchedCount}개 일치 → {result.rewardPoints} 포인트 획득!
            </p>
          </div>
        )}
      </ResultModal>
    </>
  );
}
