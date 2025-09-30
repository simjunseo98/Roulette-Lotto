import { Card, IconGrid } from '@/styles/lottoStyle';
import ScratchSurface from '../lotto/scratchSurface';
import { LotteryCardProps } from '@/types/lottoType';

const LottoCard = ({ icons, onRevealed, enabled, onActivate, resetKey }: LotteryCardProps) => {
  return (
    <Card>
      <IconGrid>
        {icons.map((icon, idx) => (
          <div key={idx}>{icon}</div>
        ))}
      </IconGrid>
      {/* 버튼 (활성화 전만 표시) */}
      {!enabled && (
        <button
          style={{
            position: 'absolute',
            zIndex: 10,
            padding: '10px 20px',
            borderRadius: '8px',
            background: '#4A90E2',
            color: '#fff',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
          onClick={onActivate}
        >
          복권 긁기
        </button>
      )}
      <ScratchSurface width={440} height={210} enabled={enabled} onReveal={onRevealed} resetKey={resetKey} />
    </Card>
  );
};
export default LottoCard;
