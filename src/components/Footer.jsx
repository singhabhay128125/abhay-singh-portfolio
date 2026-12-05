import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../config/site';
import { DynamicIcon } from './IconMap';

export default function Footer({ motionEnabled }) {
  const year = new Date().getFullYear();
  const { identity, contact, socialLinks } = siteConfig;

  const footerSocials = socialLinks.filter((s) =>
    ['github', 'linkedin', 'instagram-main'].includes(s.id)
  );

  const whatsappUrl = contact.whatsappDigits
    ? `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(
        contact.whatsappDefaultText
      )}`
    : '';

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: motionEnabled ? 'smooth' : 'auto',
    });
  };

  return (
    <footer className="border-t border-[var(--border)] py-9 relative z-10">
      <div className="site-container flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
        <div>
          <div className="inline-flex items-baseline gap-1.5">
            <span className="font-display-anton text-[1.25rem] leading-none text-[#f2efeb]">
              {identity.displayName.toUpperCase()}
            </span>
            <span className="w-[6px] h-[6px] rounded-full bg-[#e32b3c] inline-block" />
          </div>
          <p className="mt-1.5 text-xs sm:text-sm text-[#a09c9a]">
            &copy; {year} {identity.fullName} · {identity.shortLocation}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {footerSocials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-pill px-3.5 text-xs"
            >
              <DynamicIcon name={social.icon} className="w-3.5 h-3.5 text-[#a09c9a]" />
              <span>{social.label}</span>
            </a>
          ))}

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-pill px-3.5 text-xs"
            >
              <DynamicIcon name="MessageCircle" className="w-3.5 h-3.5 text-[#34d399]" />
              <span>WhatsApp</span>
            </a>
          )}

          <a
            href={`mailto:${contact.email}`}
            className="btn-outline-pill px-3.5 text-xs"
          >
            <span>{contact.email}</span>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="btn-outline-pill px-3.5 text-xs cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#a09c9a]" aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
