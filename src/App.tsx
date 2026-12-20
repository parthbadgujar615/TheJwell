import { useEffect, useState, useRef } from 'react';
import { ArrowUpRight, Sparkles, ArrowUp, Gem, Eye, Menu, X } from 'lucide-react';
import {
  VAULT_PIECES,
  PRISM_WORLDS,
  LOOKBOOK_FRAMES,
  MARQUEE_ITEMS,
} from './data/showcase';
import { SparkleCanvas, DiamondCursor, StarSpark } from './components/DiamondAtmosphere';
import { TiltPrismCard } from './components/TiltPrismCard';
import { PrismRefractionLab } from './components/PrismRefractionLab';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';

const NAV_LINKS = [
  { label: 'Worlds', href: '#worlds' },
  { label: 'The Vault', href: '#vault' },
  { label: 'Refraction', href: '#prism' },
  { label: 'Lookbook', href: '#lookbook' },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeVault, setActiveVault] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement | null>(null);

  const currentPiece = VAULT_PIECES[activeVault];

  // Pre-warm vault images for instant 0ms tab switching
  useEffect(() => {
    VAULT_PIECES.forEach((piece) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = piece.image;
    });
  }, []);

  // Lock body scroll & handle Escape when mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  // Scroll tracking & fast IntersectionObserver reveal
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.round((y / max) * 100)) : 0);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  // Smooth mouse parallax in hero
  const onHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x, y });
  };

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#1b0b34]">
      {/* Ambient floating star-dust canvas & magnetic diamond cursor */}
      <SparkleCanvas />
      <DiamondCursor />

      {/* Right-edge floating prism scroll rail */}
      <div
        aria-hidden="true"
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        <span className="text-[10px] font-medium tracking-[0.2em] text-violet-900/60 [writing-mode:vertical-rl]">
          {String(scrollPct).padStart(2, '0')}%
        </span>
        <div className="relative h-28 w-[2px] overflow-hidden rounded-full bg-violet-900/15">
          <div
            className="w-full rounded-full bg-gradient-to-b from-violet-500 via-fuchsia-400 to-violet-900 transition-[height] duration-100"
            style={{ height: `${scrollPct}%` }}
          />
        </div>
        <StarSpark className="animate-twinkle h-3.5 w-3.5 text-violet-700/75" />
      </div>

      {/* Floating Liquid-Glass Navigation */}
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled ? 'px-4 pt-3 sm:px-6' : 'px-4 pt-5 sm:px-8'
        }`}
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-300 sm:px-7 ${
            scrolled
              ? 'glass-silk shadow-[0_18px_50px_-20px_rgba(45,13,89,0.28)]'
              : 'border border-white/55 bg-white/40 backdrop-blur-md'
          }`}
        >
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-violet-950"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#240a4a] text-violet-100 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-105">
              <Gem className="h-3.5 w-3.5" />
            </span>
            <span className="font-display text-xl tracking-[0.18em]">ORLUNE</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-xs font-medium tracking-[0.2em] text-violet-950/75 uppercase transition-colors duration-200 hover:text-violet-950 after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-violet-700 after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#vault"
              className="btn-sheen hidden items-center gap-2 rounded-full bg-[#240a4a] px-5 py-2 text-[11px] font-medium tracking-[0.2em] text-violet-50 uppercase shadow-[0_10px_28px_-10px_rgba(45,13,89,0.7)] transition-transform duration-200 hover:scale-[1.04] hover:bg-[#3a1572] sm:inline-flex"
            >
              Enter Vault
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-900/15 bg-white/80 text-violet-950 shadow-sm transition active:scale-95 md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Proper Full-Height Mobile Side Drawer (zero overlap / zero bleed) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[95] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Solid frosted dark scrim */}
          <div
            onClick={() => setMenuOpen(false)}
            className="animate-fade-in fixed inset-0 bg-[#0d051c]/65 backdrop-blur-sm"
          />

          {/* Right slide-in panel */}
          <aside className="animate-drawer-in fixed top-0 right-0 bottom-0 flex w-[84vw] max-w-[330px] flex-col justify-between border-l border-violet-200/60 bg-gradient-to-b from-[#faf7ff] via-[#f2ebff] to-[#e9ddff] p-6 shadow-[-24px_0_70px_-16px_rgba(16,6,34,0.5)]">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-violet-900/10 pb-5">
                <div className="flex items-center gap-2.5 text-violet-950">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#240a4a] text-violet-100">
                    <Gem className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-display text-lg font-medium tracking-[0.16em]">
                    ORLUNE
                  </span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-900/15 bg-white text-violet-950 shadow-sm transition active:scale-95"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Numbered Navigation Links */}
              <nav className="mt-6 flex flex-col gap-2">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between rounded-2xl border border-transparent bg-white/55 px-4 py-3.5 text-violet-950 transition hover:border-violet-300/70 hover:bg-white active:scale-[0.98]"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-sm italic text-violet-600">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium tracking-[0.12em] uppercase">
                        {link.label}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-violet-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </nav>

              {/* Drawer CTA */}
              <a
                href="#vault"
                onClick={() => setMenuOpen(false)}
                className="btn-sheen mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#210945] px-5 py-3.5 text-xs font-medium tracking-[0.18em] text-white uppercase shadow-[0_14px_30px_-10px_rgba(33,9,69,0.55)]"
              >
                Enter The Vault
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Drawer Footer */}
            <div className="border-t border-violet-900/10 pt-5">
              <p className="font-display text-base italic text-violet-900">
                Haute Joaillerie in Silk &amp; Light
              </p>
              <p className="mt-1 text-[11px] font-medium tracking-[0.14em] text-violet-800/60 uppercase">
                Nocturne Collection · 2026
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* ================================================================
          HERO — SILK LAVENDER, ORBITAL LIGHT & FLOATING JEWEL PORTALS
      ================================================================ */}
      <section
        id="top"
        ref={heroRef}
        onMouseMove={onHeroMove}
        className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-32"
      >
        {/* Layered Silk Aurora Blobs */}
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full bg-[#cdb4ff]/58 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute top-1/4 -right-28 h-[480px] w-[480px] rounded-full bg-[#f4c6e5]/55 blur-[110px]"
          style={{ animationDelay: '-4s' }}
        />
        <div
          aria-hidden="true"
          className="animate-glow-pulse pointer-events-none absolute bottom-0 left-1/3 h-[340px] w-[640px] rounded-full bg-[#d6c2ff]/42 blur-[95px]"
        />

        {/* Delicate draped silk SVG wave */}
        <svg
          viewBox="0 0 1440 320"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 w-full opacity-45"
        >
          <path
            fill="url(#silkWave)"
            d="M0,192L60,176C120,160,240,128,360,138.7C480,149,600,203,720,197.3C840,192,960,128,1080,117.3C1200,107,1320,149,1380,170.7L1440,192L1440,320L0,320Z"
          />
          <defs>
            <linearGradient id="silkWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d8c3ff" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#f8e5f3" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#c9b1ff" stopOpacity="0.55" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-6">
            <div className="animate-hero-rise inline-flex items-center gap-2.5 rounded-full border border-violet-800/15 bg-white/70 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.22em] text-violet-900 uppercase backdrop-blur-md sm:px-4 sm:text-[11px] sm:tracking-[0.26em]">
              <Sparkles className="h-3.5 w-3.5 text-violet-700" />
              Autumn / Nocturne Atelier
            </div>

            <h1 className="font-display animate-hero-rise delay-1 relative mt-6 text-[clamp(2.7rem,10.8vw,6.2rem)] leading-[0.98] font-medium tracking-[-0.02em] text-[#1c0938] sm:mt-7 sm:leading-[0.96]">
              <span className="block">Jewellery</span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-0 sm:gap-4">
                <em className="text-iridescent font-medium italic">draped</em>
                <span className="font-sans-ui text-sm font-normal tracking-[0.16em] text-violet-900/70 uppercase sm:text-lg sm:tracking-[0.2em]">
                  in silk
                </span>
              </span>
              <span className="block">&amp; refracted light.</span>
            </h1>

            <p className="animate-hero-rise delay-2 mt-5 max-w-lg text-[15px] leading-relaxed font-normal text-violet-950/80 sm:mt-7 sm:text-lg">
              Forget warm clichés. ORLUNE reimagines haute joaillerie in iridescent lavender
              velvet, brushed platinum, and D-flawless fire engineered for twilight motion.
            </p>

            {/* CTA Pair */}
            <div className="animate-hero-rise delay-3 mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#vault"
                className="btn-sheen group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#210945] px-7 py-3.5 text-xs font-medium tracking-[0.22em] text-white uppercase shadow-[0_20px_44px_-14px_rgba(33,9,69,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3a1572] sm:w-auto sm:px-8 sm:py-4"
              >
                Explore The Vault
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#prism"
                className="btn-sheen glass-silk inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-medium tracking-[0.2em] text-violet-950 uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/95 sm:w-auto sm:py-4"
              >
                <Sparkles className="h-3.5 w-3.5 text-violet-700" />
                Optical Prism Lab
              </a>
            </div>

            {/* Minimal Editorial Spec Strip */}
            <div className="animate-hero-rise delay-4 mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-violet-900/12 pt-5 sm:mt-12 sm:gap-6 sm:pt-6">
              {[
                { val: '57', label: 'Cut Facets' },
                { val: '950', label: 'Platinum' },
                { val: '160h', label: 'Hand Bench' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl text-violet-950 sm:text-3xl">
                    {stat.val}
                  </div>
                  <div className="mt-0.5 text-[10px] tracking-[0.2em] text-violet-900/60 uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Layered 3D Orbital Showcase */}
          <div className="animate-hero-portal relative flex flex-col items-center justify-center sm:min-h-[540px] lg:col-span-6">
            {/* Rotating Orbital Halo Ring */}
            <svg
              viewBox="0 0 480 480"
              aria-hidden="true"
              className="animate-orbit pointer-events-none absolute top-0 h-[310px] w-[310px] opacity-65 sm:top-auto sm:h-[490px] sm:w-[490px]"
            >
              <ellipse
                cx="240"
                cy="240"
                rx="222"
                ry="168"
                fill="none"
                stroke="#4f1f96"
                strokeOpacity="0.32"
                strokeWidth="1"
                strokeDasharray="6 10"
              />
              <circle cx="240" cy="72" r="4" fill="#6e35c7" />
              <circle cx="445" cy="280" r="3" fill="#c06ea8" />
            </svg>

            {/* Center Arched Hero Portal */}
            <div
              className="relative z-10 w-[265px] transition-transform duration-150 ease-out sm:w-[320px] md:w-[345px]"
              style={{
                transform: `translate3d(${mouse.x * -22}px, ${mouse.y * -16}px, 0)`,
              }}
            >
              <div className="relative overflow-hidden rounded-t-[180px] rounded-b-[2rem] border border-white/85 bg-white/45 p-2.5 shadow-[0_36px_90px_-24px_rgba(52,16,102,0.44)] backdrop-blur-xl">
                <div className="img-shimmer relative aspect-[3/4] overflow-hidden rounded-t-[170px] rounded-b-[1.5rem]">
                  <img
                    src="/images/hero.webp"
                    alt="Orlune haute joaillerie editorial portrait"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240a4a]/65 via-transparent to-violet-200/15" />
                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between text-white">
                    <div>
                      <p className="text-[10px] tracking-[0.22em] text-violet-200 uppercase">
                        No. 01 · Hero Study
                      </p>
                      <p className="font-display text-lg italic">L’Aurore en Soie</p>
                    </div>
                    <StarSpark className="animate-twinkle h-5 w-5 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Left Jewel Card (Ring) */}
            <button
              onClick={() =>
                setLightbox({
                  title: VAULT_PIECES[1].name,
                  tag: VAULT_PIECES[1].frenchTag,
                  image: VAULT_PIECES[1].image,
                  description: VAULT_PIECES[1].note,
                  meta: `${VAULT_PIECES[1].metal} · ${VAULT_PIECES[1].carat}`,
                })
              }
              className="animate-float-slow glass-silk absolute bottom-8 -left-1 z-20 hidden w-40 overflow-hidden rounded-3xl p-2 text-left transition-transform duration-200 hover:scale-105 sm:block sm:w-44 lg:-left-6"
              style={{
                transform: `translate3d(${mouse.x * 26}px, ${mouse.y * 18}px, 0)`,
              }}
            >
              <div className="img-shimmer aspect-square overflow-hidden rounded-2xl">
                <img
                  src="/images/ring.webp"
                  alt="Solstice Cathedral Ring"
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="px-2 pt-2.5 pb-1">
                <p className="text-[9px] font-medium tracking-[0.2em] text-violet-800/70 uppercase">
                  Solitaire
                </p>
                <p className="font-display text-sm text-violet-950">Solstice Ring</p>
              </div>
            </button>

            {/* Floating Right Jewel Card (Earrings) */}
            <button
              onClick={() =>
                setLightbox({
                  title: VAULT_PIECES[2].name,
                  tag: VAULT_PIECES[2].frenchTag,
                  image: VAULT_PIECES[2].image,
                  description: VAULT_PIECES[2].note,
                  meta: `${VAULT_PIECES[2].metal} · ${VAULT_PIECES[2].carat}`,
                })
              }
              className="animate-float-reverse glass-silk absolute top-10 -right-1 z-20 hidden w-36 overflow-hidden rounded-3xl p-2 text-left transition-transform duration-200 hover:scale-105 sm:block sm:w-40 lg:-right-4"
              style={{
                transform: `translate3d(${mouse.x * 30}px, ${mouse.y * -18}px, 0)`,
              }}
            >
              <div className="img-shimmer aspect-square overflow-hidden rounded-2xl">
                <img
                  src="/images/earrings.webp"
                  alt="Vespera Tear Earrings"
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="px-2 pt-2.5 pb-1">
                <p className="text-[9px] font-medium tracking-[0.2em] text-violet-800/70 uppercase">
                  Lumière
                </p>
                <p className="font-display text-sm text-violet-950">Vespera Drops</p>
              </div>
            </button>

            {/* Mobile-only compact dual jewel strip */}
            <div className="mt-5 grid w-full max-w-[330px] grid-cols-2 gap-3 sm:hidden">
              <button
                onClick={() =>
                  setLightbox({
                    title: VAULT_PIECES[1].name,
                    tag: VAULT_PIECES[1].frenchTag,
                    image: VAULT_PIECES[1].image,
                    description: VAULT_PIECES[1].note,
                    meta: `${VAULT_PIECES[1].metal} · ${VAULT_PIECES[1].carat}`,
                  })
                }
                className="glass-silk flex items-center gap-2.5 rounded-2xl p-2 text-left active:scale-95"
              >
                <img
                  src="/images/ring.webp"
                  alt="Solstice Ring"
                  loading="eager"
                  decoding="async"
                  className="h-12 w-12 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <p className="text-[8px] font-medium tracking-[0.18em] text-violet-800/70 uppercase">
                    Solitaire
                  </p>
                  <p className="font-display truncate text-xs text-violet-950">Solstice</p>
                </div>
              </button>

              <button
                onClick={() =>
                  setLightbox({
                    title: VAULT_PIECES[2].name,
                    tag: VAULT_PIECES[2].frenchTag,
                    image: VAULT_PIECES[2].image,
                    description: VAULT_PIECES[2].note,
                    meta: `${VAULT_PIECES[2].metal} · ${VAULT_PIECES[2].carat}`,
                  })
                }
                className="glass-silk flex items-center gap-2.5 rounded-2xl p-2 text-left active:scale-95"
              >
                <img
                  src="/images/earrings.webp"
                  alt="Vespera Drops"
                  loading="eager"
                  decoding="async"
                  className="h-12 w-12 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <p className="text-[8px] font-medium tracking-[0.18em] text-violet-800/70 uppercase">
                    Lumière
                  </p>
                  <p className="font-display truncate text-xs text-violet-950">Vespera</p>
                </div>
              </button>
            </div>

            {/* Decorative Star Sparkles */}
            <StarSpark className="animate-twinkle absolute top-14 left-12 h-6 w-6 text-violet-800/75" />
            <StarSpark
              className="animate-twinkle absolute right-14 bottom-12 h-5 w-5 text-fuchsia-500/85"
              style={{ animationDelay: '1.1s' }}
            />
          </div>
        </div>
      </section>

      {/* ================================================================
          DUAL-DIRECTION KINETIC MARQUEE (DEEP OBSIDIAN PLUM)
      ================================================================ */}
      <section className="relative overflow-hidden bg-[#130829] py-5 text-violet-100">
        <div className="animate-marquee-left items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-10 text-xs font-medium tracking-[0.34em] whitespace-nowrap text-violet-200/85 uppercase"
            >
              <span>{item}</span>
              <StarSpark className="h-3 w-3 text-violet-400" />
            </span>
          ))}
        </div>
      </section>

      {/* ================================================================
          PRISM WORLDS — ASYMMETRIC HOLOGRAPHIC TILT GALLERY
      ================================================================ */}
      <section id="worlds" className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32">
        <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] text-violet-800/75 uppercase">
              Curated Chapters · 2026
            </p>
            <h2 className="font-display mt-3 text-4xl leading-[1.04] text-[#1c0938] sm:text-5xl md:text-6xl">
              Five Worlds of <em className="text-iridescent font-normal italic">Radiance</em>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-violet-950/70">
            Hover across each chapter to shift the holographic light reflection, or open any
            plate to inspect the full studio study.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {PRISM_WORLDS.map((world, idx) => (
            <TiltPrismCard
              key={world.id}
              intensity={idx < 2 ? 7 : 10}
              onClick={() =>
                setLightbox({
                  title: world.title,
                  tag: world.tag,
                  image: world.image,
                  description: world.description,
                  meta: `Chapter ${world.index} · ${world.pieceCount}`,
                })
              }
              className={`reveal reveal-d${(idx % 3) + 1} group cursor-pointer overflow-hidden rounded-[2rem] border border-white/80 bg-white/50 shadow-[0_26px_70px_-28px_rgba(45,13,89,0.3)] backdrop-blur-md ${world.span}`}
            >
              <div className={`img-shimmer relative w-full overflow-hidden ${idx < 2 ? 'aspect-[16/10]' : 'aspect-[4/5]'}`}>
                <img
                  src={world.image}
                  alt={world.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16082d]/85 via-[#16082d]/15 to-transparent transition-opacity duration-300" />

                {/* Top Floating Badge */}
                <div className="absolute top-5 right-5 left-5 flex items-center justify-between">
                  <span className="rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-[10px] font-medium tracking-[0.22em] text-white uppercase backdrop-blur-md">
                    {world.tag}
                  </span>
                  <span className="font-display text-2xl italic text-white/85">
                    {world.index}
                  </span>
                </div>

                {/* Bottom Glass Caption */}
                <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                  <div className="text-white transition-transform duration-300 group-hover:-translate-y-0.5">
                    <p className="text-[10px] tracking-[0.22em] text-violet-200/85 uppercase">
                      {world.pieceCount}
                    </p>
                    <h3 className="font-display mt-1 text-2xl sm:text-3xl">
                      {world.title}
                    </h3>
                    <p className="mt-1 text-xs text-violet-100/80 sm:text-sm">
                      {world.subtitle}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-all duration-200 group-hover:scale-110 group-hover:bg-white group-hover:text-violet-950">
                    <Eye className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </TiltPrismCard>
          ))}
        </div>
      </section>

      {/* ================================================================
          THE DEEP VELVET VAULT — INTERACTIVE PIECE SWITCHER
      ================================================================ */}
      <section
        id="vault"
        className="relative overflow-hidden bg-gradient-to-b from-[#120728] via-[#1a0b38] to-[#0f0621] py-16 text-violet-50 sm:py-24 md:py-32"
      >
        {/* Ambient Piece-Reactive Halo */}
        <div
          aria-hidden="true"
          className="animate-glow-pulse pointer-events-none absolute top-1/2 left-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-colors duration-500"
          style={{ background: currentPiece.glow }}
        />

        {/* Delicate Rotating Geometry behind Vault */}
        <svg
          viewBox="0 0 600 600"
          aria-hidden="true"
          className="animate-orbit-fast pointer-events-none absolute top-1/2 left-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 opacity-22"
        >
          <circle cx="300" cy="300" r="245" fill="none" stroke="#c8b0ff" strokeWidth="0.8" strokeDasharray="4 14" />
          <polygon points="300,60 540,300 300,540 60,300" fill="none" stroke="#e4d4ff" strokeWidth="0.7" />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-white/5 px-4 py-1.5 text-[10px] tracking-[0.26em] text-violet-200 uppercase">
                <Gem className="h-3 w-3" />
                The Velvet Ring Box
              </div>
              <h2 className="font-display mt-4 text-4xl leading-[1.04] sm:text-5xl md:text-6xl">
                Inside the <em className="text-pearl-shimmer font-normal italic">Nocturne Vault</em>
              </h2>
            </div>

            {/* Selector Tabs */}
            <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              {VAULT_PIECES.map((piece, i) => (
                <button
                  key={piece.id}
                  onClick={() => setActiveVault(i)}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-[10px] font-medium tracking-[0.18em] whitespace-nowrap uppercase transition-all duration-200 sm:px-5 sm:text-[11px] sm:tracking-[0.2em] ${
                    activeVault === i
                      ? 'scale-[1.03] bg-white text-[#1a0b38] shadow-[0_0_32px_rgba(200,176,255,0.55)]'
                      : 'border border-violet-200/20 bg-white/5 text-violet-200/80 hover:bg-white/15'
                  }`}
                >
                  {piece.index} · {piece.category}
                </button>
              ))}
            </div>
          </div>

          {/* Active Vault Display */}
          <div
            key={currentPiece.id}
            className="animate-vault-enter grid items-center gap-10 lg:grid-cols-12"
          >
            {/* Image Showcase */}
            <div className="lg:col-span-6">
              <div className="glass-velvet relative mx-auto max-w-[500px] overflow-hidden rounded-[2.5rem] p-3">
                <div className="img-shimmer relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                  <img
                    src={currentPiece.image}
                    alt={currentPiece.name}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120726]/75 via-transparent to-transparent" />
                  <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between">
                    <span className="rounded-full border border-white/25 bg-black/35 px-3.5 py-1 text-[10px] tracking-[0.22em] text-violet-100 uppercase backdrop-blur-md">
                      {currentPiece.origin}
                    </span>
                    <button
                      onClick={() =>
                        setLightbox({
                          title: currentPiece.name,
                          tag: currentPiece.frenchTag,
                          image: currentPiece.image,
                          description: currentPiece.note,
                          meta: `${currentPiece.metal} · ${currentPiece.carat}`,
                        })
                      }
                      className="btn-sheen inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-[10px] font-medium tracking-[0.18em] text-[#1a0b38] uppercase transition hover:scale-105 hover:bg-white"
                    >
                      Inspect <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Piece Details & Animated Indices */}
            <div className="lg:col-span-6">
              <p
                className="text-xs font-medium tracking-[0.28em] uppercase"
                style={{ color: currentPiece.accent }}
              >
                Edition {currentPiece.index} · {currentPiece.frenchTag}
              </p>
              <h3 className="font-display mt-3 text-4xl leading-tight text-white sm:text-5xl">
                {currentPiece.name}
              </h3>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-violet-100/75">
                {currentPiece.note}
              </p>

              {/* Spec Grid */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="glass-velvet rounded-2xl p-4 transition-transform duration-200 hover:-translate-y-0.5">
                  <p className="text-[10px] tracking-[0.22em] text-violet-300/70 uppercase">
                    Alloy Structure
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-white">{currentPiece.metal}</p>
                </div>
                <div className="glass-velvet rounded-2xl p-4 transition-transform duration-200 hover:-translate-y-0.5">
                  <p className="text-[10px] tracking-[0.22em] text-violet-300/70 uppercase">
                    Primary Stone
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    {currentPiece.stone} ({currentPiece.carat})
                  </p>
                </div>
              </div>

              {/* Animated Optical Bars */}
              <div className="mt-8 space-y-4">
                {[
                  { label: 'Brilliance Index', value: currentPiece.specs.brilliance },
                  { label: 'Clarity Grade', value: currentPiece.specs.clarity },
                  { label: 'Archive Rarity', value: currentPiece.specs.rarity },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs tracking-[0.18em] text-violet-200/80 uppercase">
                      <span>{bar.label}</span>
                      <span className="font-display text-lg text-white">{bar.value}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full transition-all duration-500 ease-out"
                        style={{
                          width: `${bar.value}%`,
                          background: `linear-gradient(90deg, #8a56e8, ${currentPiece.accent}, #ffffff)`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          INTERACTIVE OPTICAL REFRACTION LAB
      ================================================================ */}
      <PrismRefractionLab />

      {/* ================================================================
          REVERSE MARQUEE RIBBON
      ================================================================ */}
      <section className="overflow-hidden border-y border-violet-900/10 bg-white/50 py-4 backdrop-blur-md">
        <div className="animate-marquee-right items-center gap-12">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].reverse().map((item, i) => (
            <span
              key={i}
              className="font-display inline-flex items-center gap-12 text-lg italic whitespace-nowrap text-violet-900/75"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-violet-500/60" />
            </span>
          ))}
        </div>
      </section>

      {/* ================================================================
          STAGGERED EDITORIAL LOOKBOOK
      ================================================================ */}
      <section id="lookbook" className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32">
        <div className="reveal mb-14 max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.26em] text-violet-800/75 uppercase">
            Maison Lookbook · Visual Plates
          </p>
          <h2 className="font-display mt-3 text-4xl leading-[1.04] text-[#1c0938] sm:text-5xl md:text-6xl">
            Studies in <em className="text-iridescent font-normal italic">Stillness &amp; Fire</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {LOOKBOOK_FRAMES.map((frame, idx) => (
            <article
              key={frame.id}
              onClick={() =>
                setLightbox({
                  title: frame.title,
                  tag: frame.edition,
                  image: frame.image,
                  description: frame.caption,
                })
              }
              data-cursor="interactive"
              className={`reveal reveal-d${(idx % 3) + 1} group cursor-pointer ${frame.offsetClass ?? ''}`}
            >
              <div className="glass-silk overflow-hidden rounded-[2rem] p-2.5 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_32px_70px_-24px_rgba(59,18,110,0.34)]">
                <div className={`img-shimmer relative overflow-hidden rounded-[1.5rem] ${frame.aspect}`}>
                  <img
                    src={frame.image}
                    alt={frame.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-106"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#190933]/70 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute top-4 left-4 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[9px] font-medium tracking-[0.22em] text-white uppercase backdrop-blur-md">
                    {frame.edition}
                  </span>
                </div>
                <div className="px-3 pt-4 pb-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl text-violet-950">{frame.title}</h3>
                    <ArrowUpRight className="h-4 w-4 text-violet-700 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-violet-900/70">
                    {frame.caption}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================================================================
          MONUMENTAL VELVET FOOTER
      ================================================================ */}
      <footer className="relative overflow-hidden bg-[#100622] pt-24 pb-10 text-violet-100">
        <div
          aria-hidden="true"
          className="animate-glow-pulse pointer-events-none absolute -top-28 left-1/2 h-[380px] w-[780px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 pb-14 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] tracking-[0.28em] text-violet-300/75 uppercase">
                Haute Joaillerie · UI Showcase
              </p>
              <h2 className="font-display mt-3 max-w-xl text-4xl leading-[1.06] sm:text-5xl">
                Designed to feel like <em className="text-pearl-shimmer italic">silk catching starlight.</em>
              </h2>
            </div>

            <a
              href="#top"
              className="btn-sheen group inline-flex items-center gap-3 rounded-full border border-violet-200/25 bg-white/10 px-6 py-3.5 text-xs font-medium tracking-[0.22em] text-white uppercase backdrop-blur-md transition duration-200 hover:bg-white hover:text-[#14082b]"
            >
              Back to Zenith
              <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 text-[11px] tracking-[0.22em] text-violet-300/60 uppercase sm:flex-row">
            <span>© 2026 ORLUNE Maison — Crafted Frontend Experience</span>
            <div className="flex gap-6">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Monumental Edge-to-Edge Watermark */}
          <div
            aria-hidden="true"
            className="font-display pointer-events-none mt-10 select-none text-center text-[clamp(3.2rem,19vw,15rem)] leading-[0.84] tracking-[0.1em] text-white/[0.045] sm:mt-12 sm:tracking-[0.12em]"
          >
            ORLUNE
          </div>
        </div>
      </footer>

      {/* Frosted Velvet Gallery Lightbox */}
      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
