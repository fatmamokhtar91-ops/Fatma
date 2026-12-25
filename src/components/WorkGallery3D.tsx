import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Play, X } from 'lucide-react';
import {
  Language,
  PORTFOLIO_WORKS,
  PortfolioWork,
  STUDIO_PROJECTS,
  StudioProject,
  UI_COPY,
  WORK_SECTIONS,
  WORK_SECTION_MAP,
  WorkSection,
  WorkSectionId,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

interface WorkGallery3DProps {
  lang: Language;
  onRequestSimilar: (serviceKey: string, referenceTitle: string) => void;
}

const STAGE_STYLES = `
.wg3d-stage{
  position:relative;
  border-top:1px solid #E6E1D6;
  border-bottom:1px solid #E6E1D6;
  background:
    radial-gradient(880px 420px at 50% -12%, rgba(223,185,98,.22), transparent 66%),
    radial-gradient(700px 380px at 92% 4%, rgba(197,160,72,.12), transparent 68%),
    linear-gradient(180deg,#FAF8F4 0%,#F7F3EA 48%,#FAF8F4 100%);
  background-color:#FAF8F4;
}
.wg3d-grid{
  position:absolute;inset:0;pointer-events:none;opacity:.6;
  background-image:
    linear-gradient(rgba(18,18,17,.045) 1px,transparent 1px),
    linear-gradient(90deg,rgba(18,18,17,.045) 1px,transparent 1px);
  background-size:58px 58px;
  -webkit-mask-image:radial-gradient(78% 58% at 50% 0%,#000 0%,transparent 80%);
  mask-image:radial-gradient(78% 58% at 50% 0%,#000 0%,transparent 80%);
}
.wg3d-rail{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-ms-overflow-style:none;padding-bottom:2px}
.wg3d-rail::-webkit-scrollbar{display:none}
.wg3d-chip{
  flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;
  padding:7px 12px;border-radius:999px;border:1px solid #E6E1D6;
  background:#FFFFFF;color:#52504B;font-size:12px;font-weight:600;line-height:1.4;
  text-decoration:none;box-shadow:0 1px 2px rgba(18,18,17,.04);
  transition:border-color .25s ease,color .25s ease,background .25s ease,box-shadow .25s ease;
}
.wg3d-chip:hover{border-color:#C5A048;color:#121211;background:#FBF6EA;box-shadow:0 6px 16px -10px rgba(18,18,17,.35)}
.wg3d-chip b{font-family:var(--font-mono);font-weight:500;color:#A9822F;font-size:11px}
.wg3d-persp{perspective:1200px}
.wg3d-tilt{
  transform-style:preserve-3d;
  transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));
  transition:transform .4s cubic-bezier(.16,1,.3,1), box-shadow .4s ease, border-color .4s ease;
  will-change:transform;
}
.wg3d-tilt:hover{
  box-shadow:0 30px 54px -26px rgba(18,18,17,.45), 0 0 0 1px rgba(197,160,72,.55), 0 0 40px -14px rgba(223,185,98,.35);
  border-color:#C5A048;
}
.wg3d-shine{
  position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s ease;
  background:radial-gradient(300px circle at var(--gx,50%) var(--gy,0%),rgba(255,255,255,.55),transparent 62%);
}
.wg3d-tilt:hover .wg3d-shine{opacity:1}
.wg3d-cluster{position:relative;height:210px}
@media(min-width:640px){.wg3d-cluster{height:280px}}
@media(min-width:1024px){.wg3d-cluster{height:340px}}
.wg3d-plate{
  position:absolute;top:50%;left:50%;width:112px;aspect-ratio:9/16;border-radius:12px;overflow:hidden;
  border:1px solid #E6E1D6;background:#FFFFFF;
  box-shadow:0 24px 44px -22px rgba(18,18,17,.5), 0 2px 6px rgba(18,18,17,.06);
  transition:transform .5s cubic-bezier(.16,1,.3,1);
}
@media(min-width:640px){.wg3d-plate{width:132px}}
@media(min-width:1024px){.wg3d-plate{width:122px}}
.wg3d-plate img{width:100%;height:100%;object-fit:cover;display:block}
.wg3d-plate--l{transform:translate(-50%,-50%) translateX(-84px) rotateY(24deg) rotateZ(-6deg) translateZ(-40px);opacity:.95}
.wg3d-plate--c{transform:translate(-50%,-50%) translateZ(30px);z-index:2}
.wg3d-plate--r{transform:translate(-50%,-50%) translateX(84px) rotateY(-24deg) rotateZ(6deg) translateZ(-40px);opacity:.95}
@media(min-width:640px){
  .wg3d-plate--l{transform:translate(-50%,-50%) translateX(-120px) rotateY(26deg) rotateZ(-6deg) translateZ(-30px)}
  .wg3d-plate--r{transform:translate(-50%,-50%) translateX(120px) rotateY(-26deg) rotateZ(6deg) translateZ(-30px)}
}
.wg3d-float{animation:wg3d-float 9s ease-in-out infinite}
@keyframes wg3d-float{
  0%,100%{transform:translate(-50%,-50%) translateZ(30px)}
  50%{transform:translate(-50%,-50%) translateZ(30px) translateY(-7px)}
}
.wg3d-frame{position:relative;border-radius:18px;overflow:hidden;background:#FFFFFF}
.wg3d-frame:after{
  z-index:1;content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.5), inset 0 -66px 66px -46px rgba(0,0,0,.75);
}
.wg3d-play{
  z-index:3;position:absolute;inset:0;margin:auto;width:52px;height:52px;border-radius:999px;
  display:flex;align-items:center;justify-content:center;
  background:rgba(255,255,255,.92);border:1px solid rgba(197,160,72,.85);color:#121211;
  backdrop-filter:blur(6px);transition:transform .25s ease,background .25s ease,color .25s ease;
}
.wg3d-tilt:hover .wg3d-play{transform:scale(1.08);background:#DFB962;color:#121211}
@supports (animation-timeline: view()){
  .wg3d-persp{
    animation:wg3d-enter linear both;
    animation-timeline:view();
    animation-range:entry 8% cover 38%;
  }
}
@keyframes wg3d-enter{
  from{transform:perspective(900px) rotateX(10deg) translateY(20px) scale(.955);opacity:.55}
  to{transform:perspective(900px) rotateX(0deg) translateY(0) scale(1);opacity:1}
}
.wg3d-card-link{display:block;width:100%;text-align:start;cursor:pointer;background:transparent;border:0;padding:0;color:inherit;font:inherit}
.wg3d-sheen{
  position:absolute;inset:-40% -70%;z-index:2;pointer-events:none;opacity:0;
  background:linear-gradient(115deg,transparent 36%,rgba(255,255,255,.35) 46%,rgba(223,185,98,.6) 51%,rgba(255,255,255,.28) 56%,transparent 66%);
  transform:translateX(-70%);
  transition:opacity .3s ease;
}
.wg3d-tilt:hover .wg3d-sheen{opacity:1;animation:wg3d-sheen 1.15s cubic-bezier(.4,0,.2,1)}
@keyframes wg3d-sheen{0%{transform:translateX(-70%)}100%{transform:translateX(70%)}}
.wg3d-rule{
  display:block;width:72px;height:3px;border-radius:999px;margin-top:14px;
  background:linear-gradient(90deg,#C5A048,#DFB962,#F3E3B6,#C5A048);
  background-size:220% 100%;animation:wg3d-rule-sweep 5s linear infinite;
}
@keyframes wg3d-rule-sweep{0%{background-position:0% 50%}100%{background-position:220% 50%}}
.wg3d-particle{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.95}
.wg3d-portrait{position:relative;aspect-ratio:1/1;width:100%;overflow:hidden;border-radius:22px;touch-action:pan-y;background:#F7F3EA}
.wg3d-portrait-img{
  position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;
  opacity:1;
}
.wg3d-portrait-glow{
  position:absolute;left:50%;top:52%;width:86%;aspect-ratio:1;transform:translate(-50%,-50%);
  border-radius:999px;pointer-events:none;
  background:radial-gradient(circle,rgba(223,185,98,.34) 0%,rgba(223,185,98,.12) 46%,transparent 72%);
  filter:blur(4px);
}
.wg3d-glow{
  position:absolute;left:50%;top:50%;width:62%;aspect-ratio:1;transform:translate(-50%,-50%);
  border-radius:999px;pointer-events:none;
  background:radial-gradient(circle,rgba(223,185,98,.30) 0%,rgba(223,185,98,.10) 45%,transparent 70%);
  filter:blur(6px);
}
.wg3d-body{position:absolute;inset-inline:0;bottom:0;z-index:3;padding:12px 12px 14px;background:linear-gradient(180deg,transparent,rgba(6,6,6,.45) 32%,rgba(6,6,6,.9))}
@media (prefers-reduced-motion: reduce){
  .wg3d-tilt{transition:none;transform:none}
  .wg3d-float{animation:none}
  .wg3d-rule{animation:none}
  .wg3d-persp{animation:none}
  .wg3d-tilt:hover .wg3d-sheen{animation:none;opacity:0}
}
`;

// Her portrait built out of 3D particles, sampled from the real photo.
const PORTRAIT_SRC = '/images/fatma-portrait.jpg';

const ParticlePortrait: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let unit = 1;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    let t = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const GRID = 200;
    const PATCHES: [number, number, number, number][] = [
      [0.04, 0.26, 0.24, 0.46],
      [0.69, 0.13, 0.89, 0.33],
      [0.09, 0.60, 0.27, 0.80],
    ];
    interface Cell {
      cx: number;
      cy: number;
      color: string;
      phase: number;
      speed: number;
      size: number;
    }
    interface Patch {
      x0: number;
      y0: number;
      x1: number;
      y1: number;
      cells: Cell[];
    }
    let patches: Patch[] = [];

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = width / 2;
      cy = height / 2;
      unit = Math.min(width, height) * 0.46;
    };

    const build = (img: HTMLImageElement) => {
      const off = document.createElement('canvas');
      off.width = GRID;
      off.height = GRID;
      const octx = off.getContext('2d');
      if (!octx) return;
      octx.drawImage(img, 0, 0, GRID, GRID);
      const data = octx.getImageData(0, 0, GRID, GRID).data;
      patches = PATCHES.map(([x0, y0, x1, y1]) => {
        const cells: Cell[] = [];
        const px0 = Math.round(x0 * GRID);
        const px1 = Math.round(x1 * GRID);
        const py0 = Math.round(y0 * GRID);
        const py1 = Math.round(y1 * GRID);
        for (let y = py0; y < py1; y += 2) {
          for (let x = px0; x < px1; x += 2) {
            const i4 = (y * GRID + x) * 4;
            const r = data[i4];
            const g = data[i4 + 1];
            const b = data[i4 + 2];
            const lum = (r * 0.3 + g * 0.59 + b * 0.11) / 255;
            cells.push({
              cx: x / GRID,
              cy: y / GRID,
              color: 'rgb(' + r + ',' + g + ',' + b + ')',
              phase: Math.random() * Math.PI * 2,
              speed: 0.5 + Math.random() * 1.1,
              size: 1.6 + lum * 1.4,
            });
          }
        }
        return { x0, y0, x1, y1, cells };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let p = 0; p < patches.length; p += 1) {
        const patch = patches[p];
        const px = patch.x0 * width;
        const py = patch.y0 * height;
        const pw = (patch.x1 - patch.x0) * width;
        const ph = (patch.y1 - patch.y0) * height;
        // the patch area is eaten away, then rebuilt out of drifting blocks
        const eat = reduceMotion ? 0.82 : 0.7 + Math.sin(t * 0.0006 + p) * 0.16;
        ctx.fillStyle = 'rgba(247,243,234,' + eat.toFixed(2) + ')';
        ctx.fillRect(px, py, pw, ph);
        for (let i = 0; i < patch.cells.length; i += 1) {
          const cell = patch.cells[i];
          const wave = Math.sin(t * 0.0012 * cell.speed + cell.phase);
          const wave2 = Math.cos(t * 0.0009 * cell.speed + cell.phase);
          const spread = reduceMotion ? 0 : 7;
          const x = cell.cx * width + wave * spread;
          const y = cell.cy * height + wave2 * spread;
          const alpha = reduceMotion ? 0.85 : 0.25 + 0.75 * Math.abs(Math.sin(t * 0.0011 * cell.speed + cell.phase));
          ctx.globalAlpha = alpha;
          ctx.fillStyle = cell.color;
          ctx.fillRect(x, y, cell.size, cell.size);
        }
        ctx.globalAlpha = 1;
      }
    };

    const loop = () => {
      if (!document.hidden) {
        t += 16;
        draw();
      }
      raf = window.requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.5;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.3;
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };
    const onResize = () => {
      resize();
      draw();
    };

    const img = new Image();
    img.src = PORTRAIT_SRC;
    img.onload = () => {
      resize();
      build(img);
      draw();
      if (!reduceMotion) raf = window.requestAnimationFrame(loop);
    };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', onResize);
    return () => {
      window.cancelAnimationFrame(raf);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="wg3d-portrait">
      <img src={PORTRAIT_SRC} alt="Fatma Omar" className="wg3d-portrait-img" />
      <span className="wg3d-portrait-glow" aria-hidden="true" />
      <canvas ref={canvasRef} className="wg3d-particle" aria-hidden="true" />
    </div>
  );
};

const TiltCard: React.FC<{ className?: string; children: React.ReactNode }> = ({
  className,
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--ry', `${(px * 13).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-py * 11).toFixed(2)}deg`);
    el.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`wg3d-tilt ${className || ''}`}
    >
      {children}
    </div>
  );
};

// The type of ad, shown as a small label on every card.
// Preview only: ?hero=a|b|c picks a hero layout so she can compare.
const HERO_VARIANT: 'a' | 'b' | 'c' = (() => {
  if (typeof window === 'undefined') return 'b';
  const value = new URLSearchParams(window.location.search).get('hero');
  return value === 'a' || value === 'c' ? value : 'b';
})();

const SECTION_AD_TYPE: Record<WorkSectionId, Record<Language, string>> = {
  'product-ads': { ar: 'إعلان منتج', en: 'Product Ad' },
  'food-ads': { ar: 'إعلان أكل', en: 'Food Ad' },
  'real-estate': { ar: 'إعلان عقارات', en: 'Real Estate Ad' },
  'clinic-ads': { ar: 'إعلان طبي', en: 'Clinic Ad' },
  animation3d: { ar: 'أنيميشن 3D', en: '3D Animation' },
  cinematic: { ar: 'سينمائي', en: 'Cinematic' },
  education: { ar: 'تعليمي', en: 'Educational' },
  reels: { ar: 'ريلز', en: 'Reels' },
  'digital-projects': { ar: 'منيو QR', en: 'QR Menu' },
};

interface WorkCardProps {
  work: PortfolioWork;
  lang: Language;
  wide?: boolean;
  adType?: string;
  onOpen: (work: PortfolioWork) => void;
}

const WorkCard: React.FC<WorkCardProps> = ({ work, lang, wide = false, adType, onOpen }) => {
  const isRtl = lang === 'ar';
  const badge = work.badge?.[lang];

  return (
    <div className="wg3d-persp">
      <TiltCard className="wg3d-frame border border-[#E6E1D6] shadow-[0_18px_38px_-24px_rgba(18,18,17,.4)]">
        <button
          type="button"
          className="wg3d-card-link group"
          onClick={() => onOpen(work)}
          aria-label={isRtl ? `افتحي ${work.title.ar}` : `Open ${work.title.en}`}
        >
          <div
            className={`relative overflow-hidden ${
              wide ? 'aspect-[4/5] md:aspect-[9/16]' : 'aspect-[9/16]'
            }`}
          >
            <img
              src={work.poster}
              alt={work.imageAlt[lang]}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-black/20" />
            <span className="wg3d-shine" />
            <span className="wg3d-sheen" aria-hidden="true" />

            {badge ? (
              <span className="absolute top-2.5 start-2.5 z-[3] inline-flex max-w-[88%] items-center gap-1 rounded-full border border-[#DFB962]/60 bg-black/60 px-2.5 py-1 text-[10px] font-semibold leading-tight text-[#F6E7C2] backdrop-blur-sm">
                {badge}
              </span>
            ) : null}

            <span className="wg3d-play" aria-hidden="true">
              <Play className="ms-0.5 h-5 w-5 fill-current" strokeWidth={0} />
            </span>

            <div className="wg3d-body">
              {adType ? (
                <p className="mb-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#F2CE80]">
                  {adType}
                </p>
              ) : null}
              <p className="line-clamp-2 text-[13px] font-bold leading-snug text-[#FFFFFF] sm:text-sm">
                {work.title[lang]}
              </p>
              <p className="mt-1 flex items-center gap-x-2 truncate text-[10.5px] font-medium text-[#E4DDCD]">
                <span className="font-mono" dir="ltr">
                  {work.format}
                </span>
                <span aria-hidden="true" className="text-[#DFB962]">
                  ·
                </span>
                <span>{work.externalUrl && !work.video ? work.externalPlatform?.[lang] : work.duration}</span>
              </p>
            </div>
          </div>
        </button>
      </TiltCard>
      {work.note ? (
        <p className="mt-2 line-clamp-2 min-h-[2.5em] px-0.5 text-[11px] leading-snug text-[#52504B] sm:text-xs">
          {work.note[lang]}
        </p>
      ) : null}
    </div>
  );
};

const SectionCta: React.FC<{
  lang: Language;
  title: Record<Language, string>;
  body: Record<Language, string>;
  cta: string;
  onClick: () => void;
}> = ({ lang, title, body, cta, onClick }) => (
  <div className="wg3d-persp col-span-2 md:col-span-1">
    <TiltCard className="flex h-full min-h-[180px] flex-col justify-between rounded-[18px] border border-dashed border-[#C5A048]/60 bg-white p-5 shadow-[0_14px_30px_-24px_rgba(18,18,17,.4)]">
      <div>
        <p className="text-sm font-bold text-[#121211]">{title[lang]}</p>
        <p className="mt-2 text-xs leading-relaxed text-[#52504B]">{body[lang]}</p>
      </div>
      <button
        type="button"
        onClick={onClick}
        className="mt-4 inline-flex items-center gap-2 self-start rounded-md bg-[#121211] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#DFB962] hover:text-[#121211]"
      >
        {cta}
        {lang === 'ar' ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
      </button>
    </TiltCard>
  </div>
);

const ProjectCard: React.FC<{ project: StudioProject; lang: Language }> = ({ project, lang }) => (
  <div className="wg3d-persp">
    <TiltCard className="h-full rounded-[18px] border border-[#E6E1D6] bg-white shadow-[0_18px_38px_-26px_rgba(18,18,17,.4)]">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full flex-col overflow-hidden rounded-[18px]"
      >
        <div className="flex items-center gap-1.5 border-b border-[#E6E1D6] bg-[#F7F4EC] px-3 py-2" dir="ltr">
          <span className="h-2 w-2 rounded-full bg-[#D8D2C4]" />
          <span className="h-2 w-2 rounded-full bg-[#D8D2C4]" />
          <span className="h-2 w-2 rounded-full bg-[#C5A048]" />
          <span className="ms-2 truncate font-mono text-[10px] text-[#8A8578]">{project.domain}</span>
        </div>
        <div className="relative flex flex-1 flex-col justify-between gap-4 p-4">
          <span className="wg3d-shine" />
          <div>
            <span className="inline-flex rounded-full border border-[#C5A048]/50 bg-[#FBF3DF] px-2.5 py-1 text-[10px] font-semibold text-[#7A5B14]">
              {project.tag[lang]}
            </span>
            <h4 className="mt-2.5 text-sm font-bold leading-snug text-[#121211]">{project.title[lang]}</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#52504B]">{project.summary[lang]}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A5B14]">
            {lang === 'ar' ? 'افتحي الرابط' : 'Open link'}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </a>
    </TiltCard>
  </div>
);

export const WorkGallery3D: React.FC<WorkGallery3DProps> = ({ lang, onRequestSimilar }) => {
  const [activeWork, setActiveWork] = useState<PortfolioWork | null>(null);
  const isRtl = lang === 'ar';

  const sections = useMemo(
    () =>
      WORK_SECTIONS.map((section: WorkSection) => ({
        section,
        works: PORTFOLIO_WORKS.filter((work) => WORK_SECTION_MAP[work.id] === section.id),
      })).filter((entry) => entry.section.id === 'digital-projects' || entry.works.length > 0),
    [],
  );

  const totalWorks = PORTFOLIO_WORKS.length;

  useEffect(() => {
    if (!activeWork) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveWork(null);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [activeWork]);

  const clusterWorks = PORTFOLIO_WORKS.slice(0, 3);

  return (
    <section id="portfolio" className="wg3d-stage relative scroll-mt-20 overflow-hidden py-14 text-[#121211] sm:py-20">
      <style>{STAGE_STYLES}</style>
      <div className="wg3d-grid" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#7A5B14]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C5A048]" />
            {UI_COPY.portfolio.kicker[lang]}
          </p>
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#8A8578]" dir="ltr">
            SELECTED WORK · 2026
          </span>
        </div>

        {HERO_VARIANT === 'a' ? (
          <div className="relative mt-4 overflow-hidden rounded-3xl border border-[#E6E1D6] bg-[#FAF8F4]">
            <div className="relative aspect-[4/5] w-full sm:aspect-[16/11]">
              <ParticlePortrait />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#FAF8F4] via-[#FAF8F4]/85 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <p className="text-[11px] font-bold tracking-[0.18em] text-[#A9822F]">
                  {UI_COPY.portfolio.kicker[lang]}
                </p>
                <h2
                  className="mt-1 text-[#121211]"
                  style={{ fontSize: 'clamp(2.3rem, 8.4vw, 4.8rem)', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 1 }}
                >
                  {UI_COPY.portfolio.title[lang]}
                </h2>
                <p className="mt-1.5 text-[12px] font-bold text-[#7A5B14]">
                  {isRtl ? 'فاطمة عمر · AI Creator' : 'Fatma Omar · AI Creator'}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {HERO_VARIANT === 'b' ? (
          <div className="mt-4 grid grid-cols-12 items-start gap-x-4 gap-y-3 sm:gap-x-6">
            <div className="col-span-7 lg:col-span-6">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#A9822F]">
                {UI_COPY.portfolio.kicker[lang]}
              </p>
              <h2
                className="mt-2 text-[#121211]"
                style={{ fontSize: 'clamp(1.7rem, 5.8vw, 3.8rem)', fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1.05 }}
              >
                {UI_COPY.portfolio.title[lang]}
              </h2>
              <span className="wg3d-rule" aria-hidden="true" />
              <p className="mt-3 text-[12px] font-bold leading-[1.9] text-[#7A5B14] sm:text-[13.5px]">
                {isRtl ? 'فاطمة عمر · AI Creator' : 'Fatma Omar · AI Creator'}
              </p>
            </div>
            <div className="col-span-5 lg:col-span-4 lg:col-start-9">
              <ParticlePortrait />
              <p className="mt-2 text-center text-[9px] font-bold tracking-[0.18em] text-[#8A8578] sm:text-[10.5px]">
                FATMA OMAR · AI CREATOR
              </p>
            </div>
          </div>
        ) : null}

        {HERO_VARIANT === 'c' ? (
          <div className="mt-4">
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#A9822F]">
              {UI_COPY.portfolio.kicker[lang]}
            </p>
            <h2
              className="mt-1 text-[#121211]"
              style={{ fontSize: 'clamp(2.4rem, 10vw, 5.4rem)', fontWeight: 900, letterSpacing: '-0.055em', lineHeight: 0.95 }}
            >
              {UI_COPY.portfolio.title[lang]}
            </h2>
            <div className="mt-3 flex items-end gap-4">
              <div className="w-[38%] max-w-[190px] [perspective:900px]">
                <div className="rounded-2xl border border-[#E6E1D6] bg-white p-1.5 shadow-[0_28px_50px_-26px_rgba(18,18,17,.5)] [transform:rotateY(-14deg)_rotateZ(-3deg)]">
                  <ParticlePortrait />
                </div>
              </div>
              <p className="flex-1 pb-2 text-[12px] font-bold leading-[1.9] text-[#7A5B14] sm:text-[13.5px]">
                {isRtl ? 'فاطمة عمر · AI Creator' : 'Fatma Omar · AI Creator'}
              </p>
            </div>
          </div>
        ) : null}

        {/* Stats */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#E6E1D6] py-3.5 text-xs text-[#52504B]">
          <span className="inline-flex items-baseline gap-1.5">
            <b className="font-mono text-lg font-semibold text-[#121211]" dir="ltr">
              {totalWorks}
            </b>
            {isRtl ? 'عمل في المعرض' : 'works in the gallery'}
          </span>
          <span className="inline-flex items-baseline gap-1.5">
            <b className="font-mono text-lg font-semibold text-[#121211]" dir="ltr">
              {sections.length}
            </b>
            {isRtl ? 'أقسام' : 'sections'}
          </span>
          <span className="inline-flex items-baseline gap-1.5">
            <b className="font-mono text-lg font-semibold text-[#121211]" dir="ltr">
              9:16
            </b>
            {isRtl ? 'فيديو رأسي للموبايل' : 'vertical video for mobile'}
          </span>
        </div>

        {/* Section rail */}
        <nav className="wg3d-rail mt-4" aria-label={UI_COPY.portfolio.sectionsLabel[lang]}>
          {sections.map(({ section }) => (
            <a key={section.id} href={`#work-${section.id}`} className="wg3d-chip">
              <b dir="ltr">{section.number}</b>
              <span>{section.title[lang]}</span>
            </a>
          ))}
        </nav>

        {/* Sections */}
        <div className="mt-10 space-y-12 sm:space-y-16">
          {sections.map(({ section, works }) => {
            const isProjects = section.id === 'digital-projects';
            return (
              <div key={section.id} id={`work-${section.id}`} className="scroll-mt-24">
                <Reveal>
                  <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E6E1D6] pb-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-medium text-[#A9822F]" dir="ltr">
                          {section.number}
                        </span>
                        <h3 className="text-lg font-bold text-[#121211] sm:text-2xl">
                          {section.title[lang]}
                        </h3>
                      </div>
                      <p className="mt-1.5 max-w-[56ch] text-xs leading-relaxed text-[#52504B] sm:text-[13px]">
                        {section.subtitle[lang]}
                      </p>
                      <p className="mt-1 text-[11px] font-bold text-[#A9822F]">
                        {isProjects
                          ? isRtl
                            ? 'نماذج تجريبية'
                            : 'Demo samples'
                          : isRtl
                            ? 'نماذج من شغلنا'
                            : 'Samples of our work'}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#E6E1D6] bg-white px-2.5 py-1 font-mono text-[10.5px] text-[#52504B]">
                      {isProjects
                        ? `${STUDIO_PROJECTS.length} ${isRtl ? 'مشاريع' : 'projects'}`
                        : `${works.length} ${UI_COPY.portfolio.worksCount[lang]}`}
                    </span>
                  </div>
                </Reveal>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {isProjects
                    ? STUDIO_PROJECTS.map((project, index) => (
                        <Reveal key={project.id} delay={index * 0.05}>
                          <ProjectCard project={project} lang={lang} />
                        </Reveal>
                      ))
                    : works.map((work, index) => (
                        <Reveal
                          key={work.id}
                          delay={Math.min(index, 4) * 0.05}
                          className={works.length === 1 ? 'col-span-2 md:col-span-1' : undefined}
                        >
                          <WorkCard
                            work={work}
                            lang={lang}
                            wide={works.length === 1}
                            adType={SECTION_AD_TYPE[section.id][lang]}
                            onOpen={setActiveWork}
                          />
                        </Reveal>
                      ))}

                  {!isProjects && works.length < 3 ? (
                    <SectionCta
                      lang={lang}
                      title={
                        section.id === 'clinic-ads'
                          ? { ar: 'عندك عيادة أو خدمة طبية؟', en: 'Running a clinic or a medical service?' }
                          : { ar: 'عايزة فيديو زي ده؟', en: 'Want a video like this?' }
                      }
                      body={
                        section.id === 'clinic-ads'
                          ? {
                              ar: 'أعمل فيديو تعريفي أو إعلان لعيادتك بنفس الأسلوب — فكرة وسيناريو ومشاهد وتعليق صوتي.',
                              en: 'I make clinic intros and ads in the same style — concept, script, scenes and voiceover.',
                            }
                          : {
                              ar: 'قوليلي نوع الشغل اللي محتاجه وأنا أجهز الفكرة والسيناريو.',
                              en: 'Tell me the kind of piece you need and I will build the concept and script.',
                            }
                      }
                      cta={isRtl ? 'اطلبي شبيهاً' : 'Request similar'}
                      onClick={() => onRequestSimilar('ai-commercials', section.title[lang])}
                    />
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {activeWork ? (
        <div
          className="fixed inset-0 z-[120] flex items-start justify-center overflow-y-auto bg-black/88 p-4 py-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeWork.title[lang]}
          onClick={() => setActiveWork(null)}
        >
          <div
            className="relative w-full max-w-[420px]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveWork(null)}
              aria-label={isRtl ? 'إغلاق' : 'Close'}
              className="absolute -top-1 end-0 z-10 inline-flex h-9 w-9 -translate-y-full items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:bg-white hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="overflow-hidden rounded-2xl border border-white/12 bg-black">
              {activeWork.video ? (
                <video
                  key={activeWork.id}
                  src={activeWork.video}
                  poster={activeWork.poster}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="aspect-[9/16] w-full bg-black object-contain"
                />
              ) : (
                <img
                  src={activeWork.poster}
                  alt={activeWork.imageAlt[lang]}
                  className="aspect-[9/16] w-full object-cover"
                />
              )}
            </div>

            <div className="mt-4 text-start">
              <p className="text-[11px] font-semibold text-[#DFB962]">{activeWork.badge[lang]}</p>
              <h4 className="mt-1 text-base font-bold text-[#F8F3E7]">{activeWork.title[lang]}</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#B7B0A2]">{activeWork.summary[lang]}</p>
              {activeWork.note ? (
                <p className="mt-2 text-xs leading-relaxed text-[#DFB962]">{activeWork.note[lang]}</p>
              ) : null}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {activeWork.externalUrl ? (
                  <a
                    href={activeWork.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#DFB962] px-4 py-2.5 text-xs font-bold text-[#121211] transition-colors hover:bg-[#F0D08C]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {activeWork.externalPlatform?.[lang] || (isRtl ? 'شاهدي الفيديو' : 'Watch the video')}
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    onRequestSimilar(activeWork.serviceKey, activeWork.title[lang]);
                    setActiveWork(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 px-4 py-2.5 text-xs font-bold text-[#F3EAD4] transition-colors hover:border-[#DFB962] hover:text-[#DFB962]"
                >
                  {UI_COPY.portfolio.requestSimilar[lang]}
                  {isRtl ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
