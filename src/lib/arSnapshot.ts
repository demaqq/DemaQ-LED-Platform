interface SnapshotInput {
  /** On-screen boxes of the preview frame and of the LED wall inside it. */
  stage: DOMRect;
  wall: DOMRect;
  source: HTMLImageElement | HTMLVideoElement;
  circular: boolean;
  contentType: 'worship' | 'commercial' | 'cyberpunk' | 'control_room';
  title: string;
  caption: string;
}

const PALETTES: Record<SnapshotInput['contentType'], [string, string, string]> = {
  worship: ['#16134b', '#422166', '#ec6b52'],
  commercial: ['#071b3b', '#087eaa', '#a5f3fc'],
  cyberpunk: ['#09051b', '#291052', '#ec4899'],
  control_room: ['#06111c', '#092b3c', '#050914']
};

const OUTPUT_WIDTH = 1600;

/** Draws the preview (room or camera picture, LED wall and its size) and returns it as a PNG. Tilt is not drawn. */
export function drawArSnapshot({ stage, wall, source, circular, contentType, title, caption }: SnapshotInput): Promise<Blob> {
  const scale = OUTPUT_WIDTH / stage.width;
  const canvas = document.createElement('canvas');
  canvas.width = OUTPUT_WIDTH;
  canvas.height = Math.round(stage.height * scale);
  const ctx = canvas.getContext('2d');
  const sourceW = source instanceof HTMLVideoElement ? source.videoWidth : source.naturalWidth;
  const sourceH = source instanceof HTMLVideoElement ? source.videoHeight : source.naturalHeight;
  if (!ctx || !sourceW || !sourceH) return Promise.reject(new Error('The picture is not ready'));

  // Same crop as CSS object-fit: cover.
  const cover = Math.max(canvas.width / sourceW, canvas.height / sourceH);
  ctx.drawImage(source, (canvas.width - sourceW * cover) / 2, (canvas.height - sourceH * cover) / 2, sourceW * cover, sourceH * cover);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const x = (wall.left - stage.left) * scale;
  const y = (wall.top - stage.top) * scale;
  const w = wall.width * scale;
  const h = wall.height * scale;
  ctx.save();
  ctx.beginPath();
  if (circular) ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
  else ctx.rect(x, y, w, h);
  const gradient = ctx.createLinearGradient(x, y, x, y + h);
  PALETTES[contentType].forEach((colour, i) => gradient.addColorStop(i / 2, colour));
  ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
  ctx.shadowBlur = 40;
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#a5f3fc';
  ctx.stroke();
  ctx.clip();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  const size = Math.max(16, Math.min(w / 14, h / 5));
  ctx.font = `800 ${size}px sans-serif`;
  ctx.fillText(title, x + w / 2, y + h / 2, w * 0.92);
  ctx.font = `600 ${size * 0.6}px sans-serif`;
  ctx.fillText(caption, x + w / 2, y + h / 2 + size, w * 0.92);
  ctx.restore();

  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 26px sans-serif';
  ctx.fillText(`DemaQ · ${caption}`, canvas.width - 24, canvas.height - 24);

  return new Promise((resolve, reject) =>
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('The browser could not create the picture'))), 'image/png'));
}
