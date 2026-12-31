import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Compass, HeartPulse, UtensilsCrossed,
  Wrench, GraduationCap, ChevronDown,
} from 'lucide-react';

const TRUST_ITEMS = [
  { icon: HeartPulse,       label: 'Nursing & Healthcare' },
  { icon: UtensilsCrossed,  label: 'Chef & Culinary' },
  { icon: Wrench,           label: 'Engineering & Tech' },
  { icon: GraduationCap,    label: 'Study & Ausbildung' },
];

const STATS = [
  { num: '3',    label: 'Core Career Pathways' },
  { num: 'A1–B2', label: 'German Language Support' },
  { num: '100%', label: 'Verified Employers' },
  { num: '6',    label: 'Step Recruitment Process' },
];

export const Hero = () => {
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const children = el.querySelectorAll('[data-animate]');
    children.forEach((child, i) => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(32px)';
      child.style.transition = `opacity 0.75s ease ${i * 0.15}s, transform 0.75s ease ${i * 0.15}s`;
      requestAnimationFrame(() => {
        setTimeout(() => {
          child.style.opacity = '1';
          child.style.transform = 'translateY(0)';
        }, 60);
      });
    });
  }, []);

  return (
    <section
      className="relative flex flex-col justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F9FAFB 100%)',
        borderBottom: '1px solid #E5E7EB',
      }}
    >
      {/* ── Subtle geometric background decorations (German tricolor glow) ── */}
      <div
        className="absolute top-[-140px] right-[-140px] w-[560px] h-[560px] rounded-full pointer-events-none animate-pulseGlow"
        style={{ border: '1px solid rgba(212,5,17,0.12)' }}
      />
      <div
        className="absolute top-[-70px] right-[-70px] w-[380px] h-[380px] rounded-full pointer-events-none animate-pulseGlow"
        style={{ border: '1px solid rgba(255,201,40,0.28)', animationDelay: '1s' }}
      />
      <div
        className="absolute bottom-[-90px] left-[-90px] w-[420px] h-[420px] rounded-full pointer-events-none animate-pulseGlow"
        style={{ border: '1px solid rgba(17,17,17,0.06)', animationDelay: '1.5s' }}
      />
      <div
        className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none animate-floatSlow"
        style={{ background: 'rgba(255,201,40,0.14)' }}
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none animate-floatSlow"
        style={{ background: 'rgba(212,5,17,0.06)', animationDelay: '2s' }}
      />

      {/* ── Main content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10 w-full">
        <div ref={textRef} className="max-w-4xl">

          {/* Badge */}
          <div data-animate className="mb-7">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-[#FFC928] text-[#111111] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D40511] animate-pulse" />
              Germany Overseas Recruitment &amp; Career Consultancy
            </span>
          </div>

          {/* Headline */}
          <h1
            data-animate
            className="font-display font-black leading-[1.05] tracking-tight mb-5 text-[#111111]"
            style={{ fontSize: 'clamp(2.6rem, 6.5vw, 5.25rem)' }}
          >
            Your Career in{' '}
            <span className="text-[#D40511]">Germany</span>
            <br />
            Starts Here.
          </h1>

          {/* German tricolor divider */}
          <div data-animate className="mb-6">
            <span className="tricolor-bar" />
          </div>

          {/* Subtitle */}
          <p
            data-animate
            className="text-lg sm:text-xl leading-relaxed mb-9 max-w-2xl text-gray-600"
          >
            We connect qualified nurses, chefs, engineers, and students with
            verified employers and institutions across Germany — with structured
            guidance from application to arrival.
          </p>

          {/* CTAs */}
          <div data-animate className="flex flex-wrap items-center gap-3.5 mb-12">
            <Link to="/jobs">
              <button className="inline-flex items-center gap-2 rounded-full bg-[#D40511] hover:bg-[#B8040E] text-white font-display font-bold text-sm px-7 py-3.5 transition-all hover:-translate-y-0.5 shadow-sm">
                Explore Opportunities
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link to="/check-eligibility">
              <button className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] hover:bg-[#E6B400] text-[#111111] font-display font-bold text-sm px-7 py-3.5 transition-all hover:-translate-y-0.5 shadow-sm">
                <Compass className="w-4 h-4" />
                Check Eligibility
              </button>
            </Link>
          </div>

          {/* Trust pill badges */}
          <div data-animate className="flex flex-wrap gap-2.5">
            {TRUST_ITEMS.map(({ icon: Icon, label }, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-xs"
              >
                <Icon className="w-4 h-4 text-[#D40511]" />
                <span className="text-xs font-semibold text-[#111111]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-14 pt-10 border-t border-gray-200 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map(({ num, label }, i) => (
            <div key={i} className="text-left">
              <div
                className="font-display font-black text-3xl sm:text-4xl mb-1"
                style={{ color: i % 2 === 0 ? '#D40511' : '#111111' }}
              >
                {num}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 animate-floatY">
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </div>
    </section>
  );
};

export default Hero;
