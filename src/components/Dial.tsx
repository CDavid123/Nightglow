// The city image and its brightness dial.
//
// One picture holds every lamp at full brightness. The canvas redraws it with
// a "black point": light dimmer than that is hidden. Raising the stage lowers
// the black point and widens the view a little, so dimmer streets fade in.
// Astryx has no component for this, so the canvas is hand-written.

import {useEffect, useRef, useState, type PointerEvent} from 'react';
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
  /** True once the game is over and every light is on. */
  isFinished: boolean;
  /** True on the title screen: only the very brightest lights show. */
  isWaiting: boolean;
  /** True when the player has turned motion off in the settings. */
  isStill: boolean;
  /** True for the white-only, stronger-contrast lights from the settings. */
  isStrongContrast: boolean;
  /** After the game the player sets the brightness directly: 0 shows everything, 1 nothing. */
  blackPoint?: number;
  /** Labelled map of the same frame, shown over the lights when isMapShown. */
  mapSrc?: string;
  isMapShown: boolean;
};

const CANVAS_SIZE = 860;
const GLIDE_MS = 2600;
/** Length of the scale bar on screen, in CSS pixels. */
const SCALE_BAR_PX = 54;
/** The view behind the title screen: stage 1's frame, almost dark. */
const WAITING: View = {frame: STAGES[0]!.frame, blackPoint: 0.86};
/** How many lamps twinkle at once, and how often they are redrawn. */
const SHIMMER_LAMPS = 140;
const SHIMMER_INTERVAL_MS = 80;
/** Night colour (the theme's page background) as red, green, blue. */
const NIGHT = [7, 11, 21] as const;

const prefersReducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function draw(canvas: HTMLCanvasElement, image: HTMLImageElement, view: View, isStrongContrast: boolean) {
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
    gain[v] = (Math.pow(lit, isStrongContrast ? 0.6 : 0.9) * 255) / v;
  }
  // Each pixel keeps its lamp colour; only its brightness passes through the dial.
  for (let i = 0; i < pixels.length; i += 4) {
    let r = pixels[i]!, g = pixels[i + 1]!, b = pixels[i + 2]!;
    const brightest = Math.max(r, g, b);
    const scale = gain[brightest]!;
    // Strong contrast drops the lamp colours: every light is white.
    if (isStrongContrast) r = g = b = brightest;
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

export function Dial({src, stage, frameKm, isFinished, isWaiting, isStill, isStrongContrast, blackPoint, mapSrc, isMapShown}: DialProps) {
  const still = isStill || prefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shimmerRef = useRef<HTMLCanvasElement>(null);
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
    const target = isWaiting ? WAITING : blackPoint !== undefined ? {frame: 1, blackPoint} : STAGES[stage];
    if (!loaded || !canvas || !image || !target) return;

    const paint = () => {
      draw(canvas, image, viewRef.current, isStrongContrast);
      setLabel(scaleLabel(viewRef.current, frameKm, canvas.clientWidth));
    };
    // The brightness slider is followed at once; a glide would lag behind the thumb.
    if (still || blackPoint !== undefined) {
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
  }, [stage, loaded, frameKm, isWaiting, still, isStrongContrast, blackPoint]);

  // Shimmer: once a stage has settled, a few lit lamps slowly brighten and
  // fade on a second canvas laid over the first. Skipped under reduced motion.
  useEffect(() => {
    const canvas = canvasRef.current;
    const overlay = shimmerRef.current;
    const context = overlay?.getContext('2d');
    if (!loaded || isWaiting || isMapShown || !canvas || !overlay || !context || still) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      const pixels = canvas.getContext('2d', {willReadFrequently: true})?.getImageData(0, 0, canvas.width, canvas.height).data;
      if (!pixels) return;
      // Try random spots and keep the ones that land on a bright lamp.
      const lamps: {x: number; y: number; phase: number; speed: number}[] = [];
      for (let tries = 0; lamps.length < SHIMMER_LAMPS && tries < 40000; tries++) {
        const x = Math.floor(Math.random() * canvas.width);
        const y = Math.floor(Math.random() * canvas.height);
        if (pixels[(y * canvas.width + x) * 4]! > 150) {
          lamps.push({x, y, phase: Math.random() * Math.PI * 2, speed: 0.4 + Math.random()});
        }
      }
      context.fillStyle = 'rgb(255, 243, 214)';
      timer = setInterval(() => {
        const seconds = performance.now() / 1000;
        context.clearRect(0, 0, overlay.width, overlay.height);
        for (const lamp of lamps) {
          context.globalAlpha = 0.55 * Math.max(0, Math.sin(seconds * lamp.speed + lamp.phase));
          context.fillRect(lamp.x - 1, lamp.y - 1, 3, 3);
        }
      }, SHIMMER_INTERVAL_MS);
    }, blackPoint === undefined ? GLIDE_MS + 300 : 400);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
      context.clearRect(0, 0, overlay.width, overlay.height);
    };
  }, [stage, loaded, isWaiting, isMapShown, still, isStrongContrast, blackPoint]);

  // The image shifts a few pixels against the pointer, which gives it depth.
  // The position is handed to CSS as two numbers from -0.5 to 0.5.
  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (still) return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--tilt-x', String((event.clientX - box.left) / box.width - 0.5));
    event.currentTarget.style.setProperty('--tilt-y', String((event.clientY - box.top) / box.height - 0.5));
  };
  const level = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
  };

  return (
    <figure className="ng-dial" onPointerMove={tilt} onPointerLeave={level}>
      <canvas
        ref={canvasRef}
        className="ng-dial-canvas"
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        role="img"
        aria-label={`Street lights of the mystery city at night, brightness stage ${stage + 1} of 6`}
      />
      {mapSrc && (
        <img
          className={isMapShown ? 'ng-dial-canvas ng-dial-map ng-dial-map-shown' : 'ng-dial-canvas ng-dial-map'}
          src={mapSrc}
          alt={isMapShown ? 'Labelled map of the same area' : ''}
        />
      )}
      <canvas ref={shimmerRef} className="ng-dial-canvas ng-dial-shimmer" width={CANVAS_SIZE} height={CANVAS_SIZE} aria-hidden="true" />
      {failed ? (
        <Text as="p" className="ng-dial-message" color="secondary">
          The image did not load. Check your connection and reload the page.
        </Text>
      ) : isWaiting ? null : (
        <figcaption className="ng-dial-scale">
          <i aria-hidden="true" />
          <Text size="sm">{label}</Text>
          <Text size="sm" className="ng-dial-stage">
            {isFinished ? 'All lights on' : `Stage ${stage + 1} of ${STAGES.length}`}
          </Text>
        </figcaption>
      )}
    </figure>
  );
}
