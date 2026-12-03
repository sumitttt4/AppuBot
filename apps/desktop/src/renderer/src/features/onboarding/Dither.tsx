import type { CSSProperties } from 'react';
import { Dithering, type DitheringProps } from '@paper-design/shaders-react';
import { cn } from '../../components/ui';
import { useIsDark } from '../../lib/theme';
import { useReducedMotion } from './mocks';

/**
 * A detail in AppuBot's orange, set in ordered dither (Paper Shaders): a few hard pixels on the page, faded out at
 * their edges, so they read as texture you notice when you look, not as a backdrop. The back is clear, so the page shows
 * through; only the orange dots are drawn. One use, on the welcome: a lit ball rising behind the crew, half of it
 * under the window's bottom edge (its mask and rise are in `onboarding.css`).
 * With Reduce motion the pattern holds still.
 */
const PATTERN: Record<'sun', Pick<DitheringProps, 'shape' | 'scale' | 'speed'>> = {
  sun: { shape: 'sphere', scale: 0.62, speed: 0.12 },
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
        colorFront={dark ? 'rgba(245, 128, 86, 0.30)' : 'rgba(238, 121, 68, 0.34)'}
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
