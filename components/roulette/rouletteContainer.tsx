import { useState } from 'react';
import Roulette from './roulette';
import type { Segment } from '@/types/rouletteType';
import { useRouletteData } from './useRouletteData';
import ResultModal from '@/components/resultModal';
import { Dotted, Highlight, ResultLabel, ResultSub, ResultTitle } from '@/styles/modalStyle';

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
                <ResultTitle>🎉 룰렛 결과</ResultTitle>
                <Dotted />
                <Highlight>{main}</Highlight>
                {sub && <ResultSub>{sub}</ResultSub>}
              </ResultLabel>
            );
          })()}
      </ResultModal>
    </>
  );
}
