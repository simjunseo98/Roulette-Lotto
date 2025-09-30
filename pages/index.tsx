import { supabase } from '@/lib/supabase';
import { ButtonGroup, Container, NavButton, Title } from '@/styles/randingStyle';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Home() {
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
    <Container>
      <Title>🎮 게임 선택 🎮</Title>
      <ButtonGroup>
        <Link href="/roulette" passHref legacyBehavior>
          <NavButton>룰렛 돌리기</NavButton>
        </Link>
        <Link href="/lotto" passHref legacyBehavior>
          <NavButton>복권 긁기</NavButton>
        </Link>
      </ButtonGroup>
    </Container>
  );
}
