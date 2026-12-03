import type { CSSProperties } from 'react';
import { Dithering, type DitheringProps } from '@paper-design/shaders-react';
import { cn } from '../../components/ui';
import { useIsDark } from '../../lib/theme';
import { useReducedMotion } from './mocks';

/**
 * A detail in AppuBot's orange, set in ordered dither (Paper Shaders): a few hard pixels on the page, faded out at
 * their edges, so they read as texture you notice when you look, not as a backdrop. The back is clear, so the page shows
 * through; only the dots are drawn. Two uses (their masks are in `onboarding.css`):
 * - `sun`: the welcome's one orange moment, a lit ball rising behind the crew, half under the window's bottom edge
 * - `floor`: every other step's ground, a faint haze of ink dots drifting up from the bottom edge
 * With Reduce motion the pattern holds still.
 */
const PATTERN: Record<'sun' | 'floor', Pick<DitheringProps, 'shape' | 'scale' | 'speed'>> = {
  sun: { shape: 'sphere', scale: 0.62, speed: 0.12 },
  floor: { shape: 'simplex', scale: 0.5, speed: 0.08 },
};
/** the dots' colour: AppuBot's orange for the sun, the page's ink for the floor (light, dark) */
const INK: Record<keyof typeof PATTERN, [string, string]> = {
  sun: ['rgba(238, 121, 68, 0.34)', 'rgba(245, 128, 86, 0.30)'],
  floor: ['rgba(28, 28, 28, 0.075)', 'rgba(255, 255, 255, 0.07)'],
};

export function Dither({ kind, className, style }: { kind: keyof typeof PATTERN; className?: string; style?: CSSProperties }) {
  const dark = useIsDark();
  const reduced = useReducedMotion();
  const p = PATTERN[kind];
  return (
    <div aria-hidden className={cn('ob-dither pointer-events-none absolute', `ob-dither-${kind}`, className)} style={style}>
      <Dithering
        className="size-full"
        colorBack="rgba(0, 0, 0, 0)"
        colorFront={INK[kind][dark ? 1 : 0]}
        type="4x4"
        size={2}
        shape={p.shape}
        scale={p.scale}
        speed={reduced ? 0 : p.speed}
        frame={4000}
      />
    </div>
  );
}
