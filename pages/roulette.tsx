import Layout from '@/components/layout';
import Mission from '@/components/mission';
import RouletteMissionGuide from '@/components/roulette/rouletteMissionGuide';
import RollCall from '@/components/rollCall';
import RouletteContainer from '@/components/roulette/rouletteContainer';
import RouletteHeader from '@/components/roulette/rouletteHeader';
import styled from 'styled-components';

const MissionContainer = styled.div`
  padding: 30px;
`;

export default function Home() {
  return (
    <Layout>
      <RouletteHeader />
      <RouletteContainer />
      <MissionContainer>
        <RouletteMissionGuide />
        <Mission />
        <RollCall />
      </MissionContainer>
    </Layout>
  );
}
