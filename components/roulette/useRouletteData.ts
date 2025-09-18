//룰렛 데이터 가져오는 api 호출 훅
import { useEffect, useState } from 'react';
import type { Segment } from '@/types/rouletteType';

type RouletteData = {
  id: number;
  segments: Segment[];
  createdAt: string;
};

export function useRouletteData(id: number) {
  const [roulette, setRoulette] = useState<RouletteData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
        const result = await fetch(`${baseUrl}/api/roulettes/${id}`); // 있으면 사용, 없으면 목록에서 선택 로직으로 변경 가능
        if (!result.ok) throw new Error(`HTTP ${result.status}`);
        const data = await result.json();
        const row: RouletteData = data?.roulette ?? data; // shape 호환
        if (alive) setRoulette(row);
      } catch (e) {
        console.error('Fetch roulette error:', e);
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [id]);

  return { roulette, loading };
}
