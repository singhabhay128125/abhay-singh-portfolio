import { Award, BookOpen, Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/site';
import {
  achievementsAndCertifications,
  educationData,
  leadershipExperience,
} from '../data/experience';
import { BlueprintFrame, BlueprintTypewriter, SectionEyebrow } from './BlueprintPrimitives';

export default function Experience({ motionEnabled }) {
  const { preferences } = siteConfig;

  return (
    <section id="experience" className="py-20 sm:py-24 relative z-10">
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <SectionEyebrow>EXPERIENCE &amp; CREDENTIALS</SectionEyebrow>
            <h2 className="font-display-anton text-[clamp(2.25rem,5vw,3.65rem)] leading-[0.96] text-[#f2efeb]">
              <BlueprintTypewriter
                text="EXPERIENCE THAT"
                accentText="MATTERS."
                motionEnabled={motionEnabled}
                label="TEXT"
                speed={26}
              />
            </h2>
          </div>
          <p className="max-w-[440px] text-[0.95rem] text-[#a09c9a] leading-relaxed">
            Campus leadership, student community initiatives, formal engineering education, and
            verified AI certifications.
          </p>
        </div>

        {/* Leadership & Campus Roles Grid */}
        {preferences.showExperience && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadershipExperience.map((exp, idx) => (
              <BlueprintFrame
                key={exp.id}
                label={exp.type.toUpperCase()}
                motionEnabled={motionEnabled}
                delay={idx * 0.06}
                className="h-full"
              >
                <article className="h-full surface-card p-6 sm:p-7 hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#ff6b78]">
                        {exp.type === 'Leadership' || exp.type === 'Hackathon' ? (
                          <Award className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{exp.type}</span>
                      </span>

                      <span className="px-3 py-1 rounded-full text-[0.72rem] font-semibold bg-[#f2efeb]/[0.04] border border-[var(--border)] text-[#a09c9a]">
                        {exp.meta}
                      </span>
                    </div>

                    <h3 className="font-display-anton text-[1.55rem] sm:text-[1.75rem] leading-[1.05] text-[#f2efeb]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#d6d2ce]">{exp.organization}</p>

                    <p className="mt-3 text-[0.92rem] text-[#a09c9a] leading-relaxed">
                      {exp.summary}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-[var(--border)]">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs sm:text-[0.84rem] text-[#d6d2ce]"
                      >
                        <Sparkles
                          className="w-3.5 h-3.5 text-[#e32b3c] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </BlueprintFrame>
            ))}
          </div>
        )}

        {/* Education + Achievements & Certifications */}
        {(preferences.showEducation || preferences.showAchievements) && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {preferences.showEducation && (
              <BlueprintFrame label="EDUCATION" motionEnabled={motionEnabled} delay={0.1} className="h-full">
                <div className="h-full surface-card p-6 sm:p-7 flex flex-col justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#a09c9a]">
                    <GraduationCap className="w-4 h-4 text-[#e32b3c]" aria-hidden="true" />
                    <span>EDUCATION</span>
                  </div>

                  <div className="divide-y divide-[var(--border)]">
                    {educationData.map((edu) => (
                      <div key={edu.id} className="py-3.5 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-base font-bold text-[#f2efeb]">{edu.degree}</h3>
                          <span className="text-xs font-semibold text-[#ff6b78]">{edu.period}</span>
                        </div>
                        <p className="text-sm text-[#d6d2ce] mt-0.5">{edu.institution}</p>
                        {edu.detail && (
                          <p className="text-xs text-[#a09c9a] mt-1">{edu.detail}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </BlueprintFrame>
            )}

            {preferences.showAchievements && (
              <BlueprintFrame label="CREDENTIALS" motionEnabled={motionEnabled} delay={0.14} className="h-full">
                <div className="h-full surface-card p-6 sm:p-7 space-y-5">
                  <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#a09c9a]">
                    <BookOpen className="w-4 h-4 text-[#e32b3c]" aria-hidden="true" />
                    <span>ACHIEVEMENTS, TRAINING &amp; CERTIFICATIONS</span>
                  </div>

                  <div>
                    <p className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-[#ff6b78] mb-2">
                      Achievements
                    </p>
                    <ul className="space-y-1.5">
                      {achievementsAndCertifications.achievements.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#d6d2ce]">
                          <Sparkles className="w-3.5 h-3.5 text-[#e32b3c] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-[#ff6b78] mb-2">
                      Training
                    </p>
                    <ul className="space-y-1.5">
                      {achievementsAndCertifications.training.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#d6d2ce]">
                          <Sparkles className="w-3.5 h-3.5 text-[#e32b3c] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-[#ff6b78] mb-2">
                      Certifications
                    </p>
                    <ul className="space-y-1.5">
                      {achievementsAndCertifications.certifications.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#d6d2ce]">
                          <Sparkles className="w-3.5 h-3.5 text-[#e32b3c] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </BlueprintFrame>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
