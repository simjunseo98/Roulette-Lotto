import Layout from '@/components/layout';
import RouletteHeader from '@/components/rouletteHeader';
import dynamic from 'next/dynamic';

// SSR 비활성화로 동적 import
const Roulette = dynamic(() => import('@/components/roulette'), { ssr: false });

export default function Home() {
    return (
        <Layout>
            <RouletteHeader />
            <Roulette />
        </Layout>
    );
}
