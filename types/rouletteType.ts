import { MotionValue } from "framer-motion";


export type RouletteData = {
  id: number;
  segments: Segment[];
  createdAt: string;
};

export type Segment = {
  id: number;
  label: string;
  color: string;
  weight?: number;
};

export type DrawResponse = {
  resultId: number;
  rouletteId: number;
  segmentId: number;
  index: number;
  label: string;
  segment: Segment;
  createdAt: string;
};

export type UseRouletteParams = {
  rouletteId: number;
  wheelRotate: MotionValue<number>; //ui에서 전달받는 값
  segments: Segment[];
  onResult?: (result: { index: number; id: number; label: string; segment: Segment }) => void;
};