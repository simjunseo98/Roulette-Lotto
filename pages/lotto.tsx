import Layout from '@/components/layout';
import LottoHeader from '@/components/lotto/lottoHeader';
import Mission from '@/components/mission';
import RollCall from '@/components/rollCall';
import styled from 'styled-components';
import LottoMissionGuide from '@/components/lotto/lottoMissionGuide';
import { useState } from 'react';
import LottoCard from '@/components/lotto/lottoCard';
import ResultModal from '@/components/resultModal';
const MissionContainer = styled.div`
  padding: 30px;
`;
export default function Lotto() {
  const [modalOpen, setModalOpen] = useState(false);
  const [result, setResult] = useState<{ index: number; label: string; segment: any } | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const icons = ['🍎', '🍇', '⭐️', '🍋', '🍀', '💣']; // 임시 데이터

  const handleActivate = () => {
    setEnabled(true);

    // 일정 시간 후 초기화 (예: 10초)
    setTimeout(() => {
      setEnabled(false);
      setResetKey((prev) => prev + 1); // canvas 초기화 트리거
    }, 10000);
  };
  const handleReveal = () => {
    // TODO: 실제 로직 → 일치한 그림 개수/보상 계산
    setResult({
      index: 1,
      label: '당첨!\n100 Point',
      segment: null,
    });
    setModalOpen(true);
  };
  return (
    <Layout>
      <LottoHeader />
      <LottoCard
        icons={icons}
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
      {/* <ResultModal open={modalOpen} result={result ?? undefined} onClose={() => setModalOpen(false)} /> */}
    </Layout>
  );
}
