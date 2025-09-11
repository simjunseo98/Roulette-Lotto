import { ReactNode } from 'react';
import styled from 'styled-components';
import BREAKPOINT from '@/constants/breakPoint';
import { COLOR_SCALE } from '@/constants/color';
import RouletteFooter from './roulletteFooter';

type Props = {
    children: ReactNode;
};

const Wrapper = styled.div`
    height: auto;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    background: ${COLOR_SCALE.WHITE};
`;

const Main = styled.main`
    width: 100%;
    max-width: 730px;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0;
    box-sizing: border-box;
    background: ${COLOR_SCALE.MAIN[100]};
    background-image: url('/images/background.png');
    background-size: cover;
    background-position: bottom center;
    background-repeat: no-repeat;

    @media (max-width: ${BREAKPOINT.SM}) {
        max-width: 120vw;
        padding: 0 0 16x 0;
        background-size: cover;
        background-position: bottom center;
    }
`;

const Layout = ({ children }: Props) => {
    return (
        <Wrapper>
            <Main>{children}</Main>
            <RouletteFooter />
        </Wrapper>
    );
};

export default Layout;
