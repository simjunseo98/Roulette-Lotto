import BREAKPOINT from '@/constants/breakPoint';
import { COLOR_SCALE } from '@/constants/color';
import styled from 'styled-components';


export const Canvas = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  cursor: grab;
`;

export const Card = styled.div`
  position: relative;
  width: 450px;
  height: 210px;
  background: ${COLOR_SCALE.YELLOW[50]};
  border: 4px solid ${COLOR_SCALE.YELLOW[300]};
  border-radius: 10px;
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
export const LuckyTicket = styled.div`
  width: 10%;
  height: 100%;
  font-weight: bold;
  font-size: 1.1rem;
  background-color: ${COLOR_SCALE.YELLOW[300]};
  color: ${COLOR_SCALE.WHITE};
  display: flex; 
  justify-content: center;
  align-items: center;
  border-right: 2px solid ${COLOR_SCALE.YELLOW[300]};
  writing-mode: vertical-rl;
  text-orientation: upright;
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
  

   & > div {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 3.5rem;
    width: 100%;
  }
  & p {
    margin-top: 10px;
    font-size: 1.5rem;
    color: #444;
  }

`;
export const IconGrid = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
  justify-items: center;
  align-items: center;
  

  & > div {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 3.5rem;
    width: 100%;
  }

  & span {
    margin-top: 6px;
    font-size: 1.5rem;
    color: #444;
  }

  @media (max-width: ${BREAKPOINT.SM}) {
    gap: 12px;
    font-size: 1.2rem;
  }

  @media (max-width: ${BREAKPOINT.XSM}) {
    gap: 12px;
    font-size: 0.9rem;
  }
`;
export const IconSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 8px;
  width: 100%;
 @media (max-width: ${BREAKPOINT.SM}) {
    gap: 24px;
    font-size: 1.2rem;
  }

  @media (max-width: ${BREAKPOINT.XSM}) {
    gap: 16px;
    font-size: 2rem;
  }
`;


export const LottoBtn = styled.button`
  z-index: 10;
  padding: 15px 24px;
  border-radius: 8px;
  background: ${COLOR_SCALE.YELLOW[500]};
  color: ${COLOR_SCALE.WHITE};
  font-weight: bold;
  cursor: pointer;
`;