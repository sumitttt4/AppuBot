import type { CSSProperties } from 'react';
import { MeshGradient } from '@paper-design/shaders-react';
import { cn } from '../../components/ui';
import { useIsDark } from '../../lib/theme';
import { useReducedMotion } from './mocks';

/**
 * AppuBot's orange as light: a slow mesh gradient (Paper Shaders) with a little paper grain, faded out at its edges
 * into the page so it reads as a glow behind the words, never as a picture with a border. Its colours are the brand's
 * accent and the warm tints around it, one set for light and one for dark. It shows most as a screen opens, then
 * settles to a trace you notice only if you look; dark mode keeps it fainter still. A gradient this soft needs few pixels, so
 * it draws at a low resolution and the browser scales it up. With Reduce motion it holds still on one frame.
 */
// the page's own colour is one of them, so the light comes in patches rather than as one sheet
const LIGHT = ['#ee7944', '#ffffff', '#ffc9a3', '#ffffff', '#f7a06f'];
const DARK = ['#e8744a', '#121212', '#9c4422', '#121212', '#c9663f'];

export function Aura({ className, style, strength = 1 }: {
  className?: string;
  style?: CSSProperties;
  /** how strongly it shows, 0 to 1 */
  strength?: number;
}) {
  const dark = useIsDark();
  const reduced = useReducedMotion();
  return (
    <div
      aria-hidden
      className={cn('ob-aura pointer-events-none absolute', className)}
      style={{
        ...style,
        // it comes up as the screen opens, then settles back to a trace: a detail, not a backdrop
        '--peak': (dark ? 0.24 : 0.42) * strength,
        '--rest': (dark ? 0.1 : 0.2) * strength,
      } as CSSProperties}
    >
      <MeshGradient
        className="size-full"
        colors={dark ? DARK : LIGHT}
        distortion={0.85}
        swirl={0.35}
        grainMixer={0.18}
        grainOverlay={dark ? 0.03 : 0.08}
        speed={reduced ? 0 : 0.22}
        frame={8000}
        minPixelRatio={1}
        maxPixelCount={420 * 320}
      />
    </div>
  );
}
