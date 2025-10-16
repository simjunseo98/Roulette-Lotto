import { Card, IconGrid, IconSection, Layout, LuckySection, LuckyTicket } from '@/styles/lottoStyle';
import ScratchSurface from '../lotto/scratchSurface';
import { LotteryCardProps } from '@/types/lottoType';

const LottoCard = ({ icons, luckyIcons, rewards, onRevealed, enabled, resetKey }: LotteryCardProps) => {
  return (
    <Card>
      <LuckyTicket>Lucky Ticket</LuckyTicket>
      <Layout>
        <LuckySection>
          <div>
            {luckyIcons.map((icon, idx) => (
              <img
                key={idx}
                src={icon.imageUrl}
                alt={`lucky-${icon.id}`}
                style={{ width: '40px', height: '40px', objectFit: 'contain' }}
              />
            ))}
          </div>
          <p>행운의 그림</p>
        </LuckySection>

        <IconGrid>
          {icons.map((icon, idx) => (
            <div key={idx}>
              <img
                src={icon.imageUrl}
                alt={`icon-${icon.id}`}
                style={{ width: '40px', height: '40px', objectFit: 'contain' }}
              />
              <IconSection>
                <span>{rewards[idx]?.label}</span>
              </IconSection>
            </div>
          ))}
        </IconGrid>
      </Layout>
      <ScratchSurface enabled={enabled} onReveal={onRevealed} resetKey={resetKey} />
    </Card>
  );
};
export default LottoCard;
