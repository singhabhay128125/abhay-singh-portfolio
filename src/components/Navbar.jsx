import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Sparkles, X } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function Navbar({ motionEnabled, onToggleMotion }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#work');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const ids = ['top', ...siteConfig.navLinks.map((l) => l.href.replace('#', ''))];
    const observers = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id === 'top' ? '' : `#${id}`);
          }
        },
        { rootMargin: '-35% 0px -50% 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      {/* Scroll-linked Progress Indicator */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[120] pointer-events-none origin-left bg-[#e32b3c]"
        style={{ scaleX: motionEnabled ? smoothProgress : scrollYProgress }}
      />

      <header className="sticky top-0 z-[100] h-[76px] bg-[#090909]/92 backdrop-blur-md border-b border-[var(--border)]">
        <nav
          aria-label="Primary Navigation"
          className="site-container h-full flex items-center justify-between gap-4"
        >
          {/* Brand Wordmark */}
          <a
            href="#top"
            onClick={handleLinkClick}
            className="inline-flex items-baseline gap-1.5 min-h-[44px] items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e32b3c] rounded"
          >
            <span className="font-display-anton text-[1.55rem] leading-none text-[#f2efeb]">
              {siteConfig.identity.displayName.toUpperCase()}
            </span>
            <span className="w-[7px] h-[7px] rounded-full bg-[#e32b3c] inline-block translate-y-1" />
          </a>

          {/* Center Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center gap-7">
            {siteConfig.navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  data-active={isActive ? 'true' : 'false'}
                  className={`relative py-2.5 text-[0.92rem] font-semibold transition-colors ${
                    isActive ? 'text-[#f2efeb]' : 'text-[#a09c9a] hover:text-[#f2efeb]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId={motionEnabled ? 'nav-underline' : undefined}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-[3px] h-[2px] rounded-full bg-[#e32b3c]"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={motionEnabled}
              aria-label={motionEnabled ? 'Turn motion off' : 'Turn motion on'}
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-full bg-[#101012] border border-[var(--border-strong)] text-[0.83rem] font-semibold text-[#f2efeb] hover:border-[#e32b3c]/60 transition-colors cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`w-2 h-2 rounded-full ${
                  motionEnabled ? 'bg-[#e32b3c]' : 'bg-[#a09c9a]'
                }`}
              />
              <Sparkles className="w-3.5 h-3.5 text-[#f2efeb]/90" aria-hidden="true" />
              <span className="hidden sm:inline">
                Motion: {motionEnabled ? 'On' : 'Off'}
              </span>
            </button>

            <a
              href="#contact"
              className="hidden md:inline-flex btn-primary-pill px-5 text-[0.88rem]"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden w-11 h-11 rounded-full bg-[#101012] border border-[var(--border-strong)] inline-flex items-center justify-center text-[#f2efeb] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-[#101012]/98 border-b border-[var(--border)] px-5 py-4">
            <div className="flex flex-col gap-2">
              {siteConfig.navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`min-h-[44px] flex items-center px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#e32b3c]/15 text-[#f2efeb] border border-[#e32b3c]/45'
                        : 'text-[#a09c9a] hover:text-[#f2efeb]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-2 btn-primary-pill px-5 py-2.5 text-sm"
              >
                Let&apos;s Talk
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
