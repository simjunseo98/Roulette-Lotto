import { serverSupabase } from '@/lib/serverSupabase'
import { RewardItem } from '@/types/lottoType'

// RewardPool 테이블에서 활성화된 보상 데이터 가져오기
export async function getRewardPool(): Promise<RewardItem[]> {
  const { data, error } = await serverSupabase
    .from('RewardPool')
    .select('id, label, value, weight')
    .eq('isActive', true)

  if (error || !data || data.length === 0) {
    throw new Error('활성화된 리워드 데이터가 없습니다.')
  }

  // weight 합이 1이 아니면 자동 정규화
  const totalWeight = data.reduce((sum, r) => sum + r.weight, 0);
  const normalized = data.map(r => ({
    ...r,
    weight: totalWeight > 0 ? r.weight / totalWeight : 0,
  }));

  return normalized;
}

// 가중치 기반 랜덤 보상 선택 함수
export function getRandomReward(RewardPool: RewardItem[]) {
  const random = Math.random();
  let cumulative = 0;

  for (const reward of RewardPool) {
    cumulative += reward.weight;
    if (random <= cumulative) return reward;
  }
  return RewardPool[0];
}

export async function generateRewards(slotCount: number): Promise<RewardItem[]> {
  const rewardPool = await getRewardPool();
  return Array.from({ length: slotCount }, () => getRandomReward(rewardPool));
}

// 결과 계산 함수
export function calculateResult(
  icons: { id: string; imageUrl: string }[],
  lucky: { id: string; imageUrl: string }[],
  rewards: RewardItem[]
) {
  let matchedCount = 0;
  let rewardPoints = 0;

  const luckyIds = new Set(lucky.map(i => i.id))
  icons.forEach((icon, idx) => {
    if (luckyIds.has(icon.id)) {
      matchedCount++
      rewardPoints += rewards[idx].value
    }
  })

  return { matchedCount, rewardPoints }
}
