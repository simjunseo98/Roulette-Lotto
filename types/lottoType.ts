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
export type RewardItem = {
  id: string // 리워드 ID(uuid)
  label: string // 보상 텍스트
  value: number // 보상 값
  weight: number // 가중치
};

// 아이콘 데이터 
export type IconData = {
  id: string // 아이콘 ID(uuid)
  imageUrl: string // 아이콘 이미지 URL
};

// 리워드 데이터
export type RewardData = {
  label: string // 보상 텍스트
  value: number // 보상 값
};

// 복권 결과
export type LottoResult = {
  matchedCount: number // 맞춘 아이콘 합계
  rewardPoints: number // 획득한 보상 포인트 합계
}
// 복권 생성 API 응답 타입 정의
export type CreateLottoResponse = {
  lottoId: string; // 복권 ID(uuid)
  icons: IconData[]; // 랜덤 슬릇(6개)
  luckyIcons: IconData[]; // 당첨 아이콘(2개)
  rewards: RewardData[]; // 리워드 데이터
  error?: string; // 오류 메시지
};