import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'client-work', label: 'Client Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionElements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-[#E5E5EF] shadow-[0_2px_12px_-2px_rgba(124,108,242,0.08)]'
          : 'bg-[#F5F5FA]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Zone */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6CF2] rounded-xl"
        >
          {/* Logo */}
          <span className="w-9 h-9 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
            <img
              src="/images/logo.png"
              alt="Abhishek Patel Logo"
              className="w-full h-full object-contain"
            />
          </span>

          {/* Name */}
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#1C1C2E] whitespace-nowrap">
            {PORTFOLIO_CONFIG.personal.name}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3 py-1.5 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6CF2] ${
                  isActive
                    ? 'text-[#7C6CF2] font-semibold'
                    : 'text-[#77788B] hover:text-[#1C1C2E] hover:bg-[#E8E4FF]/50'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute left-2 right-2 -bottom-1 h-0.5 bg-gradient-to-r from-[#7C6CF2] to-[#6058d8] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Zone */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-gradient-to-r from-[#7C6CF2] to-[#6058d8] hover:from-[#6058d8] hover:to-[#5048c8] text-white shadow-sm shadow-[#7C6CF2]/25 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6CF2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5FA]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-xl border border-[#E5E5EF] bg-white text-[#1C1C2E] flex items-center justify-center transition-colors shadow-xs hover:border-[#7C6CF2]/30 hover:bg-[#F5F5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6CF2]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-b border-[#E5E5EF] bg-white/97 backdrop-blur-md px-4 py-4 shadow-lg shadow-[#7C6CF2]/5"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors text-center ${
                      isActive
                        ? 'bg-[#E8E4FF] text-[#7C6CF2] border border-[#7C6CF2]/20 font-semibold'
                        : 'text-[#77788B] hover:bg-[#F5F5FA] hover:text-[#1C1C2E]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
            <div className="mt-3 pt-3 border-t border-[#E5E5EF]">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7C6CF2] to-[#6058d8] hover:from-[#6058d8] hover:to-[#5048c8] text-white text-sm font-semibold transition-all shadow-sm shadow-[#7C6CF2]/25"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}