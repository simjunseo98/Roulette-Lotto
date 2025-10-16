// 복권 데이터 타입 정의
export type LotteryCardProps = {
  icons: IconData[]; // 랜덤 슬릇
  luckyIcons: IconData[]; // 당첨 아이콘
  rewards: RewardData[]; // 보상 텍스트
  enabled: boolean; // 긁기 활성화 여부
  onRevealed: () => void; // 다 긁었을 때 호출
  resetKey: number; // 리셋을 위한 키
};

// ScratchSurface 타입 정의  
export type ScratchSurfaceProps = {
  enabled: boolean; // 추가
  onReveal: () => void; // 다 긁었을 때 호출
  resetKey?: number; // 리셋을 위한 키
  luckySection?: number; // 행운의 그림 영역 제외 너비
};

// 보상 데이터 타입 정의
export interface RewardItem {
  id: string
  label: string
  value: number
  weight: number
}

// 아이콘 데이터 타입
export interface IconData {
  id: string
  imageUrl: string
}

// 리워드 데이터 타입
export interface RewardData {
  label: string
  value: number
}

// 복권 결과 타입
export interface LottoResult {
  matchedCount: number
  rewardPoints: number
}
// 복권 생성 API 응답 타입
export type CreateLottoResponse = {
  lottoId: string;
  icons: IconData[];
  luckyIcons: IconData[];
  rewards: RewardData[];
  error?: string;
};