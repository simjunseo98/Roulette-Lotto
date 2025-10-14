import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLotto } from './useLotto';
import LottoCard from './lottoCard';
import ResultModal from '../resultModal';
import { LottoBtn } from '@/styles/lottoStyle';
import { Dotted, Highlight, ResultLabel, ResultSub, ResultTitle } from '@/styles/modalStyle';

export default function LottoContainer() {
  const { icons, luckyIcon, rewards, createLotto, revealLotto, resetLotto } = useLotto();
  const [modalOpen, setModalOpen] = useState(false);
  const [result, setResult] = useState<{ matchedCount: number; rewardPoints: number } | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const didMountRef = useRef(false);
  const successSound = useRef<HTMLAudioElement | null>(null);
  //사운드 초기화
  useEffect(() => {
    successSound.current = new Audio('/sounds/success.mp3');
    successSound.current.volume = 0.6;
  }, []);

  // 마운트 시점 감지
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
    }
  }, []);

  const handleIssueLotto = async () => {
    setIsAnimating(true);
    setEnabled(false);

    setTimeout(async () => {
      await createLotto();
      setIsAnimating(false);
      setEnabled(true);
    }, 2500); // 약간 늘림
  };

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
  useEffect(() => {
    if (result) {
      if (successSound.current) {
        successSound.current.currentTime = 0;
        successSound.current.play();
      }
    }
  }, [result]);

  const handleCloseModal = () => {
    setModalOpen(false);
    setEnabled(false);
    setResetKey((prev) => prev + 1);
    setResult(null);
    setTimeout(() => {
      setEnabled(true);
    }, 500);
    resetLotto();
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      {!icons.length && !isAnimating && <LottoBtn onClick={handleIssueLotto}>복권 발급 받기</LottoBtn>}

      <AnimatePresence>
        {isAnimating && (
          <motion.div
            key="envelope-sequence"
            initial={{ scale: 0.8, opacity: 0, rotateX: 0 }}
            animate={{ scale: 1, opacity: 1, rotateX: 360 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 1.2 }}
            style={{
              position: 'relative',
              perspective: 1200,
              width: '200px',
              height: '100px',
              margin: '0 auto',
            }}
          >
            {/* 봉투 본체 + flap */}
            <div
              style={{
                width: '100%',
                height: '120px',
                background: '#fff',
                border: '2px solid #ccc',
                borderRadius: '6px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                position: 'relative',
                overflow: 'hidden', // 봉투 내부 연출용
                zIndex: 1,
              }}
            >
              {/* ✖ X자 선 1 */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '0',
                  width: '100%',
                  height: '2px',
                  backgroundColor: '#cccccc99',
                  transform: 'rotate(30deg)',
                  transformOrigin: 'center',
                  zIndex: 0,
                }}
              />

              {/* ✖ X자 선 2 */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '0',
                  width: '100%',
                  height: '2px',
                  backgroundColor: '#cccccc99',
                  transform: 'rotate(-30deg)',
                  transformOrigin: 'center',
                  zIndex: 0,
                }}
              />
              {/* flap */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={{ rotateX: -130 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                style={{
                  width: '100%',
                  height: '50%',
                  background: '#eee',
                  borderBottom: '2px solid #ccc',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  transformOrigin: 'top center',
                  zIndex: 3,
                  boxShadow: '0 8px 16px rgba(0,0,0,0.12)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
              />

              {/* 봉투 안 텍스트 */}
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
                  zIndex: 2,
                }}
              >
                ✉️ 발급 중...
              </div>
            </div>

            {/* 복권 카드 - 봉투 바깥에서 올라오지만 봉투 안처럼 연출 */}
            <motion.div
              initial={{ y: 60, scale: 0.5, opacity: 0 }}
              animate={{ y: -40, scale: 1, rotate: [-2, 1, 0], opacity: 1 }}
              transition={{ delay: 1.9, duration: 0.6, ease: 'easeOut' }}
              style={{
                width: '160px',
                height: '90px',
                background: '#fffae5',
                border: '2px solid #ffce00',
                borderRadius: '10px',
                position: 'absolute',
                bottom: '0',
                left: '10%',
                transform: 'translateX(-50%)',
                zIndex: 5, // flap보다 위
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                color: '#333',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                pointerEvents: 'none', // 애니메이션 중 클릭 방지
              }}
            >
              복권
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 복권 긁기 카드 */}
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
          <ResultLabel>
            <ResultTitle>🎉 복권 결과</ResultTitle>
            <Dotted />
            <ResultSub>
              <Highlight> {result.matchedCount}</Highlight>개 일치 → <Highlight>{result.rewardPoints}P</Highlight> 획득!
            </ResultSub>
          </ResultLabel>
        )}
      </ResultModal>
    </div>
  );
}
