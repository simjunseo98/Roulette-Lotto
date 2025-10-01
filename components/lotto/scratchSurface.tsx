import { Canvas } from '@/styles/lottoStyle';
import { ScratchSurfaceProps } from '@/types/lottoType';
import { useEffect, useRef, useState } from 'react';

const ScratchSurface = ({ enabled, onReveal, resetKey, luckySection = 0.1 }: ScratchSurfaceProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null); // 캔버스 참조
  const containerRef = useRef<HTMLDivElement | null>(null); // 컨테이너 참조
  const [size, setSize] = useState({ width: 0, height: 0 }); // 컨테이너 크기 상태
  const [isDrawing, setIsDrawing] = useState(false); // 그리기 상태

  useEffect(() => {
    if (!containerRef.current) return;

    const initCanvas = () => {
      if (!containerRef.current || !canvasRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const { width, height } = rect;
      setSize({ width, height });

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 캔버스 크기 리셋 (픽셀 버퍼 초기화)
      canvas.width = width;
      canvas.height = height;

      // 회색 덮개 채우기
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#dedddd';
      ctx.fillRect(0, 0, width, height);

      const excludeWidth = width * luckySection; // 행운의 그림 영역 비율
      ctx.clearRect(0, 0, excludeWidth, height); // 행운의 그림 영역 덮개 유지

      // 긁으면 지워지는 모드
      ctx.globalCompositeOperation = 'destination-out';
    };

    // 최초 1회 강제 초기화
    initCanvas();
    if (containerRef.current) {
      const observer = new ResizeObserver(initCanvas);
      observer.observe(containerRef.current);
      return () => observer.disconnect();
    }
  }, [resetKey]);

  // ✅ 개발(dev) 환경에서는 HMR 대응으로 추가 보강
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      // 핫리로드 후 항상 회색 레이어 보장
      if (canvasRef.current && size.width && size.height) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          ctx.globalCompositeOperation = 'source-over';
          ctx.fillStyle = '#f0f0f0';
          ctx.fillRect(0, 0, size.width, size.height);

          const excludeWidth = size.width * luckySection; // 행운의 그림 영역 비율
          ctx.clearRect(0, 0, excludeWidth, size.height); // 행운의 그림 영역 덮개 유지
          ctx.globalCompositeOperation = 'destination-out';
        }
      }
    }
  }, [size.width, size.height]);

  // 모바일에서 캔버스 긁을 때 스크롤 막기
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const opts = { passive: false } as AddEventListenerOptions;
    const preventTouchScroll = (e: TouchEvent) => {
      if (enabled) e.preventDefault();
    };

    canvas.addEventListener('touchstart', preventTouchScroll, opts);
    canvas.addEventListener('touchmove', preventTouchScroll, opts);

    return () => {
      canvas.removeEventListener('touchstart', preventTouchScroll);
      canvas.removeEventListener('touchmove', preventTouchScroll);
    };
  }, [enabled]);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (!enabled) return;
    e.preventDefault();
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (!enabled) return;
    e?.preventDefault();
    setIsDrawing(false);
    checkScratchPercent();
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : (e as React.MouseEvent).clientY - rect.top;

    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();
  };

  // 긁은 영역 비율 체크 로직
  const checkScratchPercent = () => {
    if (!canvasRef.current) return;
    if (size.width === 0 || size.height === 0) return;

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, size.width, size.height);
    let cleared = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] === 0) cleared++;
    }
    const percent = cleared / (size.width * size.height);
    if (percent > 0.8) onReveal();
  };

  return (
    <div ref={containerRef} style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        ref={canvasRef}
        width={size.width}
        height={size.height}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
      />
    </div>
  );
};
export default ScratchSurface;
