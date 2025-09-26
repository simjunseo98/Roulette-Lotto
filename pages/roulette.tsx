import Layout from '@/components/layout';
import Mission from '@/components/mission';
import RouletteMissionGuide from '@/components/roulette/rouletteMissionGuide';
import ResultModal from '@/components/resultModal';
import RollCall from '@/components/rollCall';
import RouletteContainer from '@/components/roulette/rouletteContainer';
import RouletteHeader from '@/components/roulette/rouletteHeader';
import { supabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import styled from 'styled-components';

const MissionContainer = styled.div`
  padding: 30px;
`;

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false); //모달 상태관리
  const [result, setResult] = useState<{ index: number; label: string; segment: any } | null>(null); //결과 상태관리
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // 현재 세션 불러오기 및 토큰 추출
    supabase.auth.getSession().then(({ data }) => {
      const session = data.session;
      if (session?.access_token) {
        setToken(session.access_token);
      } else {
        setToken(null);
      }
    });
  }, []);

  return (
    <Layout>
      <RouletteHeader />
      <RouletteContainer />
      <MissionContainer>
        <RouletteMissionGuide />
        <Mission />
        <RollCall />
      </MissionContainer>
      <ResultModal open={modalOpen} result={result ?? undefined} onClose={() => setModalOpen(false)} />
    </Layout>
  );
}
