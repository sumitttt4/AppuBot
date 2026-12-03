import { useEffect, useState, type CSSProperties } from 'react';
import { cn } from '../../components/ui';
import { PRIVACY_URL, TERMS_URL } from '../../lib/links';
import { useT } from '../../lib/i18n';
import { native } from '../../lib/native';
import { Trans } from '../../lib/Trans';
import { Playground, heapHeight } from './Playground';
import { useReducedMotion } from './mocks';
import { Cta, Headline } from './ui';

/** the room the still crew takes at the bottom (Reduce motion) */
const STILL_CREW_HEIGHT = 230;

function useWindowSize(): { w: number; h: number } {
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  useEffect(() => {
    const f = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return size;
}

/**
 * The headline's words, each arriving a beat after the last: out of a blur, up a little, and from Geist's thin weight
 * to the headline's own. Geist is a variable font, so the weight moves smoothly; an unseen copy of each word at its
 * final weight holds its place, so the lines never shift while it grows. A language written without spaces arrives
 * as one piece. Still: the words as they are.
 */
function Words({ text, still }: { text: string; still: boolean }) {
  if (still) return <>{text}</>;
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="inline-grid justify-items-center">
            <span aria-hidden className="invisible [grid-area:1/1]">{word}</span>
            <span className="ob-word [grid-area:1/1]" style={{ '--i': i } as CSSProperties}>{word}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  );
}

function LinkText({ title, url }: { title: string; url: string }) {
  return (
    <button type="button" onClick={() => void native().openExternal(url)} className="no-drag rounded-[6px] px-1 text-note text-muted underline underline-offset-2 hover:text-fg-2">
      {title}
    </button>
  );
}

/**
 * The first screen: what AppuBot does and, right under it, what is free and what is paid ("Free on this Mac · Cloud
 * computer from $19/mo", the price from the catalog: offer.ts). The bots heap at the bottom of the window, to pick up
 * and throw (Playground.tsx). Continue goes on to the three slides and the demo bot, before anything is asked;
 * someone who has an account signs in from the small link instead (the browser's sign-in, then their cloud computer).
 */
export function Welcome({ offer, onNext, onSignIn, signingIn }: {
  /** "Free on this Mac · Cloud computer from $19/mo" */
  offer: string;
  onNext: () => void;
  onSignIn: () => void;
  signingIn?: boolean;
}) {
  const t = useT();
  const reduced = useReducedMotion();
  const { w, h } = useWindowSize();
  const [free, paid] = offer.split(' · ');
  const below = reduced ? STILL_CREW_HEIGHT : heapHeight(w, h);
  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="drag absolute inset-x-0 top-0 h-12" />
      {/* the words sit above the bots: one falling in passes behind them, one held (Playground's z-20) goes over them; the
          column lets the pointer through to a bot behind it, and only its controls take clicks */}
      <div
        className="pointer-events-none relative z-[2] flex flex-col items-center justify-center px-10 pb-4 text-center"
        style={{ height: Math.max(380, h - below) }}
      >
        <div>
          {/* set big and tight: a display size wants a heavier weight and less tracking than body text. Its words arrive one
              by one, each growing out of a blur and out of Geist's thin weights into its semibold (Words) */}
          <Headline className="pointer-events-auto max-w-[720px] text-[68px] leading-[1] font-semibold tracking-[-0.045em] [@media(max-height:760px)]:max-w-[600px] [@media(max-height:760px)]:text-[56px] [@media(min-height:880px)]:max-w-[820px] [@media(min-height:880px)]:text-[80px]">
            <Words text={t('onboarding.welcome.headline')} still={reduced} />
          </Headline>
        </div>
        {/* what is free leads; the price under it is quieter, its figures set to line up */}
        <div style={{ '--d': '520ms' } as CSSProperties} className="ob-rise mt-5 flex flex-col items-center gap-0.5 [@media(max-height:760px)]:mt-4" aria-label={offer}>
          <span className="text-[19px] leading-[26px] font-medium tracking-[-0.015em] text-fg">{free}</span>
          {paid ? <span className="text-[15px] leading-[22px] text-fg-2 tabular-nums">{paid}</span> : null}
        </div>
        <div style={{ '--d': '640ms' } as CSSProperties} className="ob-rise pointer-events-auto mt-8 flex flex-col items-center gap-3 [@media(max-height:760px)]:mt-6">
          <div className="flex flex-col items-center gap-2.5">
            <Cta title={t('onboarding.continue')} onClick={onNext} className={cn('w-[340px]', !reduced && 'ob-sheen')} />
            <button
              type="button" onClick={onSignIn} disabled={signingIn}
              className="ab-press ob-chip no-drag squircle flex h-10 items-center rounded-[12px] px-4 text-[15px] text-fg-2 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ab-ring)]"
            >
              <Trans k="onboarding.welcome.haveAccount" params={{ action: <span className="font-semibold text-fg">{signingIn ? t('onboarding.signingIn') : t('onboarding.signIn')}</span> }} />
            </button>
          </div>
          <div className="flex gap-3">
            <LinkText title={t('onboarding.terms')} url={TERMS_URL} />
            <LinkText title={t('onboarding.privacy')} url={PRIVACY_URL} />
          </div>
        </div>
      </div>
      {/* the crew says hello once it has landed: Appu in a bubble, with the invitation to pick one up */}
      <Playground hello={t('onboarding.welcome.hello')} aside={reduced ? undefined : t('onboarding.welcome.pickUp')} onGrab={() => undefined} />
    </div>
  );
}
