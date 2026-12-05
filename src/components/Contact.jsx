import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '../config/site';
import { BlueprintFrame, BlueprintTypewriter, SectionEyebrow } from './BlueprintPrimitives';
import { DynamicIcon } from './IconMap';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ motionEnabled }) {
  const { identity, contact, socialLinks, preferences } = siteConfig;
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    contact.email
  )}`;

  const whatsappUrl = contact.whatsappDigits
    ? `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(
        contact.whatsappDefaultText
      )}`
    : '';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formState;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: 'error', message: 'Please enter your name, email, and message.' });
      return;
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    const finalSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(body)}`;

    setStatus({
      type: 'success',
      message: `Prepared your message for ${contact.email} in your mail app.`,
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative z-10">
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <SectionEyebrow>CONTACT</SectionEyebrow>
            <h2 className="font-display-anton text-[clamp(2.25rem,5vw,3.65rem)] leading-[0.96] text-[#f2efeb]">
              <BlueprintTypewriter
                text="LET'S BUILD"
                accentText="TOGETHER."
                motionEnabled={motionEnabled}
                label="TEXT"
                speed={28}
              />
            </h2>
          </div>
          <p className="max-w-[440px] text-[0.95rem] text-[#a09c9a] leading-relaxed">
            {contact.subheading}
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-6 items-stretch">
          {/* Left Card: Direct Email, Phone/WhatsApp, Location/Resume, Social Profiles */}
          <BlueprintFrame label="FRAME" motionEnabled={motionEnabled} className="h-full">
            <div className="h-full surface-card p-6 sm:p-8 flex flex-col justify-between gap-6">
              {/* Direct Email */}
              <div className="pb-6 border-b border-[var(--border)]">
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#a09c9a] mb-3">
                  DIRECT EMAIL
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-base sm:text-lg font-bold text-[#f2efeb] pb-0.5 border-b border-[#e32b3c] hover:text-[#ff6b78] transition-colors break-all"
                  >
                    {contact.email}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="btn-outline-pill px-3.5 text-xs cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#34d399]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#a09c9a]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-pill px-4 text-xs sm:text-sm"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Send via Gmail</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={`mailto:${contact.email}`}
                    className="btn-outline-pill px-4 text-xs sm:text-sm"
                  >
                    <span>Mail App</span>
                  </a>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              {contact.phoneDisplay && (
                <div className="pb-6 border-b border-[var(--border)]">
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#a09c9a] mb-3">
                    PHONE &amp; WHATSAPP
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={contact.phoneHref}
                      className="btn-outline-pill px-4 text-xs sm:text-sm"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#a09c9a]" aria-hidden="true" />
                      <span>{contact.phoneDisplay}</span>
                    </a>

                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-pill px-4 text-xs sm:text-sm"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#34d399]" aria-hidden="true" />
                        <span>WhatsApp</span>
                        <ExternalLink className="w-3 h-3 text-[#a09c9a]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Location & Resume */}
              <div className="pb-6 border-b border-[var(--border)]">
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#a09c9a] mb-3">
                  LOCATION &amp; RESUME
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#101012] border border-[var(--border)] text-xs sm:text-sm font-semibold text-[#f2efeb]">
                    <MapPin className="w-3.5 h-3.5 text-[#e32b3c]" aria-hidden="true" />
                    <span>{identity.shortLocation}</span>
                  </span>

                  {preferences.showDownloadResume && identity.resumeUrl && (
                    <a
                      href={identity.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-pill px-4 text-xs sm:text-sm"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#a09c9a]" aria-hidden="true" />
                      <span>View / Download Resume</span>
                      <ExternalLink className="w-3 h-3 text-[#a09c9a]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Social Profiles */}
              <div>
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#a09c9a] mb-3">
                  SOCIAL PROFILES
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${social.label}: ${social.handle}`}
                      className="btn-outline-pill px-4 text-xs sm:text-sm"
                    >
                      <DynamicIcon name={social.icon} className="w-3.5 h-3.5 text-[#a09c9a]" />
                      <span>{social.label}</span>
                      <ExternalLink className="w-3 h-3 text-[#a09c9a]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </BlueprintFrame>

          {/* Right Card: Contact Form (mailto draft) */}
          {preferences.showContactForm && (
            <BlueprintFrame label="FRAME" motionEnabled={motionEnabled} delay={0.08} className="h-full">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="h-full surface-card p-6 sm:p-8 flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#f2efeb] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[8px] bg-[#090909] border border-[var(--border)] text-sm text-[#f2efeb] placeholder:text-[#a09c9a]/60 focus:outline-none focus:border-[#e32b3c] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#f2efeb] mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[8px] bg-[#090909] border border-[var(--border)] text-sm text-[#f2efeb] placeholder:text-[#a09c9a]/60 focus:outline-none focus:border-[#e32b3c] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-[#f2efeb] mb-1.5"
                    >
                      Subject (optional)
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, subject: e.target.value }))
                      }
                      placeholder="Internship, Collaboration, or Hackathon"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[8px] bg-[#090909] border border-[var(--border)] text-sm text-[#f2efeb] placeholder:text-[#a09c9a]/60 focus:outline-none focus:border-[#e32b3c] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#f2efeb] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Tell me about your role, project idea, or community event..."
                      className="w-full min-h-[120px] px-3.5 py-2.5 rounded-[8px] bg-[#090909] border border-[var(--border)] text-sm text-[#f2efeb] placeholder:text-[#a09c9a]/60 focus:outline-none focus:border-[#e32b3c] transition-colors resize-y"
                    />
                  </div>
                </div>

                {status.type !== 'idle' && status.message && (
                  <div
                    role="status"
                    className={`px-3.5 py-2.5 rounded-[8px] text-xs sm:text-sm border ${
                      status.type === 'success'
                        ? 'bg-[#22c55e]/10 border-[#22c55e]/35 text-[#86efac]'
                        : 'bg-[#e32b3c]/10 border-[#e32b3c]/45 text-[#ff6b78]'
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                <div className="pt-1 space-y-2.5">
                  <button
                    type="submit"
                    className="w-full btn-primary-pill px-6 text-sm cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Draft &amp; Send Email</span>
                  </button>

                  <p className="text-xs text-[#a09c9a]">
                    Opens your email app pre-addressed to {contact.email}, or use Gmail / WhatsApp
                    on the left.
                  </p>
                </div>
              </form>
            </BlueprintFrame>
          )}
        </div>
      </div>
    </section>
  );
}
