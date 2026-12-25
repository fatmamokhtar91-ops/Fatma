import React, { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Mama & Luca mascot: a small character that strolls along the bottom edge all
 * the time and every so often pops a short line in Egyptian Arabic. It stays
 * hidden while the hero portrait fills the first screen and never crosses into
 * the bot button on the right. One sprite, CSS transforms only.
 */

const MASCOT_SIZE = 56;
const LEFT_PAD = 8;

const LINES = [
  'إعلان بالـ AI؟ 🎬',
  'منيو إلكتروني؟ 📱',
  'اطلبي عرض سعر ✨',
  'شوفي شغلنا 👀',
  'فيديو يبيع؟ 🎯',
];

const playHiSound = () => {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(960, now + 0.09);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
    window.setTimeout(() => {
      void ctx.close();
    }, 400);
  } catch {
    /* silent: the character still reacts visually */
  }
};

const Mascot: React.FC = () => {
  const [hidden, setHidden] = useState(true);
  const [line, setLine] = useState<string | null>(null);
  const [hi, setHi] = useState(false);
  const [walk, setWalk] = useState(120);
  const hideTimer = useRef<number | undefined>(undefined);
  const hiTimer = useRef<number | undefined>(undefined);

  // Hide while the hero portrait is on screen.
  useEffect(() => {
    const hero = document.querySelector('.wg3d-hero-screen');
    if (!hero || typeof IntersectionObserver === 'undefined') {
      setHidden(false);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setHidden(entry.isIntersecting && entry.intersectionRatio > 0.35);
      },
      { threshold: [0, 0.35, 0.6, 1] }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // How far the character may stroll: keeps it in the left half, clear of the bot.
  useEffect(() => {
    const measure = () => {
      const max = Math.min(window.innerWidth * 0.5 - MASCOT_SIZE, window.innerWidth - 150);
      setWalk(Math.max(24, max - LEFT_PAD));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Rotate a short line every so often, one at a time.
  useEffect(() => {
    if (hidden) {
      setLine(null);
      return;
    }
    let index = 0;
    let showTimer: number;
    let hideTimerId: number;

    const cycle = () => {
      if (document.hidden) {
        showTimer = window.setTimeout(cycle, 6000);
        return;
      }
      setLine(LINES[index % LINES.length]);
      index += 1;
      hideTimerId = window.setTimeout(() => setLine(null), 4600);
      showTimer = window.setTimeout(cycle, 12000);
    };

    showTimer = window.setTimeout(cycle, 2500);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimerId);
    };
  }, [hidden]);

  useEffect(
    () => () => {
      window.clearTimeout(hideTimer.current);
      window.clearTimeout(hiTimer.current);
    },
    []
  );

  const sayHi = useCallback(() => {
    setHi(true);
    setLine('إزيك! 👋');
    playHiSound();
    window.clearTimeout(hiTimer.current);
    hiTimer.current = window.setTimeout(() => setHi(false), 700);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setLine(null), 2600);
  }, []);

  return (
    <div
      className="mascot"
      data-hidden={hidden ? 'true' : 'false'}
      style={{ ['--mascot-walk' as string]: `${walk.toFixed(0)}px` } as React.CSSProperties}
    >
      <style>{`
        .mascot{
          position:fixed;
          left:0;
          bottom:14px;
          z-index:60;
          pointer-events:none;
          transition:opacity .35s ease;
        }
        .mascot[data-hidden="true"]{opacity:0;pointer-events:none}
        .mascot-walker{
          transform:translateX(0) scaleX(1);
          animation:mascot-walk 26s ease-in-out infinite alternate;
          will-change:transform;
        }
        .mascot-btn{
          pointer-events:auto;
          display:block;
          width:${MASCOT_SIZE}px;
          height:${MASCOT_SIZE}px;
          padding:0;
          border:0;
          background:transparent;
          cursor:pointer;
          -webkit-tap-highlight-color:transparent;
          filter:drop-shadow(0 8px 12px rgba(18,18,17,.18));
        }
        .mascot-sprite{
          display:block;
          height:${MASCOT_SIZE}px;
          width:auto;
          transform-origin:50% 92%;
          animation:mascot-bob .52s ease-in-out infinite;
        }
        .mascot-btn[data-hi="true"] .mascot-sprite{animation:mascot-hop .6s ease}
        @keyframes mascot-walk{
          0%{transform:translateX(0) scaleX(1)}
          48%{transform:translateX(var(--mascot-walk)) scaleX(1)}
          50%{transform:translateX(var(--mascot-walk)) scaleX(-1)}
          98%{transform:translateX(0) scaleX(-1)}
          100%{transform:translateX(0) scaleX(1)}
        }
        @keyframes mascot-bob{
          0%,100%{transform:translateY(0) rotate(-2deg)}
          50%{transform:translateY(-3px) rotate(2deg)}
        }
        @keyframes mascot-hop{
          0%,100%{transform:translateY(0) scale(1)}
          35%{transform:translateY(-12px) scale(1.06)}
          70%{transform:translateY(0) scale(.98)}
        }
        .mascot-bubble{
          position:absolute;
          bottom:${MASCOT_SIZE + 6}px;
          left:0;
          white-space:nowrap;
          border-radius:999px;
          border:1px solid #C5A048;
          background:#FBF6E9;
          color:#7A5B14;
          font-size:11px;
          font-weight:700;
          line-height:1;
          padding:7px 11px;
          box-shadow:0 12px 22px -14px rgba(18,18,17,.55);
          animation:mascot-pop .26s ease-out;
        }
        @keyframes mascot-pop{
          from{opacity:0;transform:translateY(5px) scale(.92)}
          to{opacity:1;transform:translateY(0) scale(1)}
        }
        @media (prefers-reduced-motion: reduce){
          .mascot-walker{animation:none}
          .mascot-sprite{animation:none}
        }
      `}</style>
      <div className="mascot-walker">
        <button
          type="button"
          className="mascot-btn"
          data-hi={hi ? 'true' : 'false'}
          onClick={sayHi}
          aria-label="دبدوب ماما ولوكا — دوسي عليه يقولك إزيك"
        >
          <img src="/images/mascot.png" alt="" className="mascot-sprite" width={194} height={256} />
        </button>
      </div>
      {line ? <span className="mascot-bubble">{line}</span> : null}
    </div>
  );
};

export default Mascot;
