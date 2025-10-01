export const ICON_POOL = ['🍎', '🍇', '⭐️', '🍋', '🍀', '🍓', '🍊', '🍉'];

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


// Lucky 아이콘 2개 뽑기
export function getLuckyIcons() {
  return pickRandomUnique(ICON_POOL, 2);
}

// Slot 아이콘 6개 뽑기
export function getSlotIcons() {
  return pickRandomUnique(ICON_POOL, 6);
}
