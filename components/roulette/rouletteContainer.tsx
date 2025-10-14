import { useEffect, useMemo, useRef, useState } from 'react';
import Roulette from './roulette';
import type { Segment } from '@/types/rouletteType';
import { useRouletteData } from './useRouletteData';
import ResultModal from '@/components/resultModal';
import { Dotted, Highlight, ResultLabel, ResultSub, ResultTitle } from '@/styles/modalStyle';

export default function RouletteContainer() {
  const { roulette, loading } = useRouletteData(1); // 항상 id=1 사용
  const [modalOpen, setModalOpen] = useState(false);
  const [result, setResult] = useState<{ id: number; index: number; label: string; segment: Segment } | null>(null);
  const successSound = useRef<HTMLAudioElement | null>(null);

  //사운드 초기화
  useEffect(() => {
    successSound.current = new Audio('/sounds/success.mp3');
    successSound.current.volume = 0.6;
  }, []);

  // 결과가 바뀔 때마다 사운드 재생
  useEffect(() => {
    if (result) {
      if (successSound.current) {
        successSound.current.currentTime = 0;
        successSound.current.play();
      }
    }
  }, [result]);

  const handleResult = (res: { index: number; id: number; label: string; segment: Segment }) => {
    setResult(res);
    setModalOpen(true);
  };

  // 라벨 파싱 (개행 문자 기준으로 분리)
  const parsedLabel = useMemo(() => {
    const safeLabel = result?.label ?? '';
    const [main = '', sub = ''] = safeLabel.split('\n').map((s) => s.trim());
    return { main, sub };
  }, [result]);

  if (loading) return <div>Loading...</div>;
  if (!roulette) return <div>룰렛을 불러올 수 없습니다.</div>;

  return (
    <>
      <Roulette rouletteId={roulette.id} segments={roulette.segments} onResult={handleResult} />
      <ResultModal open={modalOpen} onClose={() => setModalOpen(false)}>
        {result && (
          <ResultLabel>
            <ResultTitle>🎉 룰렛 결과</ResultTitle>
            <Dotted />
            <Highlight>{parsedLabel.main}</Highlight>
            {parsedLabel.sub && <ResultSub>{parsedLabel.sub}</ResultSub>}
          </ResultLabel>
        )}
      </ResultModal>
    </>
  );
}
