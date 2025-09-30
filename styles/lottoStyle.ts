import BREAKPOINT from '@/constants/breakPoint';
import { COLOR_SCALE } from '@/constants/color';
import styled from 'styled-components';


export const Canvas = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 16px;
  cursor: grab;
`;

export const Card = styled.div`
  position: relative;
  width: 450px;
  height: 210px;
  background: ${COLOR_SCALE.YELLOW[50]};
  border: 4px solid ${COLOR_SCALE.YELLOW[300]};
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: ${BREAKPOINT.SM}) {
    width: 90%;    
    height: auto; 
    aspect-ratio: 450 / 210; 
  }

  @media (max-width: ${BREAKPOINT.XSM}) {
    width: 95%;
    aspect-ratio: 450 / 210;
  }
`;
export const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr 3fr;
  width: 100%;
  height: 100%;
`;
export const LuckySection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-right: 2px dashed #ccc;
  font-size: 2rem;
  font-weight: bold;
`;
export const IconGrid = styled.div`
 display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 16px;
  justify-items: center;
  align-items: center;
  padding: 20px;

  & > div {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 2.5rem;
  }

  & span {
    margin-top: 6px;
    font-size: 0.9rem;
    color: #444;
  }

  @media (max-width: ${BREAKPOINT.SM}) {
    gap: 24px;
    font-size: 2.5rem;
  }

  @media (max-width: ${BREAKPOINT.XSM}) {
    gap: 16px;
    font-size: 2rem;
  }
`;
