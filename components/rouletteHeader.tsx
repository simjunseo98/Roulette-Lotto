import styled from 'styled-components';
import { COLOR_SCALE } from '@/constants/color';
import BREAKPOINT from '@/constants/breakPoint';
import Image from 'next/image';

const RouletteHeader = () => {
    return (
        <HeaderWrapper>
            <HeaderTop>
                <p className="logo">
                    OK
                    <span className="star">★</span>
                    CASHBAG
                </p>
                <p className="periodBadge">9/1~9/30</p>
            </HeaderTop>
            <h2 className="title">매일 하루 단 한 번!</h2>
            <MainTitle>
                <span className="mainTitle">도전 </span>
                <Image src="/icons/roulette-icon.png" width={100} height={120} className="rouletteIcon" alt=""></Image>
                <span className="mainTitle">룰렛</span>
            </MainTitle>
            <p className="subTitle">룰렛 돌리고 최대 1만 포인트 받기!</p>
        </HeaderWrapper>
    );
};

const HeaderWrapper = styled.section`
    width: 100%;
    max-width: 730px;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 0 20px 0;
    margin: 0 auto;
    box-sizing: border-box;
    word-break: keep-all;
    background-image: url('/images/backgroundtop.png');
    background-size: cover;
    background-position: bottom center;
    background-repeat: no-repeat;
    @media (max-width: ${BREAKPOINT.SM}) {
        max-width: 120vw;
        padding: 0 0 16px 0;
        background-size: contain;
        background-position: bottom center;
    }
    & .title {
        font-size: 42px;
        font-weight: 700;
        color: ${COLOR_SCALE.GRAY[700]};
        margin-bottom: 8px;
        @media (max-width: ${BREAKPOINT.SM}) {
            font-size: 34px;
        }
    }
    & .subTitle {
        font-size: 24px;
        font-weight: bold;
        color: ${COLOR_SCALE.GRAY[500]};
        margin-bottom: 12px;
        @media (max-width: ${BREAKPOINT.SM}) {
            font-size: 20px;
        }
    }

    @media (max-width: ${BREAKPOINT.SM}) {
        max-width: 100vw;
        padding: 24px 0 10px 0;
    }
`;

const HeaderTop = styled.div`
    width: 100%;
    max-width: 690px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 32px;
    margin-bottom: 42px;

    & .periodBadge {
        background: ${COLOR_SCALE.RED[300]};
        color: ${COLOR_SCALE.WHITE};
        font-size: 20px;
        font-weight: 500;
        border-radius: 30px;
        padding: 10px 14px;
        @media (max-width: ${BREAKPOINT.SM}) {
            font-size: 14px;
        }
    }
    & .logo {
        font-weight: bold;
        color: ${COLOR_SCALE.RED[500]};
        font-size: 24px;
        letter-spacing: 0.5px;
        @media (max-width: ${BREAKPOINT.SM}) {
            font-size: 18px;
        }
    }
    & .star {
        color: ${COLOR_SCALE.YELLOW[400]};
        font-size: 14px;
        vertical-align: super;
        margin: 0 1px;
        @media (max-width: ${BREAKPOINT.SM}) {
            font-size: 14px;
        }
    }
    @media (max-width: ${BREAKPOINT.SM}) {
        max-width: 100vw;
        padding: 0 12px;
    }
`;
const MainTitle = styled.h1`
    display: flex;

    margin-top: 10px;
    margin-bottom: 10px;
    & .mainTitle {
        font-size: 100px;
        font-weight: 900;
        color: ${COLOR_SCALE.GREEN[900]};
        display: flex;
        align-items: center;
        margin-bottom: 10px;
        gap: 0;
        @media (max-width: ${BREAKPOINT.SM}) {
            font-size: 64px;
        }
    }
    & .rouletteIcon {
        animation: spin 2s linear infinite;
        @keyframes spin {
            100% {
                transform: rotate(360deg);
            }
        }

        margin: 0;
        padding: 0;

        @media (max-width: ${BREAKPOINT.SM}) {
        }
    }
`;
export default RouletteHeader;
