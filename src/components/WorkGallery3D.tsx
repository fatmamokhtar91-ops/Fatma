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

const ParticleField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = window.innerWidth < 640 ? 240 : 420;
    const points: { x: number; y: number; z: number }[] = [];
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      points.push({ x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius });
    }

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let angle = 0;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.33;
      const cosA = Math.cos(angle * 0.0032);
      const sinA = Math.sin(angle * 0.0032);
      const cosB = Math.cos(angle * 0.0015);
      const sinB = Math.sin(angle * 0.0015);
      for (const point of points) {
        let x = point.x * cosA - point.z * sinA;
        let z = point.x * sinA + point.z * cosA;
        let y = point.y * cosB - z * sinB;
        z = point.y * sinB + z * cosB;
        const perspective = 1.9 / (1.9 + z * 0.6);
        const sx = cx + x * radius * perspective;
        const sy = cy + y * radius * perspective;
        const alpha = Math.max(0.08, Math.min(0.9, perspective * 0.62));
        const size = Math.max(0.8, 2.3 * perspective);
        ctx.beginPath();
        ctx.fillStyle = `rgba(169,130,47,${alpha.toFixed(3)})`;
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!document.hidden) {
        angle += 16;
        draw();
      }
      frame = window.requestAnimationFrame(loop);
    };

    draw();
    if (!reduceMotion) frame = window.requestAnimationFrame(loop);

    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="wg3d-particle" aria-hidden="true" />;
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

interface WorkCardProps {
  work: PortfolioWork;
  lang: Language;
  wide?: boolean;
  onOpen: (work: PortfolioWork) => void;
}

const WorkCard: React.FC<WorkCardProps> = ({ work, lang, wide = false, onOpen }) => {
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
      })),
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
                fontSize: 'clamp(1.9rem, 5.6vw, 3.4rem)',
                fontWeight: 800,
                letterSpacing: '-0.035em',
                lineHeight: 1.12,
              }}
            >
              {UI_COPY.portfolio.title[lang]}
            </h2>
            <span className="wg3d-rule" aria-hidden="true" />
            <p className="mt-3 max-w-[58ch] text-sm leading-[1.85] text-[#52504B] sm:text-[15px]">
              {UI_COPY.portfolio.subtitle[lang]}
            </p>
          </div>

          {/* 3D poster cluster */}
          <div className="wg3d-persp lg:col-span-5">
            <div className="wg3d-cluster" aria-hidden="true">
              <span className="wg3d-glow" />
              <ParticleField />
              {clusterWorks[0] ? (
                <div className="wg3d-plate wg3d-plate--r">
                  <img src={clusterWorks[0].poster} alt="" loading="lazy" decoding="async" />
                </div>
              ) : null}
              {clusterWorks[1] ? (
                <div className="wg3d-plate wg3d-plate--l">
                  <img src={clusterWorks[1].poster} alt="" loading="lazy" decoding="async" />
                </div>
              ) : null}
              {clusterWorks[2] ? (
                <div className="wg3d-plate wg3d-plate--c wg3d-float">
                  <img src={clusterWorks[2].poster} alt="" loading="lazy" decoding="async" />
                </div>
              ) : null}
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
