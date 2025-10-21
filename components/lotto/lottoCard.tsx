import { Card, IconGrid, IconSection, Layout, LuckySection, LuckyTicket } from '@/styles/lottoStyle';
import ScratchSurface from '../lotto/scratchSurface';
import { LotteryCardProps } from '@/types/lottoType';
import Image from 'next/image';

const LottoCard = ({ icons, luckyIcons, rewards, onRevealed, enabled, resetKey }: LotteryCardProps) => {
  return (
    <Card>
      <LuckyTicket>Lucky Ticket</LuckyTicket>
      <Layout>
        <LuckySection>
          <div>
            {luckyIcons.map((icon, idx) => (
              <Image
                key={idx}
                src={icon.imageUrl}
                alt={`lucky-${icon.id}`}
                width={40}
                height={30}
                style={{ objectFit: 'contain' }}
              />
            ))}
          </div>
          <p>행운의 그림</p>
        </LuckySection>

        <IconGrid>
          {icons.map((icon, idx) => (
            <div key={idx}>
              <Image
                className="icon-image"
                src={icon.imageUrl}
                alt={`icon-${icon.id}`}
                width={40}
                height={30}
                style={{ objectFit: 'contain' }}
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
