import styled from 'styled-components';
import { COLOR_SCALE } from '@/constants/color';
import BREAKPOINT from '@/constants/breakPoint';

const MissionGuide = () => (
    <GuideWrap>
        <GuideTitle>참여 방법</GuideTitle>
        <GuideDesc>아래를 참고하여 미션을 완료하세요!</GuideDesc>
        <StepList>
            <StepItem>
                <StepCircle>1</StepCircle>
                룰렛 판을 클릭해 룰렛을 돌리고
            </StepItem>
            <StepItem>
                <StepCircle>2</StepCircle>
                팝업에서 최종 결과 확인하기
            </StepItem>
            <StepItem>
                <StepCircle>3</StepCircle>
                <p>1일 1회 참여 가능하며 당첨 포인트는 실시간으로 적립돼요!</p>
            </StepItem>
        </StepList>
        <GuideNotice>
            서비스 이용 시 모바일 데이터 사용으로 별도의 통신 데이터 요금이 과금될 수 있으니 주의하시기 바랍니다.
        </GuideNotice>
    </GuideWrap>
);

export default MissionGuide;
const GuideWrap = styled.section`
    background: ${COLOR_SCALE.WHITE};
    border-radius: 20px;
    padding: 32px 24px 20px 24px;
    margin: 30px auto 24px auto;
    max-width: 420px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.04);
    word-break: keep-all;
    @media (max-width: ${BREAKPOINT.SM}) {
        padding: 20px 10px 14px 10px;
        max-width: 98vw;
    }
`;

const GuideTitle = styled.h2`
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 10px;
    color: ${COLOR_SCALE.BLACK};
`;

const GuideDesc = styled.p`
    font-size: 1.05rem;
    font-weight: 500;
    margin-bottom: 24px;
    color: ${COLOR_SCALE.GRAY[800]};
`;

const StepList = styled.ol`
    list-style: none;
    padding: 0;
    margin: 0 0 10px 0;
`;

const StepItem = styled.li`
    display: flex;
    align-items: center;
    margin-bottom: 12px;
    font-size: 1.08rem;
    font-weight: 600;
    color: ${COLOR_SCALE.GRAY[900]};
`;

const StepCircle = styled.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    min-width: 32px;
    border-radius: 50%;
    background: #ffdbe1;
    color: #ff5a7a;
    font-size: 1.1rem;
    font-weight: 700;
    margin-right: 12px;
    margin-top: 1px;
`;

const GuideNotice = styled.p`
    font-size: 0.93rem;
    color: ${COLOR_SCALE.GRAY[400]};
    margin: 12px 0 0 0;
    line-height: 1.5;
    display: flex;
    align-items: center;
    &::before {
        content: '✓';
        color: ${COLOR_SCALE.GRAY[300]};
        font-size: 1.1em;
        margin-right: 6px;
    }
`;
