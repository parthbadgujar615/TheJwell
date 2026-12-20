import { useState } from 'react';
import { Sparkles, RotateCw } from 'lucide-react';
import { StarSpark } from './DiamondAtmosphere';

const CUT_PRESETS = [
  { label: 'Ideal Round', angle: 34, facets: 57, fire: 'High Prism', note: 'Balanced return across crown & table.' },
  { label: 'Pear Halo', angle: 128, facets: 58, fire: 'Violet Flash', note: 'Directional brilliance designed for candlelight.' },
  { label: 'Nocturne Step', angle: 242, facets: 50, fire: 'Mirror Hall', note: 'Architectural flashes of deep amethyst and ice.' },
];

export function PrismRefractionLab() {
  const [angle, setAngle] = useState(42);
  const [activeCut, setActiveCut] = useState(0);

  const radians = (angle * Math.PI) / 180;
  const brilliance = Math.round(92 + Math.sin(radians * 2) * 7);
  const dispersion = Math.round(88 + Math.cos(radians * 3) * 10);
  const scintillation = Math.round(90 + Math.sin(radians + 1.1) * 9);
  const hueShift = (255 + (angle * 0.45)) % 360;

  return (
    <section
      id="prism"
      className="relative overflow-hidden py-16 sm:py-24 md:py-32"
    >
      {/* Dynamic aurora glow synced to dial angle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] transition-all duration-300 sm:h-[540px] sm:w-[540px] sm:blur-[110px]"
        style={{
          background: `conic-gradient(from ${angle}deg, rgba(146, 94, 255, 0.36), rgba(244, 178, 224, 0.32), rgba(148, 200, 255, 0.28), rgba(146, 94, 255, 0.36))`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 md:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Interactive Diamond SVG Stage */}
          <div className="lg:col-span-6">
            <div className="glass-silk relative mx-auto flex aspect-square max-w-[340px] items-center justify-center rounded-[2rem] p-6 sm:max-w-[460px] sm:rounded-[2.5rem] sm:p-8">
              {/* Outer concentric rings */}
              <div
                className="pointer-events-none absolute inset-5 rounded-full border border-violet-500/20 sm:inset-6"
                style={{ transform: `rotate(${angle * 0.4}deg)` }}
              />
              <div
                className="pointer-events-none absolute inset-10 rounded-full border border-dashed border-violet-600/25 sm:inset-12"
                style={{ transform: `rotate(${-angle * 0.6}deg)` }}
              />

              {/* Live light rays */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]"
              >
                <div
                  className="absolute top-1/2 left-1/2 h-[140%] w-20 -translate-x-1/2 -translate-y-1/2 opacity-35 blur-xl transition-transform duration-150 sm:w-24"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                    background: `linear-gradient(180deg, transparent, hsla(${hueShift}, 90%, 74%, 0.9), transparent)`,
                  }}
                />
                <div
                  className="absolute top-1/2 left-1/2 h-[130%] w-8 -translate-x-1/2 -translate-y-1/2 opacity-45 blur-md transition-transform duration-150 sm:w-10"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle + 60}deg)`,
                    background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.95), transparent)',
                  }}
                />
              </div>

              {/* Rotating Geometric Diamond Blueprint */}
              <svg
                viewBox="0 0 260 260"
                className="relative z-10 h-48 w-48 drop-shadow-[0_24px_38px_rgba(78,34,158,0.28)] transition-transform duration-150 sm:h-64 sm:w-64 md:h-72 md:w-72"
                style={{ transform: `rotate(${angle * 0.5}deg)` }}
              >
                <defs>
                  <linearGradient id="facetA" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                    <stop offset="50%" stopColor="#d9c6ff" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#6c31c4" stopOpacity="0.55" />
                  </linearGradient>
                  <linearGradient id="facetB" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f8d8ee" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#a97aff" stopOpacity="0.55" />
                  </linearGradient>
                </defs>

                {/* Outer octagon */}
                <polygon
                  points="130,18 209,51 242,130 209,209 130,242 51,209 18,130 51,51"
                  fill="url(#facetA)"
                  stroke="#3b126e"
                  strokeWidth="1.2"
                  strokeOpacity="0.55"
                />
                {/* Alternating star facets */}
                <polygon
                  points="130,38 195,90 175,180 85,180 65,90"
                  fill="url(#facetB)"
                  stroke="#3b126e"
                  strokeWidth="0.9"
                  strokeOpacity="0.45"
                  opacity="0.7"
                />
                {/* Inner crown table */}
                <polygon
                  points="130,72 171,89 188,130 171,171 130,188 89,171 72,130 89,89"
                  fill="rgba(255,255,255,0.62)"
                  stroke="#2d0d59"
                  strokeWidth="1.25"
                />
                {/* Radial culet lines */}
                {[
                  [130, 18, 130, 72],
                  [209, 51, 171, 89],
                  [242, 130, 188, 130],
                  [209, 209, 171, 171],
                  [130, 242, 130, 188],
                  [51, 209, 89, 171],
                  [18, 130, 72, 130],
                  [51, 51, 89, 89],
                ].map(([x1, y1, x2, y2], idx) => (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#3b126e"
                    strokeWidth="1"
                    strokeOpacity="0.45"
                  />
                ))}
                {/* Center inner prism */}
                <polygon
                  points="130,98 158,130 130,162 102,130"
                  fill="#ffffff"
                  fillOpacity="0.82"
                  stroke="#5f27b5"
                  strokeWidth="1"
                />
              </svg>

              {/* Orbiting twinkle stars */}
              <StarSpark className="animate-twinkle absolute top-10 right-12 h-5 w-5 text-violet-700" />
              <StarSpark
                className="animate-twinkle absolute bottom-12 left-10 h-4 w-4 text-fuchsia-500"
                style={{ animationDelay: '1.2s' }}
              />
              <span className="glass-silk absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[10px] font-medium tracking-[0.2em] text-violet-950 uppercase sm:bottom-5 sm:px-4 sm:text-[11px]">
                Angle {angle}° · {CUT_PRESETS[activeCut].facets} Facets
              </span>
            </div>
          </div>

          {/* Right: Controls & Optical Telemetry */}
          <div className="lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-700/15 bg-white/60 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-violet-900 uppercase backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-violet-700" />
              Interactive Optical Study
            </div>

            <h2 className="font-display text-4xl leading-[1.06] text-violet-950 sm:text-5xl md:text-6xl">
              Bend light across <em className="text-iridescent font-normal italic">every facet</em>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-violet-900/75">
              Rather than static product photography, every ORLUNE stone is mapped for twilight
              dispersion. Rotate the incidence angle below to inspect live brilliance, fire, and
              scintillation across our signature cuts.
            </p>

            {/* Cut Preset Pills */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {CUT_PRESETS.map((preset, i) => (
                <button
                  key={preset.label}
                  onClick={() => {
                    setActiveCut(i);
                    setAngle(preset.angle);
                  }}
                  className={`rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 ${
                    activeCut === i
                      ? 'bg-[#2a0e54] text-white shadow-[0_12px_28px_-10px_rgba(42,14,84,0.65)]'
                      : 'border border-violet-900/15 bg-white/65 text-violet-900 hover:bg-white'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Interactive Slider */}
            <div className="glass-silk mt-8 rounded-3xl p-6">
              <div className="mb-3 flex items-center justify-between text-xs tracking-[0.18em] text-violet-900 uppercase">
                <span className="inline-flex items-center gap-2 font-medium">
                  <RotateCw className="h-3.5 w-3.5" /> Light Incidence Angle
                </span>
                <span className="font-display text-lg font-medium italic text-violet-950">
                  {angle}°
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                aria-label="Rotate diamond light incidence angle"
                className="prism-slider"
              />
              <p className="mt-3 text-xs text-violet-900/65">{CUT_PRESETS[activeCut].note}</p>

              {/* Optical Meter Bars */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-4">
                {[
                  { label: 'Brilliance', value: brilliance },
                  { label: 'Dispersion', value: dispersion },
                  { label: 'Scintillation', value: scintillation },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-2xl bg-white/60 p-2.5 sm:p-3.5">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                      <span className="text-[9px] font-medium tracking-[0.12em] text-violet-900/70 uppercase sm:text-[10px] sm:tracking-[0.18em]">
                        {metric.label}
                      </span>
                      <span className="font-display text-lg text-violet-950 sm:text-xl">{metric.value}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-violet-200/70 sm:mt-2.5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-900 via-violet-500 to-fuchsia-400 transition-all duration-300"
                        style={{ width: `${metric.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
