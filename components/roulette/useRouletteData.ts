//룰렛 데이터 가져오는 api 호출 훅
import { useEffect, useState } from 'react';
import type { Segment } from '@/types/rouletteType';
import { createClient } from '@supabase/supabase-js';

type RouletteData = {
  id: number;
  segments: Segment[];
  createdAt: string;
};
//클라이언트 초기화
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

export function useRouletteData(id: number) {
  const [roulette, setRoulette] = useState<RouletteData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const { data, error } = await supabase
          .from('Roulette') //supabase 테이블을 가지고 오겠다. 명시
          .select('id, createdAt, Segment(id,label,color,weight)') // select로 가져올 컬럼 명시
          .eq('id', id) //where 절과 같은 역할, id가 파라미터로 받은 id와 같은 것
          .order('id', { foreignTable: 'Segment', ascending: true }) //정렬
          .single(); //단일 행을 반환할 때 사용

        if (error) throw error;
        if (alive && data) {
          setRoulette({
            id: data.id,
            segments: data.Segment.map((segment: any) => ({
              ...segment,
              color: segment.color ?? '#FFFFFF', // color가 없으면 기본값 흰색
            })),
            createdAt: data.createdAt,
          });
        }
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
