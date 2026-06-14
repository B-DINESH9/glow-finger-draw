import { useRef, useCallback } from 'react';
import type { DrawPoint } from '../utils/canvasUtils';

export interface Stroke {
  points: DrawPoint[];
  color: string;
  size: number;
  glowIntensity: number;
  isEraser: boolean;
}

interface UseSmoothDrawingProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export const useSmoothDrawing = ({ canvasRef }: UseSmoothDrawingProps) => {
  const strokes = useRef<Stroke[]>([]);
  const currentStroke = useRef<Stroke | null>(null);

  const redrawAll = useCallback(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    // Clear entire canvas to prevent overlapping artifact caps
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    
    const allStrokes = currentStroke.current ? [...strokes.current, currentStroke.current] : strokes.current;

    for (const stroke of allStrokes) {
      if (stroke.points.length < 2) continue;

      const pts = stroke.points;
      
      const drawPath = () => {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length - 1; i++) {
          const midX = (pts[i].x + pts[i + 1].x) / 2;
          const midY = (pts[i].y + pts[i + 1].y) / 2;
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
        }
        ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
        ctx.stroke();
      };

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (stroke.isEraser) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = stroke.size * 2;
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "rgba(0,0,0,1)";
        drawPath();
      } else {
        ctx.globalCompositeOperation = "source-over";
        
        // Outer glow
        ctx.lineWidth = stroke.size * 1.5;
        ctx.shadowBlur = stroke.glowIntensity * 1.5;
        ctx.shadowColor = stroke.color;
        ctx.strokeStyle = stroke.color;
        ctx.globalAlpha = 0.5;
        drawPath();

        // Medium glow
        ctx.lineWidth = stroke.size;
        ctx.shadowBlur = stroke.glowIntensity;
        ctx.globalAlpha = 1.0;
        drawPath();

        // Inner bright core
        ctx.lineWidth = stroke.size * 0.4;
        ctx.shadowBlur = stroke.glowIntensity * 0.5;
        ctx.shadowColor = "#ffffff";
        ctx.strokeStyle = "#ffffff";
        drawPath();
      }
    }
  }, [canvasRef]);

  const clearCanvas = useCallback(() => {
    strokes.current = [];
    currentStroke.current = null;
    redrawAll();
  }, [redrawAll]);

  const addPoint = useCallback(
    (point: DrawPoint, color: string, size: number, glowIntensity: number, isEraser: boolean) => {
      if (!currentStroke.current) {
        currentStroke.current = { points: [point], color, size, glowIntensity, isEraser };
      } else {
        const lastPt = currentStroke.current.points[currentStroke.current.points.length - 1];
        const dist = Math.hypot(point.x - lastPt.x, point.y - lastPt.y);
        
        if (
          currentStroke.current.color !== color ||
          currentStroke.current.size !== size ||
          currentStroke.current.isEraser !== isEraser ||
          dist > 500
        ) {
          strokes.current.push(currentStroke.current);
          currentStroke.current = { points: [point], color, size, glowIntensity, isEraser };
        } else {
          currentStroke.current.points.push(point);
        }
      }
      
      redrawAll();
    },
    [redrawAll]
  );

  const stopDrawing = useCallback(() => {
    if (currentStroke.current) {
      strokes.current.push(currentStroke.current);
      currentStroke.current = null;
    }
  }, []);

  return { addPoint, stopDrawing, clearCanvas };
};
