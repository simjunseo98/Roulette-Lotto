import { MotionValue } from "framer-motion";

// 룰렛 데이터 타입
export type RouletteData = {
  id: number; // 룰렛 ID
  segments: Segment[]; // 룰렛의 섹션 배열
  createdAt: string; // 생성일시
};

// 룰렛 섹션 타입
export type Segment = {
  id: number; // 섹션 ID
  label: string; // 섹션 라벨
  color: string; //  섹션 컬러
  weight?: number; // 섹션 가중치
};

// 룰렛 생성 요청 타입
export type DrawResponse = {
  resultId: number; // 룰렛 결과 ID
  rouletteId: number; // 룰렛 ID
  segmentId: number; // 선택된 섹션 ID
  index: number; // 선택된 섹션 인덱스
  label: string; // 선택된 섹션 라벨
  segment: Segment; // 선택된 섹션 정보
  createdAt: string; // 생성일시
};

// 룰렛 사용 훅 파라미터 타입
export type UseRouletteParams = {
  rouletteId: number; // 룰렛 ID
  wheelRotate: MotionValue<number>; // 룰렛 회전 값
  segments: Segment[]; // 룰렛 섹션 배열
  onResult?: (result: { index: number; id: number; label: string; segment: Segment }) => void; // 룰렛 결과 콜백 함수
};