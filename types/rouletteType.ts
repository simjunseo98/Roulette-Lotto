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
