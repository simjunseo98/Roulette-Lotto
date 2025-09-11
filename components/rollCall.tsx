import styled from 'styled-components';
import { COLOR_SCALE } from '@/constants/color';
import BREAKPOINT from '@/constants/breakPoint';
import Image from 'next/image';

const RollCall = () => {
    return (
        <MissionWrap>
            <MissionInner>
                <Icon>
                    <Image src="/images/rollcall.png" alt="" fill></Image>
                </Icon>
                <RightContent>
                    <h2 className="text-first">매일 매일 출석체크</h2>
                    <p className="text-second">도장찍고 적립받자</p>
                </RightContent>
                <MissionLink href="#">〉</MissionLink>
            </MissionInner>
        </MissionWrap>
    );
};
export default RollCall;

const MissionWrap = styled.section`
    background: ${COLOR_SCALE.WHITE};
    border-radius: 20px;
    padding: 20px 24px 20px 24px;
    margin: 0px auto 24px auto;
    max-width: 420px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.04);
    word-break: keep-all;
    @media (max-width: ${BREAKPOINT.SM}) {
        padding: 20px 10px 14px 10px;
        max-width: 98vw;
    }
`;
const MissionInner = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;
const Icon = styled.div`
    position: relative;
    width: 64px;
    height: 64px;
`;
const RightContent = styled.div`
    width: 80%;
    margin-left: 16px;

    & .text-first {
        margin-bottom: 10px;
        font-size: 18px;
        font-weight: 500;
        color: ${COLOR_SCALE.GRAY[400]};
    }
    & .text-second {
        font-size: 20px;
        font-weight: 500;
        color: ${COLOR_SCALE.BLACK};
    }
`;
const MissionLink = styled.a`
    font-size: 24px;
    color: ${COLOR_SCALE.GRAY[400]};
`;
