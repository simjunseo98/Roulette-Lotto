import Layout from '@/components/layout';
import ResultModal from '@/components/resultModal';
import RouletteHeader from '@/components/rouletteHeader';
import dynamic from 'next/dynamic';
import { useState } from 'react';

// SSR 비활성화로 동적 import
const Roulette = dynamic(() => import('@/components/roulette'), { ssr: false });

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
            <ResultModal open={modalOpen} result={result ?? undefined} onClose={() => setModalOpen(false)} />
        </Layout>
    );
}
