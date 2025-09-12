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
