import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ExternalLink, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../config/site';
import { BlueprintFrame } from './BlueprintPrimitives';

const EASE = [0.22, 1, 0.36, 1];

export default function Hero({ motionEnabled }) {
  const { identity, heroStats, socialLinks } = siteConfig;
  const githubUrl = socialLinks.find((s) => s.id === 'github')?.url;
  const linkedinUrl = socialLinks.find((s) => s.id === 'linkedin')?.url;

  const backdropRef = useRef(null);
  const portraitWrapRef = useRef(null);

  useEffect(() => {
    if (!motionEnabled) {
      if (backdropRef.current) backdropRef.current.style.transform = 'translate3d(0, 0, 0)';
      if (portraitWrapRef.current) portraitWrapRef.current.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const handleMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;

      if (backdropRef.current) {
        backdropRef.current.style.transform = `translate3d(${(curX * -12).toFixed(2)}px, ${(curY * -8).toFixed(2)}px, 0)`;
      }
      if (portraitWrapRef.current) {
        portraitWrapRef.current.style.transform = `translate3d(${(curX * 8).toFixed(2)}px, ${(curY * 6).toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, [motionEnabled]);

  const fadeUp = (delay) =>
    motionEnabled
      ? {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: EASE },
        }
      : {};

  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-76px)] flex items-center py-10 sm:py-14 lg:py-16 overflow-hidden"
    >
      {/* Giant Centered PORTFOLIO Backdrop Word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[52%] -translate-y-1/2 flex justify-center z-[1] select-none"
      >
        <div ref={backdropRef} className="hero-backdrop-word will-change-transform">
          PORTFOLIO
        </div>
      </div>

      {/* Subtle portrait spotlight behind center column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[480px] h-[360px] sm:h-[480px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.24)_0%,rgba(227,43,60,0.16)_55%,transparent_75%)] blur-[70px] z-[2]"
      />

      <div className="site-container relative z-[10] w-full">
        {/* Asymmetric 3-Column Desktop Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 xl:grid-cols-[0.95fr_1.32fr_0.78fr] gap-8 lg:gap-6 items-center">
          {/* LEFT COLUMN: Copy & Actions */}
          <div className="md:col-span-6 xl:col-span-1 text-left order-1">
            <motion.p
              {...fadeUp(0.04)}
              className="font-script text-[clamp(1.8rem,3.2vw,2.45rem)] leading-none text-[#f2efeb] mb-1"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              {...fadeUp(0.1)}
              className="font-display-anton text-[clamp(3.75rem,9.5vw,7.4rem)] leading-[0.88] text-[#f2efeb] tracking-[0.01em]"
            >
              {identity.headline}
            </motion.h1>

            <motion.p
              {...fadeUp(0.15)}
              className="mt-3 text-[0.95rem] font-bold uppercase tracking-[0.09em] text-[#d6d2ce]"
            >
              {identity.fullName}
            </motion.p>

            <motion.p
              {...fadeUp(0.19)}
              className="mt-1 text-[0.85rem] font-bold uppercase tracking-[0.06em] text-[#ff6b78]"
            >
              {identity.profession}
            </motion.p>

            <motion.p
              {...fadeUp(0.22)}
              className="mt-0.5 text-[0.78rem] font-semibold uppercase tracking-[0.06em] text-[#a09c9a]"
            >
              {identity.roleLine2}
            </motion.p>

            <motion.div {...fadeUp(0.26)} className="mt-3.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[0.78rem] font-semibold text-[#f2efeb] bg-[#e32b3c]/12 border border-[#e32b3c]/40">
                <span className="w-[7px] h-[7px] rounded-full bg-[#e32b3c]" />
                {identity.availability}
              </span>
            </motion.div>

            <motion.p
              {...fadeUp(0.3)}
              className="mt-4 max-w-[440px] text-[0.95rem] leading-[1.68] text-[#a09c9a]"
            >
              {identity.intro}
            </motion.p>

            {/* Primary + Secondary Pill Buttons */}
            <motion.div
              {...fadeUp(0.36)}
              className="mt-6 flex flex-wrap items-center gap-2.5 max-w-[440px]"
            >
              <a href="#work" className="btn-primary-pill px-5 text-[0.88rem]">
                <span>View Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a href="#contact" className="btn-outline-pill px-4 text-[0.86rem]">
                <Mail className="w-4 h-4 text-[#a09c9a]" aria-hidden="true" />
                <span>Contact</span>
              </a>

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-pill px-4 text-[0.86rem]"
                >
                  <Github className="w-4 h-4 text-[#a09c9a]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}

              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-pill px-4 text-[0.86rem]"
                >
                  <Linkedin className="w-4 h-4 text-[#a09c9a]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}

              {siteConfig.preferences.showDownloadResume && identity.resumeUrl && (
                <a
                  href={identity.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-pill px-4 text-[0.86rem]"
                >
                  <FileText className="w-4 h-4 text-[#a09c9a]" aria-hidden="true" />
                  <span>Resume</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#a09c9a]" aria-hidden="true" />
                </a>
              )}
            </motion.div>
          </div>

          {/* CENTER COLUMN: Radial-Masked Portrait Stage */}
          <div className="md:col-span-6 xl:col-span-1 flex justify-center items-center order-2">
            <div
              ref={portraitWrapRef}
              className="w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[510px] will-change-transform"
            >
              <BlueprintFrame
                label="PORTRAIT"
                motionEnabled={motionEnabled}
                delay={0.14}
                wipe="vertical"
              >
                <div className="relative flex justify-center items-center">
                  <img
                    src={identity.portrait}
                    alt={`${identity.fullName} portrait`}
                    width="1024"
                    height="859"
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto max-h-[520px] object-cover object-top portrait-radial-mask brightness-[0.94] contrast-[1.08] saturate-[0.95]"
                  />
                </div>
              </BlueprintFrame>
            </div>
          </div>

          {/* RIGHT COLUMN: Bottom-Right Aligned Bare Stats Rail */}
          <div className="md:col-span-12 xl:col-span-1 xl:self-end order-3 pt-2 xl:pb-6">
            <div className="grid grid-cols-3 xl:grid-cols-1 gap-4 xl:gap-5 text-center xl:text-right border-t border-[var(--border)] pt-6 xl:border-t-0 xl:pt-0">
              {heroStats.map((stat, idx) => {
                const valueColor =
                  stat.tone === 'accent'
                    ? 'text-[#e32b3c]'
                    : stat.tone === 'blue'
                      ? 'text-[#3b82f6]'
                      : 'text-[#f2efeb]';

                return (
                  <motion.div key={stat.label} {...fadeUp(0.2 + idx * 0.08)}>
                    <p
                      className={`font-display-anton text-[clamp(1.65rem,3vw,2.75rem)] leading-[0.95] ${valueColor}`}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1 inline-flex items-center justify-center xl:justify-end gap-1 text-[0.7rem] sm:text-[0.75rem] font-bold uppercase tracking-[0.11em] text-[#a09c9a]">
                      {stat.showPin && <MapPin className="w-3 h-3 text-[#a09c9a]" aria-hidden="true" />}
                      <span>{stat.label}</span>
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
