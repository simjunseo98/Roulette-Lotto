// canvas-confetti SSR 환경 대응 처리
type ConfettiFn = (opts?: any) => void;

let confettiInstance: ConfettiFn | null = null;

export async function fireConfetti(opts: any = {}) {
  if (typeof window === 'undefined') return;

  if (!confettiInstance) {
    const mod = await import('canvas-confetti');
    confettiInstance = mod.default.create(undefined, {
      resize: true,
      useWorker: true,
    });
  }

  confettiInstance!({
    particleCount: 120,
    spread: 70,
    scalar: 0.9,
    disableForReducedMotion: true,
    origin: { y: 0.9 },
    ...opts,
  });
}

export async function fireRainConfetti({
  duration = 1600, // 비 내리는 시간(ms)
  interval = 90, // 생성 간격(ms)
  particle = 20, // 한 번에 떨어지는 개수
  scalar = 0.55, // 조각 크기
  colors,
  wind = 0.4, // 바람 효과
}: {
  duration?: number;
  interval?: number;
  particle?: number;
  scalar?: number;
  colors?: string[];
  wind?: number;
} = {}) {
  if (typeof window === 'undefined') return;

  if (!confettiInstance) {
    const mod = await import('canvas-confetti');
    confettiInstance = mod.default.create(undefined, {
      resize: true,
      useWorker: true,
    });
  }
  const c = confettiInstance;
  if (!c) return;

  const end = Date.now() + duration;

  const frame = () => {
    c({
      particleCount: particle,
      angle: 90, // ↓ 아래로
      spread: 10, // 거의 수직
      origin: { x: Math.random(), y: 0 }, // 화면 상단 임의 위치에서
      startVelocity: 0, // 초기 속도 없이
      gravity: 1.95, // 중력 세게 → 비 느낌
      ticks: 150, // 오래 떨어지게
      scalar,
      shapes: ['square'], // 비 느낌(사각형)
      colors,
      wind,
      drift: 0, // 좌우 표류 최소
      disableForReducedMotion: true,
    });
    if (Date.now() < end) setTimeout(frame, interval);
  };

  frame();
}
