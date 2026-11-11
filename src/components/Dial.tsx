// The city image and its brightness dial.
//
// One picture holds every lamp at full brightness. The canvas redraws it with
// a "black point": light dimmer than that is hidden. Raising the stage lowers
// the black point and widens the view a little, so dimmer streets fade in.
// Astryx has no component for this, so the canvas is hand-written.

import {useEffect, useRef, useState} from 'react';
import {Text} from '@astryxdesign/core/Text';
import {STAGES} from '../lib/stages';

type View = {frame: number; blackPoint: number};

type DialProps = {
  /** URL of the puzzle image. */
  src: string;
  /** 0 to 5. */
  stage: number;
  /** Width of the whole image on the ground, in km. */
  frameKm: number;
};

const CANVAS_SIZE = 860;
const GLIDE_MS = 2600;
/** Length of the scale bar on screen, in CSS pixels. */
const SCALE_BAR_PX = 54;
/** Night colour (the theme's page background) as red, green, blue. */
const NIGHT = [7, 11, 21] as const;

const prefersReducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function draw(canvas: HTMLCanvasElement, image: HTMLImageElement, view: View) {
  const context = canvas.getContext('2d', {willReadFrequently: true});
  if (!context) return;
  const size = image.naturalWidth * view.frame;
  const start = (image.naturalWidth - size) / 2;
  context.drawImage(image, start, start, size, size, 0, 0, canvas.width, canvas.height);

  const frame = context.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = frame.data;
  // For each brightness 0..255, how much to scale a pixel that bright.
  const gain = new Float32Array(256);
  for (let v = 1; v < 256; v++) {
    const lit = Math.min(1, Math.max(0, (v / 255 - view.blackPoint) / (1 - view.blackPoint)));
    gain[v] = (Math.pow(lit, 0.9) * 255) / v;
  }
  // Each pixel keeps its lamp colour; only its brightness passes through the dial.
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i]!, g = pixels[i + 1]!, b = pixels[i + 2]!;
    const scale = gain[Math.max(r, g, b)]!;
    pixels[i] = Math.min(255, NIGHT[0] + r * scale);
    pixels[i + 1] = Math.min(255, NIGHT[1] + g * scale);
    pixels[i + 2] = Math.min(255, NIGHT[2] + b * scale);
  }
  context.putImageData(frame, 0, 0);
}

function scaleLabel(view: View, frameKm: number, canvasWidthPx: number): string {
  const km = (view.frame * frameKm * SCALE_BAR_PX) / (canvasWidthPx || 430);
  return km < 1 ? `${Math.round(km * 10) * 100} m` : `${km.toFixed(1)} km`;
}

export function Dial({src, stage, frameKm}: DialProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  // Starts almost black, so the first stage rises out of the dark.
  const viewRef = useRef<View>({frame: STAGES[0]!.frame, blackPoint: 0.97});
  const [label, setLabel] = useState('');
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Load the picture once per puzzle.
  useEffect(() => {
    setLoaded(false);
    setFailed(false);
    const image = new Image();
    image.onload = () => {
      imageRef.current = image;
      setLoaded(true);
    };
    image.onerror = () => setFailed(true);
    image.src = src;
    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, [src]);

  // Glide to the current stage whenever it changes, or once the picture arrives.
  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    const target = STAGES[stage];
    if (!loaded || !canvas || !image || !target) return;

    const paint = () => {
      draw(canvas, image, viewRef.current);
      setLabel(scaleLabel(viewRef.current, frameKm, canvas.clientWidth));
    };
    if (prefersReducedMotion()) {
      viewRef.current = {frame: target.frame, blackPoint: target.blackPoint};
      paint();
      return;
    }

    const from = {...viewRef.current};
    let began: number | null = null;
    let request = requestAnimationFrame(function step(now) {
      if (began === null) began = now;
      const t = Math.min(1, (now - began) / GLIDE_MS);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      viewRef.current = {
        frame: from.frame + (target.frame - from.frame) * eased,
        blackPoint: from.blackPoint + (target.blackPoint - from.blackPoint) * eased,
      };
      paint();
      if (t < 1) request = requestAnimationFrame(step);
    });
    // A newer stage cancels this glide and starts from wherever it had reached.
    return () => cancelAnimationFrame(request);
  }, [stage, loaded, frameKm]);

  return (
    <figure className="ng-dial">
      <canvas
        ref={canvasRef}
        className="ng-dial-canvas"
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        role="img"
        aria-label={`Street lights of the mystery city at night, brightness stage ${stage + 1} of 6`}
      />
      {failed ? (
        <Text as="p" className="ng-dial-message" color="secondary">
          The image did not load. Check your connection and reload the page.
        </Text>
      ) : (
        <figcaption className="ng-dial-scale">
          <i aria-hidden="true" />
          <Text size="sm">{label}</Text>
        </figcaption>
      )}
    </figure>
  );
}
