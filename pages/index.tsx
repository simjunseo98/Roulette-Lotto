import Layout from '@/components/layout';
import Mission from '@/components/mission';
import MissionGuide from '@/components/missionGuide';
import ResultModal from '@/components/resultModal';
import RollCall from '@/components/rollCall';
import RouletteContainer from '@/components/roulette/rouletteContainer';
import RouletteHeader from '@/components/rouletteHeader';
import { createClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import styled from 'styled-components';

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
const MissionContainer = styled.div`
  padding: 30px;
`;

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false); //모달 상태관리
  const [result, setResult] = useState<{ index: number; label: string; segment: any } | null>(null); //결과 상태관리
  const [session, setSession] = useState<any>(null);
  useEffect(() => {
    // 현재 세션 불러오기
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    // 세션 변경 감지
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // ✅ 세션 없을 때
  if (!session) {
    return <div style={{ padding: '5rem' }}>로그인이 필요합니다.</div>;
  }

  // ✅ 세션이 있으면 토큰 꺼내기
  const token = session?.access_token;

  return (
    <Layout>
      <RouletteHeader />
      <RouletteContainer />
      <MissionContainer>
        <MissionGuide />
        <Mission />
        <RollCall />
      </MissionContainer>
      <ResultModal open={modalOpen} result={result ?? undefined} onClose={() => setModalOpen(false)} />
    </Layout>
  );
}
