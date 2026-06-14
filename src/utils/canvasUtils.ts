export interface DrawPoint {
  x: number;
  y: number;
}

export const drawSmoothCurve = (
  ctx: CanvasRenderingContext2D,
  points: DrawPoint[],
  color: string,
  size: number,
  glowIntensity: number,
  isEraser: boolean = false
) => {
  if (points.length < 2) return;

  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  
  if (isEraser) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = size * 2;
    ctx.shadowBlur = 0;
  } else {
    ctx.globalCompositeOperation = "source-over";
    ctx.lineWidth = size;
    ctx.shadowBlur = glowIntensity;
    ctx.shadowColor = color;
    ctx.strokeStyle = color;
  }

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  for (let i = 1; i < points.length - 1; i++) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
  }
  
  const lastPoint = points[points.length - 1];
  const prevPoint = points[points.length - 2];
  if (points.length > 2) {
      ctx.quadraticCurveTo(prevPoint.x, prevPoint.y, lastPoint.x, lastPoint.y);
  } else {
      ctx.lineTo(lastPoint.x, lastPoint.y);
  }

  ctx.stroke();
  
  if (!isEraser) {
    // Add inner bright stroke for extra glow feel
    ctx.lineWidth = size * 0.4;
    ctx.shadowBlur = glowIntensity * 0.5;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
  }
};
