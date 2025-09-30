import { useState } from 'react';
import Roulette from './roulette';
import type { Segment } from '@/types/rouletteType';
import { useRouletteData } from './useRouletteData';
import ResultModal from '@/components/resultModal';
import styled from 'styled-components';
import { COLOR_SCALE } from '@/constants/color';

const ResultLabel = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${COLOR_SCALE.GREEN[900]};
  margin-bottom: 12px;
`;
export default function RouletteContainer() {
  const { roulette, loading } = useRouletteData(1); // 항상 id=1 사용
  const [modalOpen, setModalOpen] = useState(false);
  const [result, setResult] = useState<{ id: number; index: number; label: string; segment: Segment } | null>(null);

  const handleResult = async (res: { index: number; id: number; label: string; segment: Segment }) => {
    setResult(res);
    setModalOpen(true);
  };

  if (loading) return <div>Loading...</div>;
  if (!roulette) return <div>룰렛을 불러올 수 없습니다.</div>;

  return (
    <>
      <Roulette rouletteId={roulette.id} segments={roulette.segments} onResult={handleResult} />
      <ResultModal open={modalOpen} onClose={() => setModalOpen(false)}>
        {result &&
          (() => {
            const [main, sub] = result.label.split('\n').map((str) => str.trim());
            return (
              <ResultLabel>
                {main}
                {sub && (
                  <div
                    style={{
                      color: COLOR_SCALE.MAIN[500],
                      fontSize: '1.2rem',
                      fontWeight: 600,
                    }}
                  >
                    {sub}
                  </div>
                )}
              </ResultLabel>
            );
          })()}
      </ResultModal>
    </>
  );
}
