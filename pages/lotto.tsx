import Layout from '@/components/layout';
import LottoHeader from '@/components/lotto/lottoHeader';
import Mission from '@/components/mission';
import RollCall from '@/components/rollCall';
import styled from 'styled-components';
import LottoMissionGuide from '@/components/lotto/lottoMissionGuide';
import { useState } from 'react';
import LottoCard from '@/components/lotto/lottoCard';
import ResultModal from '@/components/resultModal';
import { COLOR_SCALE } from '@/constants/color';

const MissionContainer = styled.div`
  padding: 30px;
`;

export default function Lotto() {
  const [modalOpen, setModalOpen] = useState(false);
  const [result, setResult] = useState<{ matchedCount: number; rewardPoints: number } | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const rewards = ['10P', '20P', '50P', '100P', '200P', '500P']; // 임시 데이터
  const icons = ['🍎', '🍇', '⭐️', '🍋', '🍀', '💣']; // 임시 데이터
  const luckyIcon = '⭐️'; // 임시 데이터

  const handleActivate = () => {
    setEnabled(true);
  };

  const handleReveal = () => {
    // TODO: 실제 로직 → 아이콘 매칭 개수와 보상 계산
    const matchedCount = 3;
    const rewardPoints = 100;

    setResult({ matchedCount, rewardPoints });
    setModalOpen(true);
    setEnabled(false); // 결과가 나오면 긁기 중단
  };
  return (
    <Layout>
      <LottoHeader />
      <LottoCard
        luckyIcon={luckyIcon}
        icons={icons}
        rewards={rewards}
        onRevealed={handleReveal}
        enabled={enabled}
        onActivate={handleActivate}
        resetKey={resetKey}
      />
      <MissionContainer>
        <LottoMissionGuide />
        <Mission />
        <RollCall />
      </MissionContainer>
      {/* 결과 모달 */}
      <ResultModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEnabled(false); // 모달 닫힐 때 긁기 방지
          setResetKey((prev) => prev + 1); // 스크래치 레이어 초기화
        }}
      >
        {result && (
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: COLOR_SCALE.GREEN[900] }}>🎉 복권 결과</h2>
            <p style={{ marginTop: '8px', fontSize: '1.2rem', fontWeight: 600, color: COLOR_SCALE.MAIN[500] }}>
              {result.matchedCount}개 일치 → {result.rewardPoints} 포인트 획득!
            </p>
          </div>
        )}
      </ResultModal>
    </Layout>
  );
}
