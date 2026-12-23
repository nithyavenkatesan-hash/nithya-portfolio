import {
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  Camera,
  Check,
  Code2,
  Copy,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import {
  BotanicalSprig,
  DiamondStar,
  FlourishDivider,
  LaurelWreath,
} from './components/Ornaments';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { Reveal, useScrollMetrics } from './components/Reveal';
import {
  ACHIEVEMENTS,
  CAPABILITIES,
  DEFAULT_PORTRAIT,
  FEATURED_WORK,
  PROFILE,
  TOOLKIT,
  type WorkItem,
} from './data/portfolioData';

const PORTRAIT_STORAGE_KEY = 'nithya_portfolio_custom_portrait_v2';

function CapabilityIcon({
  type,
}: {
  type: 'chart' | 'python' | 'database' | 'brain';
}) {
  switch (type) {
    case 'chart':
      return <BarChart3 className="h-5 w-5 stroke-[1.5]" />;
    case 'python':
      return <Code2 className="h-5 w-5 stroke-[1.5]" />;
    case 'database':
      return <Database className="h-5 w-5 stroke-[1.5]" />;
    case 'brain':
      return null;
  }
}

export default function App() {
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [portraitSrc, setPortraitSrc] = useState<string>(() => {
    try {
      return localStorage.getItem(PORTRAIT_STORAGE_KEY) || DEFAULT_PORTRAIT;
    } catch {
      return DEFAULT_PORTRAIT;
    }
  });
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [workImageFailed, setWorkImageFailed] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { progress: scrollProgress, scrollY } = useScrollMetrics();

  const isCustomPortrait = portraitSrc !== DEFAULT_PORTRAIT;
  const archParallaxY = Math.min(26, scrollY * 0.06);
  const showBackToTop = scrollY > 420;

  useEffect(() => {
    if (!emailCopied) return;
    const timer = window.setTimeout(() => setEmailCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [emailCopied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
    } catch {
      // Clipboard fallback unavailable in restricted iframes
      setEmailCopied(false);
    }
  };

  const handlePortraitChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPortraitSrc(reader.result);
        setPortraitFailed(false);
        try {
          localStorage.setItem(PORTRAIT_STORAGE_KEY, reader.result);
        } catch {
          // Storage quota exceeded; still preview cleanly in session
        }
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleResetPortrait = () => {
    setPortraitSrc(DEFAULT_PORTRAIT);
    setPortraitFailed(false);
    try {
      localStorage.removeItem(PORTRAIT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div id="top" className="min-h-screen w-full bg-[#F3EAE1] text-[#36171A]">
      {/* Hidden photo upload input for swapping default portrait */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handlePortraitChange}
        className="hidden"
        aria-label="Upload your portrait photo"
      />

      <Header
        onOpenResume={() => setResumeOpen(true)}
        scrollProgress={scrollProgress}
      />

      <main className="no-print">
        {/* ============================================================
            BAND 1: EDITORIAL HERO (Warm Ivory Canvas)
            Engineered to scale gracefully from 360px mobile to 1440px+ laptop
           ============================================================ */}
        <section className="relative w-full bg-ivory-paper border-b border-[#36171A]/10">
          <div className="mx-auto max-w-[1200px] px-5 pt-8 pb-0 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12">
            {/* Quiet Editorial Top Rule */}
            <div
              className="animate-hero-up flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[11px] sm:text-xs tracking-[0.16em] text-[#674741]"
              style={{ animationDelay: '60ms' }}
            >
              <span className="shrink-0">AI &amp; Data Science Portfolio</span>
              <div className="hidden sm:flex flex-1 items-center gap-3 px-6">
                <div className="h-px flex-1 bg-[#997060]/40" />
                <DiamondStar className="animate-star-twinkle h-2.5 w-2.5 text-[#997060]" />
                <div className="h-px flex-1 bg-[#997060]/40" />
              </div>
              <div className="flex items-center gap-2 shrink-0 text-left sm:text-right">
                <span>Python</span>
                <span aria-hidden="true">·</span>
                <span>SQL</span>
                <span aria-hidden="true">·</span>
                <span>Power BI</span>
              </div>
            </div>

            {/* Oversized Editorial Masthead */}
            <div
              className="animate-hero-up mt-4 sm:mt-5 text-center select-none"
              style={{ animationDelay: '150ms' }}
            >
              <h1
                className="font-editorial font-light text-[#2D1316] tracking-[0.04em] leading-[0.88] text-balance"
                style={{ fontSize: 'clamp(3.35rem, 13.5vw, 9.75rem)' }}
              >
                PORTFOLIO
              </h1>
            </div>

            {/* Asymmetric Responsive 2-Column Split */}
            <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 items-end gap-10 lg:gap-12">
              {/* Left Column: Editorial Intro & Signature */}
              <div
                className="animate-hero-up lg:col-span-6 pb-8 sm:pb-12 lg:pb-16 text-center lg:text-left"
                style={{ animationDelay: '260ms' }}
              >
                <div className="flex items-center justify-center lg:justify-start gap-3 text-[#997060]">
                  <FlourishDivider className="h-3 w-14" />
                  <span className="text-[11px] sm:text-xs tracking-[0.18em] text-[#674741]">
                    {PROFILE.degree}
                  </span>
                </div>

                <p className="mt-6 mx-auto lg:mx-0 max-w-[50ch] text-[15px] sm:text-base leading-[1.7] text-[#4A2B27]">
                  {PROFILE.summary}
                </p>

                {/* Refined Signature Accent */}
                <div className="mt-7 sm:mt-8">
                  <p className="font-editorial italic font-light text-3xl sm:text-4xl lg:text-[2.65rem] leading-none text-[#8C6555]">
                    {PROFILE.fullName}
                  </p>
                </div>

                {/* Single Primary Focal CTA + Secondary Text Link */}
                <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <a
                    href="#work"
                    className="group/btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#2A1114] px-6 py-2.5 text-xs sm:text-sm font-medium tracking-wide text-[#F4ECE4] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#411C20] hover:shadow-[0_10px_24px_rgba(42,17,20,0.22)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1114]"
                  >
                    <span>Explore Work</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex min-h-[44px] items-center justify-center border-b border-[#36171A]/35 px-1 text-xs sm:text-sm font-medium text-[#36171A] transition-colors duration-200 hover:border-[#2A1114] hover:text-[#2A1114] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A1114]"
                  >
                    View Resume
                  </button>
                </div>
              </div>

              {/* Right Column: Arched Editorial Portrait Frame */}
              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div
                  className="animate-hero-arch group relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px]"
                  style={{ animationDelay: '220ms' }}
                >
                  {/* Outer thin bronze offset arch with gentle scroll parallax */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-3 -top-3 bottom-0 rounded-t-full border border-[#B38C7C]/55 transition-transform duration-300 ease-out"
                    style={{ transform: `translate3d(0, ${archParallaxY}px, 0)` }}
                  />

                  {/* Subtle botanical line-art swaying softly on right edge */}
                  <BotanicalSprig className="animate-gentle-sway pointer-events-none absolute -right-8 sm:-right-12 top-12 hidden sm:block h-36 w-28 text-[#8C6555]" />

                  {/* Locked 4:5 arched frame anchored flush to dark section seam */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full bg-[#2A1114] border-t border-x border-[#D4B4A2]/45 shadow-[0_-12px_40px_rgba(42,17,20,0.12)]">
                    {!portraitFailed ? (
                      <img
                        src={portraitSrc}
                        alt={`Editorial portrait representing ${PROFILE.fullName}`}
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitFailed(true)}
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-burgundy-velvet p-6 text-center text-[#F4ECE4]">
                        <span className="font-editorial text-5xl italic text-[#D9BFB1]">
                          NS
                        </span>
                        <span className="mt-2 text-xs tracking-widest text-[#D9BFB1]">
                          {PROFILE.shortName}
                        </span>
                      </div>
                    )}

                    {/* Quiet upload/reset portrait controls on hover/focus */}
                    <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 opacity-90 sm:opacity-0 sm:transition-opacity sm:duration-200 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm bg-[#1F0B0E]/85 px-3 py-1.5 text-[11px] font-medium text-[#F4ECE4] backdrop-blur-xs transition-colors hover:bg-[#3A171B] whitespace-nowrap cursor-pointer"
                      >
                        <Camera className="h-3.5 w-3.5" />
                        <span>{isCustomPortrait ? 'Change photo' : 'Upload photo'}</span>
                      </button>
                      {isCustomPortrait && (
                        <button
                          type="button"
                          onClick={handleResetPortrait}
                          aria-label="Reset to default portrait"
                          className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-sm bg-[#1F0B0E]/85 text-[#F4ECE4] backdrop-blur-xs transition-colors hover:bg-[#3A171B] cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            BAND 2: FEATURED WORK (Deep Burgundy Velvet)
           ============================================================ */}
        <section
          id="work"
          className="scroll-mt-16 w-full bg-burgundy-velvet py-16 sm:py-20 lg:py-24 text-[#F4ECE4]"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
            {/* Editorial Section Header */}
            <Reveal className="flex flex-col items-center text-center">
              <div className="flex w-full max-w-2xl items-center gap-4 sm:gap-6">
                <div className="h-px flex-1 bg-[#D9BFB1]/35" />
                <DiamondStar className="animate-star-twinkle h-3 w-3 shrink-0 text-[#D9BFB1]" />
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-[0.12em] text-[#F4ECE4] shrink-0">
                  Featured Work
                </h2>
                <DiamondStar className="animate-star-twinkle h-3 w-3 shrink-0 text-[#D9BFB1]" />
                <div className="h-px flex-1 bg-[#D9BFB1]/35" />
              </div>
              <p className="mt-3 text-xs sm:text-sm tracking-[0.08em] text-[#D4BEB2]">
                Selected Data Analytics &amp; Power BI Projects
              </p>
            </Reveal>

            {/* Balanced Centered 2-Column Project Grid with Locked 4:3 Ratio */}
            <div className="mx-auto mt-10 sm:mt-12 grid max-w-4xl grid-cols-1 gap-9 sm:grid-cols-2 lg:gap-12">
              {FEATURED_WORK.map((item, idx) => {
                const failed = Boolean(workImageFailed[item.id]);
                return (
                  <Reveal key={item.id} delayMs={idx * 130} className="h-full">
                    <article className="group flex h-full flex-col">
                      <button
                        type="button"
                        onClick={() => setSelectedWork(item)}
                        className="flex h-full w-full flex-col text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9BFB1]"
                      >
                        {/* Locked 4:3 media container with champagne sheen sweep */}
                        <div className="card-sheen relative aspect-[4/3] w-full overflow-hidden border border-[#D9BFB1]/30 bg-[#1D0B0D] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#D9BFB1]/75 group-hover:shadow-[0_18px_36px_rgba(0,0,0,0.35)]">
                          {!failed ? (
                            <img
                              src={item.image}
                              alt={item.imageAlt}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setWorkImageFailed((prev) => ({
                                  ...prev,
                                  [item.id]: true,
                                }))
                              }
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#36171B] p-6 text-[#D9BFB1]">
                              <BarChart3 className="h-8 w-8 stroke-[1.3]" />
                              <span className="font-editorial text-xl">
                                {item.shortTitle}
                              </span>
                            </div>
                          )}

                          {/* Slide-up hover cue */}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-[#18080A]/90 via-[#18080A]/45 to-transparent pb-4 pt-10 opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#F4ECE4]">
                              <span>Inspect Project</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#D9BFB1]" />
                            </span>
                          </div>
                        </div>

                        {/* Unboxed Centered Editorial Caption */}
                        <div className="mt-5 flex flex-1 flex-col items-center">
                          <h3 className="font-editorial text-xl sm:text-[1.45rem] font-normal tracking-[0.06em] text-[#F4ECE4] transition-colors duration-200 group-hover:text-[#D9BFB1]">
                            {item.shortTitle}
                          </h3>
                          <p className="mt-1.5 text-xs tracking-[0.12em] text-[#D4BEB2]">
                            {item.subtitle}
                          </p>
                        </div>
                      </button>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Subtle Animated Editorial Marquee Ribbon (pauses on hover) */}
        <div
          aria-hidden="true"
          className="marquee-wrapper w-full overflow-hidden border-y border-[#997060]/30 bg-[#1F0B0E] py-3.5 text-[#D9BFB1]"
        >
          <div className="marquee-track flex items-center gap-10 whitespace-nowrap font-editorial text-sm sm:text-base tracking-[0.2em]">
            {[...TOOLKIT, ...TOOLKIT].map((tool, index) => (
              <span key={`${tool.name}-${index}`} className="inline-flex items-center gap-10">
                <span>{tool.name}</span>
                <DiamondStar className="h-2.5 w-2.5 text-[#B38C7C]/75" />
              </span>
            ))}
          </div>
        </div>

        {/* ============================================================
            BAND 3: CAPABILITIES & ACHIEVEMENTS (Warm Ivory Canvas)
           ============================================================ */}
        <section
          id="capabilities"
          className="scroll-mt-16 w-full bg-ivory-paper py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
            <div className="relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-0">
              {/* Left Column: What I Do */}
              <div className="lg:col-span-6 lg:pr-12 xl:pr-16">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-[#997060]/40" />
                  <h2 className="font-editorial text-2xl sm:text-3xl font-normal tracking-[0.1em] text-[#36171A] shrink-0">
                    What I Do
                  </h2>
                  <div className="h-px flex-1 bg-[#997060]/40" />
                </div>

                <ul className="mt-10 space-y-8">
                  {CAPABILITIES.map((cap, idx) => (
                    <Reveal key={cap.id} delayMs={idx * 90}>
                      <li className="group flex items-start gap-5">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#997060]/55 text-[#5A3531] transition-all duration-300 group-hover:scale-105 group-hover:border-[#2A1114] group-hover:bg-[#2A1114] group-hover:text-[#F4ECE4]">
                          <CapabilityIcon type={cap.iconKey} />
                        </div>
                        <div className="pt-0.5">
                          <h3 className="font-editorial text-xl font-semibold tracking-[0.02em] text-[#2A1114]">
                            {cap.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#5C3D38] max-w-[44ch]">
                            {cap.description}
                          </p>
                        </div>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>

              {/* Center Diamond Ornament on Desktop Vertical Divider */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#F3EAE1] py-2 text-[#997060]"
              >
                <DiamondStar className="animate-star-twinkle h-3.5 w-3.5" />
              </div>

              {/* Right Column: Certifications */}
              <div className="border-t border-[#997060]/30 pt-14 lg:border-t-0 lg:border-l lg:border-[#997060]/35 lg:pt-0 lg:col-span-6 lg:pl-12 xl:pl-16">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-[#997060]/40" />
                  <h2 className="font-editorial text-2xl sm:text-3xl font-normal tracking-[0.1em] text-[#36171A] shrink-0">
                    Certifications
                  </h2>
                  <div className="h-px flex-1 bg-[#997060]/40" />
                </div>

                <ul className="mt-10 space-y-8">
                  {ACHIEVEMENTS.map((item, idx) => (
                    <Reveal key={item.id} delayMs={idx * 90 + 60}>
                      <li className="group flex items-start gap-5">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center text-[#8C6555] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#2A1114]">
                          <LaurelWreath className="h-12 w-14" />
                        </div>
                        <div className="pt-0.5">
                          <h3 className="font-editorial text-xl font-semibold tracking-[0.02em] text-[#2A1114]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#5C3D38]">
                            {item.detail}
                            <span className="mx-2 text-[#997060]" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono text-xs tabular-nums text-[#674741]">
                              {item.year}
                            </span>
                          </p>
                        </div>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>

            {/* Dedicated Education Section */}
            <div id="education" className="scroll-mt-20 mt-20 sm:mt-24">
              <Reveal>
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="h-px flex-1 bg-[#997060]/35" />
                  <DiamondStar className="animate-star-twinkle h-2.5 w-2.5 shrink-0 text-[#997060]" />
                  <h2 className="font-editorial text-2xl sm:text-3xl font-normal tracking-[0.12em] text-[#36171A] shrink-0">
                    Education
                  </h2>
                  <DiamondStar className="animate-star-twinkle h-2.5 w-2.5 shrink-0 text-[#997060]" />
                  <div className="h-px flex-1 bg-[#997060]/35" />
                </div>
              </Reveal>

              <Reveal delayMs={100}>
                <div className="group mx-auto mt-10 max-w-3xl border border-[#997060]/35 bg-[#EFE4D8]/65 px-6 py-8 sm:px-10 sm:py-9 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#997060]/70 hover:shadow-[0_14px_32px_rgba(42,17,20,0.08)]">
                  <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#997060]/55 text-[#5A3531] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#2A1114] group-hover:border-[#2A1114] group-hover:text-[#F4ECE4]">
                      <GraduationCap className="h-7 w-7 stroke-[1.4]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-semibold leading-snug text-[#2A1114]">
                        {PROFILE.education.program}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base font-medium text-[#5C3D38]">
                        {PROFILE.education.institution}
                      </p>
                      <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2 border-t border-[#997060]/25 pt-4 text-xs sm:text-sm text-[#4A2B27]">
                        <span>
                          CGPA:{' '}
                          <strong className="font-mono font-medium tabular-nums text-[#2A1114]">
                            {PROFILE.education.cgpa}
                          </strong>
                        </span>
                        <span className="hidden sm:inline text-[#997060]" aria-hidden="true">
                          ·
                        </span>
                        <span>
                          Expected Graduation:{' '}
                          <strong className="font-mono font-medium tabular-nums text-[#2A1114]">
                            {PROFILE.education.expectedGraduation}
                          </strong>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* ============================================================
                BAND 4: CORE TECHNICAL TOOLKIT (All 10 Resume Skills)
               ============================================================ */}
            <div
              id="toolkit"
              className="scroll-mt-20 mt-20 pt-2 sm:mt-24"
            >
              <Reveal>
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="h-px flex-1 bg-[#997060]/35" />
                  <h2 className="font-editorial text-xl sm:text-2xl tracking-[0.14em] text-[#36171A] text-center shrink-0">
                    Core Technical Toolkit
                  </h2>
                  <div className="h-px flex-1 bg-[#997060]/35" />
                </div>
              </Reveal>

              <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 md:grid-cols-5 items-start justify-items-center text-center">
                {TOOLKIT.map((tool, idx) => (
                  <Reveal key={tool.name} delayMs={(idx % 5) * 65}>
                    <div className="toolkit-underline px-2 transition-transform duration-200 hover:-translate-y-0.5 cursor-default">
                      <p className="font-editorial text-lg sm:text-xl font-medium tracking-[0.06em] text-[#4A2B27]">
                        {tool.name}
                      </p>
                      <p className="mt-1 text-[11px] tracking-[0.1em] text-[#674741]">
                        {tool.sublabel}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            BAND 5: CONNECT FOOTER (Deep Burgundy Velvet)
           ============================================================ */}
        <footer
          id="contact"
          className="scroll-mt-16 w-full bg-burgundy-velvet py-16 sm:py-20 text-[#F4ECE4]"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left: Circular Portrait + Signature Caption */}
              <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
                <div className="relative">
                  <div className="aspect-square w-44 sm:w-52 lg:w-56 overflow-hidden rounded-full border border-[#D9BFB1]/50 bg-[#1D0B0D]">
                    {!portraitFailed ? (
                      <img
                        src={portraitSrc}
                        alt={`Portrait of ${PROFILE.fullName}`}
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitFailed(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#36171B] font-editorial text-4xl italic text-[#D9BFB1]">
                        NS
                      </div>
                    )}
                  </div>
                  <p className="mt-3 text-center font-editorial italic font-light text-3xl sm:text-[2.1rem] text-[#E6D4C8]">
                    Let&apos;s Connect
                  </p>
                </div>
              </div>

              {/* Center: Verified Contact Links (NO Phone Number) */}
              <div className="lg:col-span-5">
                <h2 className="font-editorial text-2xl sm:text-[1.9rem] font-normal tracking-[0.08em] text-center lg:text-left text-[#F4ECE4] text-balance">
                  Let&apos;s Build Something Insightful
                </h2>

                <ul className="mt-7 space-y-4">
                  {/* Email + copy action */}
                  <li className="group flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9BFB1]/40 text-[#D9BFB1] transition-all duration-200 group-hover:scale-105 group-hover:border-[#D9BFB1] group-hover:bg-[#D9BFB1]/10">
                      <Mail className="h-4 w-4 stroke-[1.5]" />
                    </span>
                    <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="truncate text-sm text-[#F4ECE4] hover:text-[#D9BFB1] transition-colors"
                      >
                        {PROFILE.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 rounded-sm border border-[#D9BFB1]/30 px-2.5 py-1 text-[11px] text-[#E6D4C8] transition-colors hover:bg-[#D9BFB1]/10 cursor-pointer"
                      >
                        {emailCopied ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </li>

                  {/* Location */}
                  <li className="group flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9BFB1]/40 text-[#D9BFB1] transition-all duration-200 group-hover:scale-105 group-hover:border-[#D9BFB1] group-hover:bg-[#D9BFB1]/10">
                      <MapPin className="h-4 w-4 stroke-[1.5]" />
                    </span>
                    <span className="text-sm text-[#E6D4C8]">
                      {PROFILE.location}
                    </span>
                  </li>

                  {/* LinkedIn */}
                  <li className="group flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9BFB1]/40 text-[#D9BFB1] transition-all duration-200 group-hover:scale-105 group-hover:border-[#D9BFB1] group-hover:bg-[#D9BFB1]/10">
                      <Linkedin className="h-4 w-4 stroke-[1.5]" />
                    </span>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="truncate text-sm text-[#F4ECE4] hover:text-[#D9BFB1] transition-colors"
                    >
                      {PROFILE.linkedinDisplay}
                    </a>
                  </li>

                  {/* GitHub */}
                  <li className="group flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9BFB1]/40 text-[#D9BFB1] transition-all duration-200 group-hover:scale-105 group-hover:border-[#D9BFB1] group-hover:bg-[#D9BFB1]/10">
                      <Github className="h-4 w-4 stroke-[1.5]" />
                    </span>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="truncate text-sm text-[#F4ECE4] hover:text-[#D9BFB1] transition-colors"
                    >
                      {PROFILE.githubDisplay}
                    </a>
                  </li>
                </ul>

                <p className="mt-6 text-xs tracking-[0.1em] text-[#D4BEB2]">
                  Languages: {PROFILE.languages.join(' · ')}
                </p>
              </div>

              {/* Right: Editorial Quote */}
              <div className="lg:col-span-3 border-t border-[#D9BFB1]/20 pt-8 lg:border-t-0 lg:border-l lg:border-[#D9BFB1]/25 lg:pt-2 lg:pl-8">
                <blockquote className="text-center lg:text-left">
                  <span
                    aria-hidden="true"
                    className="font-editorial text-5xl leading-none text-[#C8A695]/65 block -mb-3"
                  >
                    &ldquo;
                  </span>
                  <p className="font-editorial text-lg sm:text-xl leading-relaxed text-[#F4ECE4] italic">
                    Without data, you&apos;re just another person with an opinion.
                  </p>
                  <footer className="mt-4 text-xs tracking-[0.14em] text-[#D4BEB2]">
                    &mdash; W. Edwards Deming
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </footer>

        {/* Bottom Ivory Sign-off Ribbon */}
        <div className="w-full bg-[#F3EAE1] py-5 border-t border-[#36171A]/10">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-5 sm:flex-row sm:px-8 lg:px-12 text-xs text-[#674741]">
            <div className="flex items-center gap-3 tracking-[0.16em]">
              <DiamondStar className="animate-star-twinkle h-2.5 w-2.5 text-[#997060]" />
              <span>Analysis</span>
              <span aria-hidden="true">·</span>
              <span>Precision</span>
              <span aria-hidden="true">·</span>
              <span>Insight</span>
              <DiamondStar className="animate-star-twinkle h-2.5 w-2.5 text-[#997060]" />
            </div>

            <p>© 2026 {PROFILE.fullName}</p>
          </div>
        </div>
      </main>

      {/* Subtle Floating Back-to-Top Medallion */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
        className={`no-print fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#D9BFB1]/55 bg-[#2A1114]/92 text-[#F4ECE4] shadow-lg backdrop-blur-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#411C20] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1114] ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="h-4 w-4 stroke-[1.75]" />
      </button>

      {/* Modals */}
      <ProjectModal item={selectedWork} onClose={() => setSelectedWork(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
