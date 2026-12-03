import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../components/ui';
import { Dither } from './Dither';
import { Cta, Footer, Headline, Lead, QuietButton, TopBar, rise, type StepAction } from './ui';

/** how wide a step's content is */
const WIDTHS = { sm: 'max-w-[460px]', md: 'max-w-[720px]', lg: 'max-w-[860px]', xl: 'max-w-[1040px]' } as const;

/**
 * One setup step: the top row (Back, the stage dots), the step's picture, a centred headline and one plain line, the
 * step's content, then its one clear action with a quiet second one under it, pinned to the window's bottom so they
 * sit in the same place on every step. The headline is pinned too: the picture stands in a zone of one height above
 * it (its feet on the zone's floor), so moving from step to step the title doesn't jump; a step with no picture keeps
 * a shorter gap of its own, the same on each. The content scrolls when it must (a short window); the actions never do.
 * Behind it all, a faint dithered floor rising from the bottom edge.
 */
export function StepShell({ hero, title, body, children, onBack, primary, secondary, footnote, width = 'md', tight }: {
  /** above the headline (the crew, a bot, a mark) */
  hero?: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  children?: ReactNode;
  onBack?: () => void;
  primary?: StepAction;
  /** the quiet action under the main one */
  secondary?: { title: string; onClick: () => void; disabled?: boolean };
  /** a small line under the actions */
  footnote?: ReactNode;
  width?: keyof typeof WIDTHS;
  /** less room between the headline and a tall content (the plan cards) */
  tight?: boolean;
}) {
  return (
    <div className="relative isolate flex min-h-0 flex-1 flex-col">
      <Dither kind="floor" className="inset-x-0 bottom-0 -z-10 h-[42%]" />
      <TopBar onBack={onBack} />
      <div className="flex min-h-0 flex-1 overflow-y-auto px-10">
        <div className={cn('mx-auto flex w-full flex-col items-center pb-6', WIDTHS[width])}>
          {hero ? (
            <motion.div {...rise(0, 12)} className="flex h-[clamp(132px,25vh,196px)] shrink-0 items-end justify-center pb-7 [@media(max-height:760px)]:pb-5">{hero}</motion.div>
          ) : <div className="h-[clamp(20px,7vh,64px)] shrink-0" />}
          <motion.div {...rise(0.05, 8)} className="flex flex-col items-center gap-3">
            <Headline className="[@media(max-height:760px)]:text-[32px]">{title}</Headline>
            {body ? <Lead>{body}</Lead> : null}
          </motion.div>
          {children ? <motion.div {...rise(0.12, 8)} className={cn('w-full', tight ? 'mt-6 [@media(max-height:760px)]:mt-4' : 'mt-9 [@media(max-height:760px)]:mt-5')}>{children}</motion.div> : null}
        </div>
      </div>
      {primary || secondary || footnote ? (
        <Footer>
          {primary ? <Cta {...primary} /> : null}
          {secondary ? <QuietButton {...secondary} /> : null}
          {footnote ? <div className={cn('text-center text-ui text-muted', !secondary && 'pt-2')}>{footnote}</div> : null}
        </Footer>
      ) : <div className="h-7 shrink-0" />}
    </div>
  );
}
