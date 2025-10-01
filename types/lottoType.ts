export type LotteryCardProps = {
  icons: string[]; // 랜덤 슬릇
  luckyIcon: string[]; // 당첨 아이콘
  rewards: string[]; // 보상 텍스트
  enabled: boolean; // 긁기 활성화 여부
  onRevealed: () => void; // 다 긁었을 때 호출
  onActivate: () => void; // 긁기 시작 버튼 클릭 시 호출
  resetKey: number; // 리셋을 위한 키
};

export type ScratchSurfaceProps = {
  enabled: boolean; // 추가
  onReveal: () => void; // 다 긁었을 때 호출
  resetKey?: number; // 리셋을 위한 키
  luckySection?: number; // 행운의 그림 영역 제외 너비
};