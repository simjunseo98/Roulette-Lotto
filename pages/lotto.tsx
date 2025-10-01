import Layout from '@/components/layout';
import LottoHeader from '@/components/lotto/lottoHeader';
import Mission from '@/components/mission';
import RollCall from '@/components/rollCall';
import styled from 'styled-components';
import LottoMissionGuide from '@/components/lotto/lottoMissionGuide';
import LottoContainer from '@/components/lotto/lottoContainer';

const MissionContainer = styled.div`
  padding: 30px;
`;

export default function Lotto() {
  return (
    <Layout>
      <LottoHeader />
      <LottoContainer />
      <MissionContainer>
        <LottoMissionGuide />
        <Mission />
        <RollCall />
      </MissionContainer>
    </Layout>
  );
}
