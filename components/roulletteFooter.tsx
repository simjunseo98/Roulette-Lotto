import styled from 'styled-components';
import BREAKPOINT from '@/constants/breakPoint';
import { COLOR_SCALE } from '@/constants/color';

const RouletteFooter = () => {
    return (
        <FooterWrap>
            <FooterInner>
                <BtnSection>
                    <h2 className="footer-notice-title">SNS 공유하기</h2>
                    <ShareRow>
                        <ShareBtn aria-label="카카오톡 공유">
                            <span className="footer-share-label">TALK</span>
                        </ShareBtn>
                        <ShareBtn aria-label="URL 복사">
                            <span className="footer-share-label">URL</span>
                        </ShareBtn>
                    </ShareRow>
                </BtnSection>
                <ListSection>
                    <h3 className="footer-notice-title">유의사항</h3>
                    <NoticeList>
                        <NoticeItem>
                            <p className="footer-notice-sub">
                                OK캐쉬백 포인트 적립은 실시간이 아니며, 적립 완료 안내 팝업이 뜨더라도 실제 적립까지
                                시간이 소요될 수 있음
                            </p>
                        </NoticeItem>
                        <NoticeItem>
                            <span className="footer-notice-sub">
                                비정상적/불법적인 방법으로 이벤트 참여시 혜택 불가
                            </span>
                        </NoticeItem>
                        <NoticeItem>
                            <span className="footer-notice-sub">
                                본 이벤트는 당사 사정에 따라 별도 고지 없이 변경 또는 중단될 수 있음
                            </span>
                        </NoticeItem>
                        <NoticeItem>
                            <span className="footer-notice-sub">
                                광고 추적 동의 상태의 휴대폰만 광고 노출 및 참여 가능
                            </span>
                        </NoticeItem>
                    </NoticeList>
                </ListSection>
            </FooterInner>
        </FooterWrap>
    );
};

export default RouletteFooter;

const FooterWrap = styled.footer`
    width: 100%;
    max-width: 730px;
    padding: 32px 0 24px 0;
    background: ${COLOR_SCALE.WHITE};
    border-radius: 24px;
    display: flex;
    flex-direction: column;
    gap: 32px;
    margin: 0 auto;

    @media (max-width: ${BREAKPOINT.SM}) {
        max-width: 98vw;
        padding: 20px 0 16px 0;
        gap: 20px;
    }
`;

const FooterInner = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 32px;
    @media (max-width: ${BREAKPOINT.SM}) {
        max-width: 98vw;
        gap: 20px;
    }
`;
const BtnSection = styled.section`
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    & .footer-notice-title {
        font-size: 2.3rem;
        font-weight: 700;
        color: ${COLOR_SCALE.GRAY[700]};
        margin: 20px;
    }
`;
const ListSection = styled.section`
    width: 100%;
    & .footer-notice-title {
        font-size: 2.3rem;
        font-weight: 700;
        color: ${COLOR_SCALE.GRAY[700]};
        margin: 20px;
    }
`;

const ShareRow = styled.div`
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 16px;
`;

const ShareBtn = styled.button`
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: ${COLOR_SCALE.GRAY[500]};
    color: ${COLOR_SCALE.WHITE};
    font-size: 1.1rem;
    font-weight: 700;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
        background: ${COLOR_SCALE.GRAY[700]};
    }
`;

const NoticeList = styled.ul`
    list-style: disc;
    padding-left: 22px;
    color: ${COLOR_SCALE.GRAY[600]};
    font-size: 1rem;
    line-height: 1.7;
    margin: 0;
    padding: 0px 30px 0 30px;
    width: 100%;
    text-align: left;
`;

const NoticeItem = styled.li`
    margin-bottom: 4px;
    list-style-type: disc;
    color: ${COLOR_SCALE.GRAY[400]};
    & .footer-notice-sub {
        word-break: keep-all;
        font-size: 1.5rem;
        line-height: 1.5;
    }
`;
