import { ArrowUpRight } from 'lucide-react';

interface StatCardConfig {
  value: string;
  description: string;
  clipClass: string;
  bgClass: string;
  offsetClass?: string;
  textPosClass: string;
}

const STAT_CARDS: StatCardConfig[] = [
  {
    value: '7+ years',
    description: 'Launchex has served the market, guiding ventures and their journeys',
    clipClass: 'clip-stat-1',
    bgClass: 'stat-bg-1',
    textPosClass: 'left-6 right-6 bottom-6',
  },
  {
    value: '15000+',
    description: 'innovation ventures moved through the Launchex pipeline',
    clipClass: 'clip-stat-2',
    bgClass: 'stat-bg-2',
    offsetClass: 'lg:mt-24',
    textPosClass: 'left-6 right-6 bottom-20',
  },
  {
    value: '120+',
    description: 'accelerator sessions delivered by Launchex across Eastern Europe',
    clipClass: 'clip-stat-3',
    bgClass: 'stat-bg-3',
    textPosClass: 'left-6 right-28 bottom-6',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F0F5F7] py-20 sm:py-28 px-6 sm:px-10"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-12 text-[#154359]">
          <h2 className="font-firs text-[36px] sm:text-[48px] lg:text-[54px] font-semibold uppercase tracking-tight leading-[0.95] shrink-0">
            About
            <br />
            the founders
          </h2>

          <div className="max-w-xl flex flex-col">
            <p className="text-[17px] sm:text-[18px] leading-[1.5]">
              Launchex.Hub is a platform that is part of a portfolio of companies Launchex, for
              sourcing and showcasing groundbreaking innovations.
            </p>
            <p className="text-[17px] sm:text-[18px] leading-[1.5] mt-5">
              Launchex.Hub&apos;s mission is to offer every local-language innovator the chance to
              reshape our world with their pioneering creation.
            </p>

            <a
              href="https://base.launchex.vc/"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-3 text-[14px] font-medium text-[#154359] w-fit transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#154359]"
            >
              <span>Launchex.Hub website</span>
              <span className="w-8 h-8 bg-[#154359] p-[1px] clip-arrow-box inline-flex items-center justify-center shrink-0">
                <span className="w-full h-full bg-[#F0F5F7] clip-arrow-box flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4 text-[#154359] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
          {STAT_CARDS.map((card) => (
            <div
              key={card.value}
              className={`relative w-full h-[280px] sm:h-[340px] bg-white/80 p-[1.5px] ${card.clipClass} ${card.offsetClass ?? ''}`}
            >
              <div
                className={`w-full h-full overflow-hidden bg-cover bg-center ${card.bgClass} ${card.clipClass}`}
                aria-hidden="true"
              />
              <div className={`absolute z-10 ${card.textPosClass}`}>
                <div className="font-firs font-semibold uppercase text-[36px] sm:text-[52px] leading-none stat-gradient-text tabular-nums">
                  {card.value}
                </div>
                <p className="text-[14px] leading-[1.4] text-[#154359] mt-3 max-w-[66%]">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Fade Gradient */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-40 sm:h-56 z-20 section-bottom-fade"
        aria-hidden="true"
      />
    </section>
  );
}
