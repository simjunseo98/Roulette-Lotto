// 가중치 배열을 받아, 각 가중치에 비례해 랜덤 인덱스를 반환하는 함수
export function weightedPick(weights: number[]) {
  const total = weights.reduce((a, b) => a + b, 0);
  const random = Math.random() * total;
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i];
    if (random <= acc) return i;
  }
  return weights.length - 1;
}
