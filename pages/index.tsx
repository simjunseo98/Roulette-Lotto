import { ButtonGroup, Container, NavButton, Title } from '@/styles/randingStyle';
import Link from 'next/link';

export default function Home() {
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
