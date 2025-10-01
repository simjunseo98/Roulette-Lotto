import { Card, IconGrid, IconSection, Layout, LottoBtn, LuckySection, LuckyTicket } from '@/styles/lottoStyle';
import ScratchSurface from '../lotto/scratchSurface';
import { LotteryCardProps } from '@/types/lottoType';

const LottoCard = ({ icons, luckyIcon, rewards, onRevealed, enabled, onActivate, resetKey }: LotteryCardProps) => {
  return (
    <Card>
      <LuckyTicket>Lucky Ticket</LuckyTicket>
      <Layout>
        <LuckySection>
          <div>
            {luckyIcon.map((icon, idx) => (
              <span key={idx}>{icon}</span>
            ))}
          </div>
          <p>행운의 그림</p>
        </LuckySection>
        <IconGrid>
          {icons.map((icon, idx) => (
            <div key={idx}>
              {icon}
              <IconSection>
                <span>{rewards?.[idx]}</span>
              </IconSection>
            </div>
          ))}
        </IconGrid>
      </Layout>

      {/* 버튼 (활성화 전만 표시) */}
      {!enabled && <LottoBtn onClick={onActivate}>복권 긁기</LottoBtn>}
      <ScratchSurface enabled={enabled} onReveal={onRevealed} resetKey={resetKey} />
    </Card>
  );
};
export default LottoCard;
