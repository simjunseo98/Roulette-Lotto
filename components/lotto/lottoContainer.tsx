import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLotto } from './useLotto';
import LottoCard from './lottoCard';
import ResultModal from '../resultModal';
import { COLOR_SCALE } from '@/constants/color';
import { LottoBtn } from '@/styles/lottoStyle';

export default function LottoContainer() {
  const { icons, luckyIcon, rewards, createLotto, revealLotto, resetLotto } = useLotto();
  const [modalOpen, setModalOpen] = useState(false);
  const [result, setResult] = useState<{ matchedCount: number; rewardPoints: number } | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const didMountRef = useRef(false);

  // 마운트 시 자동 발급 제거 → 이제 버튼으로만 발급
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
    }
  }, []);

  // 복권 발급 버튼 클릭 → 애니메이션 → 발급
  const handleIssueLotto = async () => {
    setIsAnimating(true);
    setEnabled(false);

    setTimeout(async () => {
      await createLotto();
      setIsAnimating(false);
      setEnabled(true); // 발급 끝나면 자동 활성화
    }, 2000);
  };

  // 긁기 완료 → 결과 확인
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
      setIsRevealing(false);
    }
  };

  // 결과 모달 닫기 → 다음 라운드
  const handleCloseModal = () => {
    setModalOpen(false);
    setEnabled(false);
    setResetKey((prev) => prev + 1);
    setResult(null);
    setTimeout(() => {
      // 약간의 딜레이 후 다음 발급 가능
      setEnabled(true);
    }, 500);
    resetLotto();
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      {/* 발급 버튼 */}
      {!icons.length && !isAnimating && <LottoBtn onClick={handleIssueLotto}>복권 발급 받기</LottoBtn>}

      {/* 봉투 애니메이션 */}
      <AnimatePresence>
        {isAnimating && (
          <motion.div
            key="envelope"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ display: 'inline-block', position: 'relative' }}
          >
            {/* 봉투 */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={{ rotateX: 180 }}
              transition={{ duration: 1, ease: 'easeInOut', delay: 0.3 }}
              style={{
                width: '180px',
                height: '120px',
                background: '#fff',
                border: '2px solid #ccc',
                borderRadius: '6px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                position: 'relative',
                transformStyle: 'preserve-3d',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  color: '#444',
                }}
              >
                ✉️ 발급 중...
              </div>
            </motion.div>

            {/* 복권 카드 미리보기 */}
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: -120, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
              style={{
                width: '160px',
                height: '90px',
                background: '#fffae5',
                border: '2px solid #ffce00',
                borderRadius: '10px',
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                color: '#333',
              }}
            >
              복권
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 실제 복권 */}
      {!isAnimating && icons.length > 0 && (
        <motion.div
          key="lottoCard"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <LottoCard
            luckyIcon={luckyIcon}
            icons={icons}
            rewards={rewards.map((reward) => reward.label)}
            onRevealed={handleReveal}
            enabled={enabled}
            resetKey={resetKey}
          />
        </motion.div>
      )}

      {/* 결과 모달 */}
      <ResultModal open={modalOpen} onClose={handleCloseModal}>
        {result && (
          <div style={{ textAlign: 'center' }}>
            <h2
              style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: COLOR_SCALE.GREEN[900],
              }}
            >
              🎉 복권 결과
            </h2>
            <p
              style={{
                marginTop: '8px',
                fontSize: '1.2rem',
                fontWeight: 600,
                color: COLOR_SCALE.MAIN[500],
              }}
            >
              {result.matchedCount}개 일치 → {result.rewardPoints} 포인트 획득!
            </p>
          </div>
        )}
      </ResultModal>
    </div>
  );
}
