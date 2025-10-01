// 보상 종류와 가중치 정의
export const RewardText = [
  { label: '0P', value: 0, weight: 0.5 },
  { label: '10P', value: 10, weight: 0.3 },
  { label: '50P', value: 50, weight: 0.15 },
  { label: '100P', value: 100, weight: 0.05 },
];

// 가중치 기반 랜덤 보상 선택 함수
export function getRandomReward() {
  const random = Math.random();
  let cumulative = 0;
  for (const reward of RewardText) {
    cumulative += reward.weight;
    if (random <= cumulative) return reward;
  }
  return RewardText[0];
}

export function generateRewards(slotCount: number): { label: string; value: number }[] {
  return Array.from({ length: slotCount }, () => getRandomReward());
}

// 결과 계산 함수
export function calculateResult(
  icons: string[],
  lucky: string[],
  rewards: { label: string; value: number }[]
) {
  let matchedCount = 0;
  let rewardPoints = 0;

    icons.forEach((icon, idx) => {
      if (lucky.includes(icon)) {
        matchedCount++;
        rewardPoints += rewards[idx].value;
      }
    })

  return { matchedCount, rewardPoints }
}
