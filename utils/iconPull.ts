import { serverSupabase } from '@/lib/serverSupabase'
import { IconData } from '@/types/lottoType';

// 랜덤으로 n개 뽑기 (중복 없이)
export function pickRandomUnique<T>(arr: T[], count: number): T[] {
  const copied = [...arr]; // 원본 배열 복사
  const result: T[] = [];

  // Fisher–Yates 방식으로 섞으면서 count개만 뽑기
  for (let i = copied.length - 1; i > 0; i--) {
    // 0 ~ i 사이의 랜덤 인덱스 선택
    const j = Math.floor(Math.random() * (i + 1));

    // swap
    [copied[i], copied[j]] = [copied[j], copied[i]];
  }

  // 앞에서 count 개만 추출
  return copied.slice(0, count);
}
// DB에서 active 아이콘 전체 불러오기
async function fetchActiveIcons(): Promise<IconData[]> {
  const { data, error } = await serverSupabase
    .from('IconPool')
    .select('id, imageUrl')
    .eq('isActive', true)

  if (error || !data) throw new Error('IconPool fetch error');
  return data.map(icon => ({ id: icon.id, imageUrl: icon.imageUrl}));
}

// 슬롯머신용 아이콘 n개 랜덤 추출
export async function getSlotIcons(count=6): Promise<{id: string; imageUrl: string}[]> {
  const icons = await fetchActiveIcons();
  if (icons.length < count) throw new Error('아이콘 데이터 부족');
  return pickRandomUnique(icons, count);
}

// 럭키 아이콘 2개 랜덤 추출
export async function getLuckyIcons(count=2): Promise<{id: string; imageUrl: string}[]> {
  const icons = await fetchActiveIcons();
  if (icons.length < count) throw new Error('럭키 아이콘 데이터 부족');
  return pickRandomUnique(icons, count);
}
