import { useEffect, useRef, useState } from 'react';
import { useLotto } from './useLotto';
import LottoCard from './lottoCard';
import ResultModal from '../resultModal';
import { COLOR_SCALE } from '@/constants/color';

export default function LottoContainer() {
  const { icons, luckyIcon, rewards, createLotto, revealLotto } = useLotto();
  const [modalOpen, setModalOpen] = useState(false);
  const [result, setResult] = useState<{ matchedCount: number; rewardPoints: number } | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false); // 긁기 완료 후 결과 확인 중 상태
  const didMountRef = useRef(false); // 개발자 모드에서 useEffect 두 번 실행 방지

  // 컴포넌트 마운트 시 새로운 복권 세트 생성
  useEffect(() => {
    if (!didMountRef.current) {
      createLotto();
      didMountRef.current = true;
    }
  }, [createLotto]);

  // 긁기 버튼 클릭 핸들러
  const handleActivate = () => {
    setEnabled(true);
  };

  // 긁기 완료 후처리 핸들러
  const handleReveal = async () => {
    if (isRevealing) return;
    setIsRevealing(true);

    try {
      const res = await revealLotto();
      if (res) {
        setResult(res);
        setModalOpen(true);
        setEnabled(false);
      }
    } finally {
      setIsRevealing(false); // 항상 해제
    }
  };

  // 모달 닫은 후처리 핸들러
  const handleCloseModal = () => {
    setModalOpen(false);
    setEnabled(false); // 모달 닫힐 때 긁기 방지
    setResetKey((prev) => prev + 1); // 스크래치 레이어 초기화
    createLotto(); // 새로운 복권 세트로 초기화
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
