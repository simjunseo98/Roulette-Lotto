import { Canvas } from '@/styles/lottoStyle';
import { ScratchSurfaceProps } from '@/types/lottoType';
import { useEffect, useRef, useState } from 'react';

const ScratchSurface = ({ width, height, enabled, onReveal, resetKey }: ScratchSurfaceProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 초기 스크래치 레이어 (회색)
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#B0B0B0';
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'destination-out'; // 지우개 모드
  }, [width, height, resetKey]);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (!enabled) return; // enabled가 false면 그리지 않음
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    if (!enabled) return; // enabled가 false면 그리지 않음
    setIsDrawing(false);
    checkScratchPercent();
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : (e as React.MouseEvent).clientY - rect.top;

    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();
  };

  const checkScratchPercent = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] === 0) cleared++;
    }
    const percent = cleared / (canvas.width * canvas.height);
    if (percent > 0.6) onReveal();
  };

  return (
    <Canvas
      ref={canvasRef}
      width={width}
      height={height}
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
      onTouchStart={startDrawing}
      onTouchMove={draw}
      onTouchEnd={stopDrawing}
    />
  );
};
export default ScratchSurface;
