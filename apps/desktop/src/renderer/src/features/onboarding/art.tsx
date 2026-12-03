/**
 * Setup's pictures, drawn in the app's own look (the bots' own avatars, no glows): a crew of bots standing on one line,
 * and the X logo.
 */
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BOT_COLORS, type BotShape } from '@appubot/protocol';
import { botAvatarLook } from '@appubot/chat-core';
import { BotAvatar, cn } from '../../components/ui';
import { useT } from '../../lib/i18n';

/** AppuBot's own orange (the default bot). */
export const APPU_ORANGE = BOT_COLORS[1];

interface CrewMember { shape: BotShape; color: string; size: number }

/** Appu in the middle, four friends of other shapes and colours. */
const CREW: CrewMember[] = [
  { shape: 'squircle', color: BOT_COLORS[5], size: 56 },
  { shape: 'drop', color: BOT_COLORS[3], size: 72 },
  { shape: 'circle', color: APPU_ORANGE, size: 124 },
  { shape: 'hex', color: BOT_COLORS[6], size: 72 },
  { shape: 'cloud', color: BOT_COLORS[7], size: 56 },
];

/**
 * Bots side by side, standing on one line, each arriving a beat after the last; the middle one cheers once they're
 * all there. `scale` sizes the whole crew.
 */
export function BotCrew({ scale = 1, still }: { scale?: number; still?: boolean }) {
  const t = useT();
  const [cheer, setCheer] = useState(0);
  useEffect(() => {
    if (still) return;
    const timer = setTimeout(() => setCheer(1), CREW.length * 90 + 520);
    return () => clearTimeout(timer);
  }, [still]);
  const middle = Math.floor((CREW.length - 1) / 2);
  return (
    <div className="flex items-end justify-center" role="img" aria-label={t('onboarding.crew')}>
      {CREW.map((m, i) => {
        const size = Math.round(m.size * scale);
        // every body stands on the same line (each shape's body ends at its own height in the box)
        const base = botAvatarLook(m.shape, m.color).base;
        return (
          <motion.div
            key={i}
            initial={still ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.08 + i * 0.09, ease: [0.25, 1, 0.5, 1] }}
            style={{ marginLeft: i ? -6 * scale : 0, marginBottom: -((100 - base) / 100) * size }}
          >
            <BotAvatar shape={m.shape} color={m.color} size={size} cheerKey={i === middle ? cheer : 0} still={still} />
          </motion.div>
        );
      })}
    </div>
  );
}

/**
 * Waiting on the browser (the sign-in, the checkout): a little browser window with the page in it, alive with a
 * shimmer, and Appu peeking over its top edge, watching it with the person. `kind` draws the page: a sign-in's two
 * fields and its button, or a checkout's card rows. No words in it, so it reads the same in every language. Still:
 * no shimmer, and Appu holds still.
 */
export function BrowserWait({ kind, still }: { kind: 'sign-in' | 'checkout'; still?: boolean }) {
  const t = useT();
  const bar = (w: string, accent?: boolean) => (
    <span className={cn('ob-skel block h-2.5 rounded-full', accent ? 'bg-accent/80' : 'bg-surface-3', w)} />
  );
  return (
    <motion.div
      role="img" aria-label={t('onboarding.crew')}
      initial={still ? false : { opacity: 0, y: 12, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      className="relative w-[248px] pt-12"
    >
      {/* Appu, peeking over the window's top edge, behind it */}
      <motion.div
        initial={still ? false : { y: 34 }} animate={{ y: 0 }} transition={{ delay: 0.35, type: 'spring', stiffness: 260, damping: 18 }}
        className="absolute top-0 right-7"
      >
        <BotAvatar shape="circle" color={APPU_ORANGE} size={64} mood="tool" still={still} />
      </motion.div>
      <div className={cn('ob-pane relative z-[1] overflow-hidden rounded-[16px]', !still && 'ob-live')}>
        {/* the window's top: its three lights and the address */}
        <div className="flex items-center gap-2 border-b border-border-subtle px-3 py-2.5">
          <span className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-surface-3" />)}</span>
          <span className="flex h-5 flex-1 items-center gap-1.5 rounded-[6px] bg-surface-2 px-2">
            <svg width="9" height="10" viewBox="0 0 9 10" aria-hidden className="shrink-0 text-success"><path fill="currentColor" d="M2 4V3a2.5 2.5 0 0 1 5 0v1h.5A1.5 1.5 0 0 1 9 5.5v3A1.5 1.5 0 0 1 7.5 10h-6A1.5 1.5 0 0 1 0 8.5v-3A1.5 1.5 0 0 1 1.5 4H2Zm1 0h3V3a1.5 1.5 0 0 0-3 0v1Z" /></svg>
            {bar('w-20')}
          </span>
        </div>
        {/* the page */}
        <div className="flex flex-col gap-2.5 px-5 pt-4 pb-5">
          {kind === 'sign-in' ? (
            <>
              <span className="mx-auto mb-1 block size-7 rounded-full bg-accent-soft" />
              <span className="flex h-8 items-center rounded-[8px] border border-border px-2.5">{bar('w-24')}</span>
              <span className="flex h-8 items-center rounded-[8px] border border-border px-2.5">{bar('w-16')}</span>
            </>
          ) : (
            <>
              <span className="flex items-center justify-between">{bar('w-16')}{bar('w-10')}</span>
              <span className="flex h-8 items-center gap-2 rounded-[8px] border border-border px-2.5"><span className="h-3.5 w-5 rounded-[3px] bg-surface-3" />{bar('w-24')}</span>
              <span className="flex gap-2"><span className="flex h-8 flex-1 items-center rounded-[8px] border border-border px-2.5">{bar('w-8')}</span><span className="flex h-8 flex-1 items-center rounded-[8px] border border-border px-2.5">{bar('w-6')}</span></span>
            </>
          )}
          <span className="mt-1 flex h-8 items-center justify-center rounded-[8px] bg-accent">{<span className="block h-2.5 w-14 rounded-full bg-white/70" />}</span>
        </div>
      </div>
    </motion.div>
  );
}

/** X's mark. */
export function XLogo({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
