import { siteConfig } from '../config/site';
import { skillCategories } from '../data/experience';
import { BlueprintFrame, BlueprintTypewriter, SectionEyebrow } from './BlueprintPrimitives';

export default function About({ motionEnabled }) {
  const { identity } = siteConfig;

  return (
    <section id="about" className="py-20 sm:py-24 relative z-10">
      <div className="site-container">
        <SectionEyebrow>PROFILE</SectionEyebrow>

        <h2 className="font-display-anton text-[clamp(2.25rem,5vw,3.65rem)] leading-[0.98] text-[#f2efeb] mb-10">
          <BlueprintTypewriter
            text="MORE THAN CODE."
            accentText="BUILDING REAL IMPACT."
            motionEnabled={motionEnabled}
            label="TEXT"
            speed={24}
          />
        </h2>

        {/* 2-Column Asymmetric Grid (1.2fr 0.8fr) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-start">
          {/* Left Column: Bio + Categorized Resume Technical Skills */}
          <div className="space-y-7">
            <BlueprintTypewriter
              paragraphs={identity.aboutParagraphs}
              motionEnabled={motionEnabled}
              label="TEXT"
              speed={15}
              charsPerTick={3}
              className="text-[1.02rem] sm:text-[1.09rem] leading-[1.78] text-[#d6d2ce]"
            />

            <BlueprintFrame label="FRAME" motionEnabled={motionEnabled} delay={0.08}>
              <div className="surface-card p-6 sm:p-7 space-y-5">
                <h3 className="text-[0.76rem] font-bold uppercase tracking-[0.14em] text-[#a09c9a]">
                  TECHNICAL SKILLS &amp; TOOLS
                </h3>

                <div className="space-y-4">
                  {skillCategories.map((group) => (
                    <div key={group.id}>
                      <p className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-[#ff6b78] mb-2">
                        {group.title}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="px-3.5 py-1.5 rounded-full text-[0.8rem] font-semibold bg-[#f2efeb]/[0.04] border border-[var(--border)] text-[#f2efeb] hover:border-[#e32b3c]/50 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </BlueprintFrame>
          </div>

          {/* Right Column: Gradient Manifesto Card + Verified Details Card */}
          <div className="space-y-5">
            <BlueprintFrame label="FRAME" motionEnabled={motionEnabled} delay={0.1}>
              <div
                className="rounded-[20px] p-7 sm:p-8 border border-[#3b82f6]/30 shadow-2xl"
                style={{
                  background: 'linear-gradient(135deg, #e32b3c 0%, #5c1234 54%, #102a5c 100%)',
                }}
              >
                <p className="font-display-anton text-[clamp(1.85rem,3.3vw,2.45rem)] leading-[1.02] text-[#f2efeb]">
                  {identity.manifestoQuote}
                </p>
                <p className="mt-4 font-script text-[2.15rem] leading-none text-[#f2efeb]">
                  {identity.displayName}
                </p>
              </div>
            </BlueprintFrame>

            <BlueprintFrame label="FRAME" motionEnabled={motionEnabled} delay={0.14}>
              <div className="surface-card p-6 sm:p-7">
                <h3 className="text-[0.76rem] font-bold uppercase tracking-[0.14em] text-[#a09c9a] mb-3">
                  VERIFIED DETAILS
                </h3>
                <dl className="divide-y divide-[var(--border)]">
                  {identity.verifiedDetails.map((item) => (
                    <div
                      key={item.id}
                      className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-4 text-sm"
                    >
                      <dt className="text-[#a09c9a] shrink-0">{item.label}</dt>
                      <dd className="text-[#f2efeb] font-semibold text-right">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </BlueprintFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
