import { COLOR_SCALE } from '@/constants/color';
import styled from 'styled-components';

export const Canvas = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  cursor: grab;
`;

export const Card = styled.div`
  position: relative;
  width: 450px;
  height: 210px;
  background: ${COLOR_SCALE.YELLOW[50]};
  border: 4px solid ${COLOR_SCALE.YELLOW[300]};
  border-radius: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const IconGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 50px;
  font-size: 4.5rem;
`;
