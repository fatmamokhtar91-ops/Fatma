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
.wg3d-portrait{position:relative;aspect-ratio:4/5;width:100%;overflow:hidden;border-radius:26px;touch-action:pan-y}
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

// Her own photo, sampled into a gold point cloud that turns in 3D.
const PORTRAIT_POINTS =
  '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';

const ParticlePortrait: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const raw = atob(PORTRAIT_POINTS);
    const total = Math.floor(raw.length / 3);
    const px = new Float32Array(total);
    const py = new Float32Array(total);
    const pb = new Float32Array(total);
    const ph = new Float32Array(total);
    const pz = new Float32Array(total);
    for (let i = 0; i < total; i += 1) {
      const x = raw.charCodeAt(i * 3);
      const y = raw.charCodeAt(i * 3 + 1);
      const b = raw.charCodeAt(i * 3 + 2) / 255;
      px[i] = (x - 100) / 100;
      py[i] = (y - 125) / 125;
      pb[i] = b;
      ph[i] = (i * 0.37) % 6.2832;
      pz[i] = b * 0.85 + (i % 17) / 90;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let unit = 1;
    let cx = 0;
    let cy = 0;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      unit = Math.min(width * 0.46, height * 0.44);
      cx = width / 2;
      cy = height / 2;
    };
    resize();

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let frame = 0;
    let t = 0;

    const handleMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.55;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;
    };
    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      const idle = reduceMotion ? 0 : Math.sin(t * 0.00055) * 0.16;
      const rotY = curX + idle;
      const rotX = curY * 0.7;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      for (let i = 0; i < total; i += 1) {
        const drift = reduceMotion ? 0 : Math.sin(t * 0.0009 + ph[i]) * 0.012;
        const x0 = px[i];
        const y0 = py[i] + drift;
        const z0 = pz[i] - 0.42;
        const x1 = x0 * cosY + z0 * sinY;
        const z1 = -x0 * sinY + z0 * cosY;
        const y1 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;
        const persp = 1.65 / (1.65 + z2 * 0.85);
        const sx = cx + x1 * unit * persp;
        const sy = cy + y1 * unit * persp;
        const b = pb[i];
        const alpha = Math.min(0.95, (0.16 + b * 0.9) * persp);
        const size = (0.9 + b * 1.9) * persp;
        ctx.fillStyle = 'rgba(169,130,47,' + alpha.toFixed(3) + ')';
        ctx.fillRect(sx, sy, size, size);
      }
    };

    const loop = () => {
      if (!document.hidden) {
        t += 16;
        draw();
      }
      frame = window.requestAnimationFrame(loop);
    };

    draw();
    if (!reduceMotion) frame = window.requestAnimationFrame(loop);
    wrap.addEventListener('pointermove', handleMove);
    wrap.addEventListener('pointerleave', handleLeave);
    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(frame);
      wrap.removeEventListener('pointermove', handleMove);
      wrap.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="wg3d-portrait">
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

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              className="text-[#121211]"
              style={{
                fontSize: 'clamp(2.15rem, 6.6vw, 4.1rem)',
                fontWeight: 900,
                letterSpacing: '-0.045em',
                lineHeight: 1.05,
              }}
            >
              {UI_COPY.portfolio.title[lang]}
            </h2>
            <span className="wg3d-rule" aria-hidden="true" />
            <p className="mt-3 max-w-[58ch] text-sm leading-[1.85] text-[#52504B] sm:text-[15px]">
              {UI_COPY.portfolio.subtitle[lang]}
            </p>
          </div>

          {/* Her photo as a 3D point cloud */}
          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-[330px] sm:max-w-[360px] lg:max-w-none">
              <ParticlePortrait />
              <p className="mt-3 text-center text-[10.5px] font-bold tracking-[0.22em] text-[#8A8578]">
                FATMA OMAR · AI CREATOR
              </p>
            </div>
          </div>
        </div>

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
              {WORK_SECTIONS.length}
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
