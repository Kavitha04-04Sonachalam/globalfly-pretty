import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronDown, Globe2 } from 'lucide-react';

import InstagramIcon from '../ui/InstagramIcon';
import siteConfig from '../../config/site';
import logoHorizontalColor from '../../assets/logos/logo-horizontal-color.png';

const GERMANY_PATHWAYS = [
  { label: 'Work in Germany',   path: '/work-in-germany',  desc: 'Employment pathways & work permits' },
  { label: 'Study in Germany',  path: '/study-in-germany', desc: 'University & degree programmes' },
  { label: 'Ausbildung',        path: '/ausbildung',       desc: 'Vocational dual training' },
];

const JOB_SECTORS = [
  { label: 'Nursing & Healthcare', path: '/jobs/nursing' },
  { label: 'Chef & Culinary',      path: '/jobs/chef' },
  { label: 'Engineering & Tech',   path: '/jobs/engineering' },
  { label: 'All Jobs',             path: '/jobs' },
];

const MOBILE_NAV = [
  { label: 'Home',              path: '/' },
  { label: 'All Jobs',          path: '/jobs' },
  { label: 'Nursing',           path: '/jobs/nursing' },
  { label: 'Chef',              path: '/jobs/chef' },
  { label: 'Engineering',       path: '/jobs/engineering' },
  { label: 'Work in Germany',   path: '/work-in-germany' },
  { label: 'Study in Germany',  path: '/study-in-germany' },
  { label: 'Ausbildung',        path: '/ausbildung' },
  { label: 'Services',          path: '/services' },
  { label: 'About Us',          path: '/about' },
  { label: 'Contact',           path: '/contact' },
];

export const Header = () => {
  const [isScrolled, setIsScrolled]     = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdown, setDropdown]         = useState(null); // 'jobs' | 'germany' | null
  const location = useLocation();
  const navRef   = useRef(null);

  /* Scroll detection */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Close everything on route change */
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdown(null);
  }, [location]);

  /* Close dropdowns when clicking outside */
  useEffect(() => {
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setDropdown(null);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const isActive = (path) => location.pathname === path;
  const toggle   = (key) => setDropdown((prev) => (prev === key ? null : key));

  return (
    <>
      {/* German tricolor top-stripe accent */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[4px] tricolor-stripe" />

      <header
        className="fixed left-0 right-0 z-40"
        style={{
          top: '4px',
          transition: 'background 0.3s ease, box-shadow 0.3s ease, border-bottom 0.3s ease',
          background: isScrolled ? 'rgba(255,255,255,0.98)' : '#FFFFFF',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid #E5E7EB',
          boxShadow: isScrolled ? '0 6px 24px rgba(17,17,17,0.08)' : '0 1px 6px rgba(17,17,17,0.04)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* ── Finalized GLOBALFLY horizontal full-color logo (light header) ── */}
            <Link to="/" className="flex items-center group flex-shrink-0" aria-label="GlobalFly Consultancy Pvt Ltd - Home">
              <img
                src={logoHorizontalColor}
                alt="GlobalFly Consultancy Pvt Ltd"
                width="1657"
                height="357"
                className="h-8 sm:h-9 lg:h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
              />
            </Link>

            {/* ── Desktop nav ── */}
            <nav className="hidden lg:flex items-center gap-0.5" ref={navRef}>

              {/* Home */}
              <Link
                to="/"
                className={`nav-link px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive('/') ? 'text-[#D40511]' : 'text-[#111111] hover:text-[#D40511]'
                }`}
              >
                Home
              </Link>

              {/* Jobs dropdown */}
              <div className="relative">
                <button
                  className={`nav-link px-3 py-2 text-sm font-semibold flex items-center gap-1 transition-colors duration-200 ${
                    location.pathname.startsWith('/jobs') ? 'text-[#D40511]' : 'text-[#111111] hover:text-[#D40511]'
                  }`}
                  onClick={() => toggle('jobs')}
                >
                  Jobs
                  <ChevronDown
                    className="w-3.5 h-3.5 transition-transform duration-200"
                    style={{ transform: dropdown === 'jobs' ? 'rotate(180deg)' : 'none' }}
                  />
                </button>
                {dropdown === 'jobs' && (
                  <div
                    className="absolute top-full left-0 mt-2 w-56 rounded-xl overflow-hidden shadow-xl animate-fadeIn bg-white border border-gray-200"
                  >
                    {JOB_SECTORS.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-4 py-3 text-sm font-semibold text-[#111111] transition-colors hover:text-[#D40511] hover:bg-red-50/70 border-b border-gray-100 last:border-b-0"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Germany Pathways dropdown */}
              <div className="relative">
                <button
                  className={`nav-link px-3 py-2 text-sm font-semibold flex items-center gap-1 transition-colors duration-200 ${
                    ['/work-in-germany', '/study-in-germany', '/ausbildung'].includes(location.pathname)
                      ? 'text-[#D40511]'
                      : 'text-[#111111] hover:text-[#D40511]'
                  }`}
                  onClick={() => toggle('germany')}
                >
                  <Globe2 className="w-3.5 h-3.5 text-[#D40511]" />
                  Germany
                  <ChevronDown
                    className="w-3.5 h-3.5 transition-transform duration-200"
                    style={{ transform: dropdown === 'germany' ? 'rotate(180deg)' : 'none' }}
                  />
                </button>
                {dropdown === 'germany' && (
                  <div
                    className="absolute top-full left-0 mt-2 w-64 rounded-xl overflow-hidden shadow-xl animate-fadeIn bg-white border border-gray-200"
                  >
                    {GERMANY_PATHWAYS.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-4 py-3.5 group transition-colors hover:bg-red-50/70 border-b border-gray-100 last:border-b-0"
                      >
                        <div className="text-sm font-semibold text-[#111111] group-hover:text-[#D40511] transition-colors">
                          {item.label}
                        </div>
                        <div className="text-xs mt-0.5 text-gray-500">
                          {item.desc}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Services */}
              <Link
                to="/services"
                className={`nav-link px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive('/services') ? 'text-[#D40511]' : 'text-[#111111] hover:text-[#D40511]'
                }`}
              >
                Services
              </Link>

              {/* About */}
              <Link
                to="/about"
                className={`nav-link px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive('/about') ? 'text-[#D40511]' : 'text-[#111111] hover:text-[#D40511]'
                }`}
              >
                About
              </Link>

              {/* Contact */}
              <Link
                to="/contact"
                className={`nav-link px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive('/contact') ? 'text-[#D40511]' : 'text-[#111111] hover:text-[#D40511]'
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* ── Desktop right CTAs (Yellow Eligibility + Red Instagram pills) ── */}
            <div className="hidden lg:flex items-center gap-2.5">
              <Link to="/check-eligibility">
                <button className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC928] hover:bg-[#E6B400] text-[#111111] font-display font-bold text-sm px-5 py-2 transition-all hover:-translate-y-0.5 shadow-sm">
                  Check Eligibility
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GLOBALFLY on Instagram"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D40511] hover:bg-[#B8040E] text-white font-display font-bold text-sm px-4 py-2 transition-all hover:-translate-y-0.5 shadow-sm"
              >
                Instagram
                <InstagramIcon className="w-4 h-4 text-white" />
              </a>
            </div>

            {/* ── Mobile actions ── */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GLOBALFLY on Instagram"
                className="p-2 rounded-full bg-[#D40511] text-white"
              >
                <InstagramIcon className="w-4 h-4 text-white" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-[#111111] bg-gray-100 hover:bg-gray-200 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-[68px]" />

      {/* ── Mobile menu overlay ── */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-x-0 top-[68px] z-39 lg:hidden shadow-2xl animate-fadeIn bg-white border-t border-gray-200"
        >
          <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-1">
            {MOBILE_NAV.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive(item.path)
                    ? 'text-[#D40511] bg-red-50'
                    : 'text-[#111111] hover:bg-gray-50 hover:text-[#D40511]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 mt-2 border-t border-gray-200 flex flex-col gap-2.5">
              <Link to="/check-eligibility" className="block w-full">
                <button className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FFC928] hover:bg-[#E6B400] text-[#111111] font-display font-bold text-sm px-5 py-3">
                  Check Eligibility <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D40511] hover:bg-[#B8040E] text-white font-display font-bold text-sm px-5 py-3"
              >
                Instagram <InstagramIcon className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
