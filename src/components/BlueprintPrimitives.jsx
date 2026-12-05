import { useEffect, useRef, useState } from 'react';

export function BlueprintFrame({
  children,
  label = 'FRAME',
  motionEnabled = true,
  className = '',
  alwaysShowOutline = false,
  delay = 0,
  wipe = 'vertical',
}) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(!motionEnabled);

  useEffect(() => {
    if (!motionEnabled) {
      setRevealed(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [motionEnabled]);

  const showHandles = (motionEnabled && revealed) || alwaysShowOutline;
  const wipeClass =
    motionEnabled && revealed
      ? wipe === 'horizontal'
        ? 'blueprint-reveal-horizontal'
        : 'blueprint-reveal-vertical'
      : '';

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div
        className={`h-full ${wipeClass}`}
        style={
          motionEnabled
            ? {
                opacity: revealed ? undefined : 0,
                animationDelay: `${delay}s`,
              }
            : undefined
        }
      >
        {children}
      </div>

      {showHandles && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-[3px] border border-[#3b82f6]/85 ${
            alwaysShowOutline ? 'opacity-80' : 'blueprint-box-flash'
          }`}
          style={alwaysShowOutline ? undefined : { animationDelay: `${delay}s` }}
        >
          <span className="absolute -top-[18px] left-0 px-1.5 py-[1px] bg-[#3b82f6] text-white text-[9px] font-bold tracking-wider uppercase leading-tight rounded-t-[3px]">
            {label}
          </span>
          {/* 4 corner handles */}
          <span className="absolute -top-[3.5px] -left-[3.5px] w-[6px] h-[6px] bg-white border border-[#3b82f6]" />
          <span className="absolute -top-[3.5px] -right-[3.5px] w-[6px] h-[6px] bg-white border border-[#3b82f6]" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[6px] h-[6px] bg-white border border-[#3b82f6]" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[6px] h-[6px] bg-white border border-[#3b82f6]" />
        </div>
      )}
    </div>
  );
}

export function BlueprintTypewriter({
  text = '',
  accentText = '',
  paragraphs = null,
  motionEnabled = true,
  className = '',
  label = 'TEXT',
  speed = 24,
  charsPerTick = 1,
}) {
  const ref = useRef(null);
  const joinedParagraphs = paragraphs ? paragraphs.join('\n\n') : '';
  const fullText = paragraphs
    ? joinedParagraphs
    : accentText
      ? `${text} ${accentText}`
      : text;

  const [inView, setInView] = useState(!motionEnabled);
  const [count, setCount] = useState(motionEnabled ? 0 : fullText.length);
  const [justFinished, setJustFinished] = useState(false);

  useEffect(() => {
    if (!motionEnabled) {
      setInView(true);
      setCount(fullText.length);
      setJustFinished(false);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [motionEnabled, fullText.length]);

  useEffect(() => {
    if (!motionEnabled || !inView) return;
    if (count >= fullText.length) {
      setJustFinished(true);
      return;
    }

    const timer = setTimeout(() => {
      setCount((c) => Math.min(c + charsPerTick, fullText.length));
    }, speed);
    return () => clearTimeout(timer);
  }, [motionEnabled, inView, count, fullText.length, speed, charsPerTick]);

  const isTyping = motionEnabled && inView && count < fullText.length;
  const showBox = isTyping || (motionEnabled && justFinished);

  if (paragraphs) {
    const visibleSlice = fullText.slice(0, count);
    const parts = visibleSlice.split('\n\n');

    return (
      <div ref={ref} className={`relative ${className}`}>
        {/* Invisible full text reserves exact layout height to prevent page shift */}
        <div aria-hidden="true" className="invisible space-y-4">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Typed overlay */}
        <div className="absolute inset-0 space-y-4">
          {parts.map((p, idx) => (
            <p key={idx}>
              {p}
              {isTyping && idx === parts.length - 1 && (
                <span aria-hidden="true" className="print-caret" />
              )}
            </p>
          ))}
        </div>

        {showBox && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-2 border border-[#3b82f6]/80 ${
              isTyping ? 'bg-[#3b82f6]/[0.06]' : 'blueprint-box-flash'
            }`}
          >
            <span className="absolute -top-[16px] left-0 px-1.5 py-[1px] bg-[#3b82f6] text-white text-[9px] font-bold tracking-wider uppercase leading-tight rounded-t-[3px]">
              {label}
            </span>
            <span className="absolute -top-[3px] -left-[3px] w-[5px] h-[5px] bg-white border border-[#3b82f6]" />
            <span className="absolute -top-[3px] -right-[3px] w-[5px] h-[5px] bg-white border border-[#3b82f6]" />
            <span className="absolute -bottom-[3px] -left-[3px] w-[5px] h-[5px] bg-white border border-[#3b82f6]" />
            <span className="absolute -bottom-[3px] -right-[3px] w-[5px] h-[5px] bg-white border border-[#3b82f6]" />
          </span>
        )}
      </div>
    );
  }

  const splitAt = text.length;
  const visibleMain = fullText.slice(0, Math.min(count, splitAt));
  const visibleAccent = count > splitAt ? fullText.slice(splitAt, count) : '';

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <span>{visibleMain}</span>
      {visibleAccent && <span className="text-[#d12031]">{visibleAccent}</span>}
      {isTyping && <span aria-hidden="true" className="print-caret" />}

      {showBox && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-x-1.5 -inset-y-0.5 border border-[#3b82f6]/80 ${
            isTyping ? 'bg-[#3b82f6]/[0.06]' : 'blueprint-box-flash'
          }`}
        >
          <span className="absolute -top-[16px] left-0 px-1.5 py-[1px] bg-[#3b82f6] text-white text-[9px] font-bold tracking-wider uppercase leading-tight rounded-t-[3px]">
            {label}
          </span>
          <span className="absolute -top-[3px] -left-[3px] w-[5px] h-[5px] bg-white border border-[#3b82f6]" />
          <span className="absolute -top-[3px] -right-[3px] w-[5px] h-[5px] bg-white border border-[#3b82f6]" />
          <span className="absolute -bottom-[3px] -left-[3px] w-[5px] h-[5px] bg-white border border-[#3b82f6]" />
          <span className="absolute -bottom-[3px] -right-[3px] w-[5px] h-[5px] bg-white border border-[#3b82f6]" />
        </span>
      )}
    </div>
  );
}

export function SectionEyebrow({ children }) {
  return (
    <p className="text-[0.78rem] font-bold uppercase tracking-[0.14em] text-[#d12031] mb-2">
      {children}
    </p>
  );
}
