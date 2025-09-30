import { Card, IconGrid, Layout, LuckySection } from '@/styles/lottoStyle';
import ScratchSurface from '../lotto/scratchSurface';
import { LotteryCardProps } from '@/types/lottoType';

const LottoCard = ({ icons, luckyIcon, rewards, onRevealed, enabled, onActivate, resetKey }: LotteryCardProps) => {
  return (
    <Card>
      <Layout>
        <LuckySection>
          <div style={{ fontSize: '3rem' }}>{luckyIcon}</div>
          <div style={{ fontSize: '1.2rem', color: '#666', marginTop: '8px' }}>행운의 그림</div>
        </LuckySection>
        <IconGrid>
          {icons.map((icon, idx) => (
            <div key={idx}>
              {icon}
              <span style={{ marginTop: '15px', fontSize: '1.5rem', color: '#444' }}>{rewards?.[idx]}</span>
            </div>
          ))}
        </IconGrid>
      </Layout>

      {/* 버튼 (활성화 전만 표시) */}
      {!enabled && (
        <button
          style={{
            position: 'absolute',
            left: '50%',
            zIndex: 10,
            padding: '15px 24px',
            borderRadius: '8px',
            background: '#2a632c',
            color: '#fff',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
          onClick={onActivate}
        >
          복권 긁기
        </button>
      )}
      <ScratchSurface enabled={enabled} onReveal={onRevealed} resetKey={resetKey} />
    </Card>
  );
};
export default LottoCard;
