import React from 'react';
import portrait from '../assets/portrait-source.webp';

const CROP = { x: 220, y: 300, width: 960, height: 954 };

// Hand-traced silhouette of the uploaded photograph. Pixels outside it
// never enter the canvas; no synthetic or AI-modified face is used.
const SILHOUETTE = [
  [512, 352], [586, 351], [664, 366], [727, 398],
  [767, 438], [800, 496], [808, 559], [798, 635],
  [784, 715], [785, 785], [849, 789], [921, 812],
  [976, 864], [1034, 947], [1083, 1032], [1130, 1144],
  [1180, 1254], [284, 1254], [307, 1140], [349, 1062],
  [439, 960], [411, 895], [374, 810], [344, 729],
  [302, 660], [284, 583], [299, 522], [335, 460],
  [392, 409], [447, 370],
];

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function random(seed) {
  const n = Math.sin(seed * 127.1 + 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function samplePortrait(image, cols, rows) {
  const buffer = document.createElement('canvas');
  buffer.width = cols;
  buffer.height = rows;
  const context = buffer.getContext('2d', { willReadFrequently: true });
  if (!context) return null;

  context.clearRect(0, 0, cols, rows);
  context.save();
  context.beginPath();
  SILHOUETTE.forEach(([x, y], i) => {
    const sx = ((x - CROP.x) / CROP.width) * cols;
    const sy = ((y - CROP.y) / CROP.height) * rows;
    if (i === 0) context.moveTo(sx, sy);
    else context.lineTo(sx, sy);
  });
  context.closePath();
  context.clip();
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  context.drawImage(
    image,
    CROP.x, CROP.y, CROP.width, CROP.height,
    0, 0, cols, rows,
  );
  context.restore();

  const colors = context.getImageData(0, 0, cols, rows).data;
  const pixels = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const i = (row * cols + col) * 4;
      if (colors[i + 3] < 120) continue;
      const seed = row * 131 + col * 317;
      pixels.push({
        x: col, y: row,
        r: colors[i], g: colors[i + 1], b: colors[i + 2],
        scatterX: (random(seed + 1) - 0.5) * 215,
        scatterY: (random(seed + 7) - 0.7) * 185,
        delay: random(seed + 27) * 0.23,
      });
    }
  }
  return pixels;
}

export default function PixelPortrait() {
  const canvasRef = React.useRef(null);
  const portraitRef = React.useRef(null);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = portraitRef.current;
    const hero = document.getElementById('top');
    if (!canvas || !wrapper || !hero) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let disposed = false;
    let frame = 0;
    let pixels = [];
    let cols = 0;
    let rows = 0;
    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const image = new Image();
    image.decoding = 'async';

    function draw() {
      frame = 0;
      if (!pixels.length || disposed) return;

      const bounds = canvas.getBoundingClientRect();
      const width = Math.max(1, bounds.width);
      const height = Math.max(1, bounds.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.round(width * dpr);
      const nextHeight = Math.round(height * dpr);
      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const traveled = Math.max(0, -hero.getBoundingClientRect().top - 36);
      const distance = Math.min(540, Math.max(280, window.innerHeight * 0.65));
      const progress = reducedMotion ? 0 : clamp(traveled / distance);
      const motion = progress * progress * (3 - 2 * progress);
      const stepX = width / cols;
      const stepY = height / rows;

      // Every square is one actual sampled pixel from the original photo.
      for (const pixel of pixels) {
        const local = clamp((motion - pixel.delay) / (1 - pixel.delay));
        const alpha = Math.pow(1 - local, 1.35);
        if (alpha <= 0.012) continue;
        const dx = (pixel.scatterX * local * (0.25 + 0.75 * local)) * (width / 500);
        const dy = pixel.scatterY * local * (height / 590);
        const square = 1 - local * 0.5;
        ctx.fillStyle = 'rgba(' + pixel.r + ',' + pixel.g + ',' + pixel.b + ',' + alpha.toFixed(3) + ')';
        ctx.fillRect(
          pixel.x * stepX + dx,
          pixel.y * stepY + dy,
          stepX * square + 0.2,
          stepY * square + 0.2,
        );
      }
      wrapper.style.setProperty('--portrait-progress', progress.toFixed(3));
    }

    function requestDraw() {
      if (!frame && !disposed) frame = window.requestAnimationFrame(draw);
    }

    function handleMotion(event) {
      reducedMotion = event.matches;
      requestDraw();
    }

    function handleLoad() {
      if (disposed) return;
      cols = window.innerWidth <= 700 ? 72 : 100;
      rows = window.innerWidth <= 700 ? 91 : 127;
      pixels = samplePortrait(image, cols, rows) || [];
      if (pixels.length) {
        requestDraw();
        setReady(true);
      }
    }

    image.onload = handleLoad;
    image.src = portrait;
    if (image.complete && image.naturalWidth) handleLoad();

    const resizeObserver = new ResizeObserver(() => {
      if (image.complete && image.naturalWidth) handleLoad();
      requestDraw();
    });
    resizeObserver.observe(canvas);
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    media.addEventListener?.('change', handleMotion);
    window.addEventListener('scroll', requestDraw, { passive: true });
    window.addEventListener('resize', requestDraw, { passive: true });
    return () => {
      disposed = true;
      if (frame) window.cancelAnimationFrame(frame);
      image.onload = null;
      resizeObserver.disconnect();
      media.removeEventListener?.('change', handleMotion);
      window.removeEventListener('scroll', requestDraw);
      window.removeEventListener('resize', requestDraw);
    };
  }, []);

  return (
    <div className={'pixel-portrait' + (ready ? ' is-ready' : '')} ref={portraitRef}>
      <div className="pixel-portrait-topline">
        <span>DEV / 001</span>
        <span>ORIGINAL PHOTO · PIXEL MAPPED</span>
      </div>
      <div className="pixel-portrait-art" role="img" aria-label="Pixel-mosaic portrait of Dev Pratap Singh, dissolving into individual pixels while scrolling">
        <img className="pixel-portrait-fallback" src={portrait} alt="" aria-hidden="true" />
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="pixel-portrait-crosshair crosshair-tl" />
        <div className="pixel-portrait-crosshair crosshair-br" />
      </div>
      <div className="pixel-portrait-bottomline">
        <span><i /> IDENTITY / NOT GENERATIVE</span>
        <span>SCROLL TO DECONSTRUCT ↓</span>
      </div>
    </div>
  );
}
