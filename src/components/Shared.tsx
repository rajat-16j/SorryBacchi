import { ReactNode } from 'react';
import { Heart, ChevronRight } from 'lucide-react';
import { Link } from './Link';

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="heart-bg min-h-screen relative overflow-hidden">
      <FloatingHearts />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function FloatingHearts({ count = 14 }: { count?: number }) {
  const hearts = Array.from({ length: count }, (_, i) => ({
    left: `${(i * 37 + 8) % 96}%`,
    delay: `${(i * 1.7) % 12}s`,
    duration: `${11 + ((i * 3) % 9)}s`,
    size: 12 + ((i * 7) % 18),
    opacity: 0.12 + ((i % 5) * 0.05),
  }));
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {hearts.map((h, i) => (
        <Heart
          key={i}
          className="absolute bottom-[-40px] text-rose-400 animate-drift"
          style={{
            left: h.left,
            width: h.size,
            height: h.size,
            animationDelay: h.delay,
            animationDuration: h.duration,
            opacity: h.opacity,
          }}
          fill="currentColor"
        />
      ))}
    </div>
  );
}

export function PageNav({
  current,
  label,
  next,
}: {
  current: string;
  label: string;
  next: string;
}) {
  return (
    <div className="w-full max-w-2xl mx-auto px-6 pb-16 flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
      <span className="font-sans text-sm uppercase tracking-[0.3em] text-rose-900/50">{current}</span>
      <Link
        href={next}
        className="group inline-flex items-center gap-3 bg-rose-500 hover:bg-rose-600 text-white font-sans font-medium px-8 py-4 rounded-full shadow-lg shadow-rose-300/50 transition-all duration-300 hover:shadow-xl hover:shadow-rose-400/50 hover:-translate-y-0.5"
      >
        {label}
        <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-serif text-3xl sm:text-4xl text-rose-950 text-balance leading-tight">
      {children}
    </h2>
  );
}

export function HeartDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-6">
      <span className="h-px w-16 bg-rose-300/70" />
      <Heart className="w-5 h-5 text-rose-400 animate-heartbeat" fill="currentColor" />
      <span className="h-px w-16 bg-rose-300/70" />
    </div>
  );
}
