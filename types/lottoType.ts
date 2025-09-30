export type LotteryCardProps = {
  icons: string[];
  enabled: boolean; // 긁기 활성화 여부
  onRevealed: () => void; // 다 긁었을 때 호출
  onActivate: () => void; // 긁기 시작 버튼 클릭 시 호출
  resetKey: number; // 리셋을 위한 키
};

export type ScratchSurfaceProps = {
  width: number;
  height: number;
  enabled: boolean; // 추가
  onReveal: () => void; // 다 긁었을 때 호출
  resetKey?: number; // 리셋을 위한 키
};