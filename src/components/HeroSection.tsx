import { ArrowUpRight, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onOpenEntryModal: (category?: string) => void;
  onScrollToTop: () => void;
}

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_151648_2bdfbd1c-6bde-4f5d-a967-f57cbced97f6.mp4';

export function HeroSection({ onOpenEntryModal, onScrollToTop }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[calc(100vh-40px)] flex flex-col justify-between overflow-hidden bg-[#cddce4]"
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={HERO_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />

      {/* Video Overlay Gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Bar */}
      <header className="relative z-20 flex items-center justify-between px-4 sm:px-10 pt-5 sm:pt-8">
        <button
          type="button"
          onClick={onScrollToTop}
          className="flex items-center gap-2.5 text-white text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/80"
          aria-label="Launchex Awards home"
        >
          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" strokeWidth={1.5} />
          <span className="flex flex-col">
            <span className="text-[14px] sm:text-[15px] font-semibold tracking-tight leading-tight">
              launchex
            </span>
            <span className="text-[10px] sm:text-[11px] font-light opacity-90 -mt-0.5 leading-tight">
              awards
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenEntryModal()}
          className="group inline-flex items-center gap-2 bg-[#066377] text-white text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-medium px-5 sm:px-6 py-3 sm:py-3.5 clip-cta transition-all duration-200 hover:brightness-125 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span className="hidden sm:inline">Send in your entry form</span>
          <span className="sm:hidden">Enter</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
        </button>
      </header>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center text-[#154359] pt-32 sm:pt-40 pb-24 px-4 my-auto">
        <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.3em] font-medium mb-6 opacity-90">
          Prize for ventures
        </p>
        <h1 className="font-firs font-normal tracking-[-0.04em] leading-[0.9] text-[48px] sm:text-[76px] md:text-[100px] lg:text-[120px] select-none">
          launchex
          <br />
          prizes
        </h1>
        <p className="text-[12px] sm:text-[14px] uppercase tracking-[0.22em] font-medium max-w-md leading-[1.8] opacity-90 mt-8">
          Bridging visions with reality, helping ventures soar up to the stars
        </p>
      </div>
    </section>
  );
}
