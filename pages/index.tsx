import Layout from '@/components/layout';
import Mission from '@/components/mission';
import MissionGuide from '@/components/missionGuide';
import ResultModal from '@/components/resultModal';
import RollCall from '@/components/rollCall';
import RouletteHeader from '@/components/rouletteHeader';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import styled from 'styled-components';

// SSR 비활성화로 동적 import
const Roulette = dynamic(() => import('@/components/roulette'), { ssr: false });
const MissionContainer = styled.div`
    padding: 30px;
`;
export default function Home() {
    const [modalOpen, setModalOpen] = useState(false); //모달 상태관리
    const [result, setResult] = useState<{ index: number; label: string; segment: any } | null>(null); //결과 상태관리
    return (
        <Layout>
            <RouletteHeader />
            <Roulette
                onResult={(res) => {
                    console.log('룰렛 결과:', res.index, res.label, res.segment);
                    setResult(res);
                    setModalOpen(true);
                }}
            />
            <MissionContainer>
                <MissionGuide />
                <Mission />
                <RollCall />
            </MissionContainer>
            <ResultModal open={modalOpen} result={result ?? undefined} onClose={() => setModalOpen(false)} />
        </Layout>
    );
}
