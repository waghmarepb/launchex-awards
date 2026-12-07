import React from 'react';

interface NominationItem {
  title: string;
  subtitle: string;
  comingSoon?: boolean;
}

interface SubmissionsSectionProps {
  onSelectCategory: (category: string) => void;
}

const SUBMISSIONS_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260514_154120_b89bfedd-530d-4ebb-9eb7-42eeafe08667.mp4';

const LEFT_NOMINATIONS: NominationItem[] = [
  {
    title: 'Lead',
    subtitle: 'AI venture for commerce',
  },
  {
    title: 'Emerging innovations',
    subtitle: 'in food commerce',
  },
  {
    title: 'The finest innovations',
    subtitle: 'for learners and young students',
  },
];

const RIGHT_NOMINATIONS: NominationItem[] = [
  {
    title: 'Innovations for advanced',
    subtitle: 'career training',
  },
  {
    title: 'The finest innovations',
    subtitle: 'in finance',
  },
  {
    title: 'Categories',
    subtitle: 'coming soon',
    comingSoon: true,
  },
];

interface NominationCardProps {
  item: NominationItem;
  onSelect: (category: string) => void;
}

function NominationCard({ item, onSelect }: NominationCardProps) {
  const fullLabel = `${item.title} ${item.subtitle}`;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!item.comingSoon) {
      onSelect(fullLabel);
    } else {
      onSelect('General Entry / Upcoming Category');
    }
  };

  return (
    <a
      href="#entry"
      onClick={handleClick}
      className="group relative block w-full max-w-[20em] h-[5em] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#066377]"
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polygon
          points="14,0 100,0 100,86 86,100 0,100 0,14"
          fill="none"
          stroke="rgba(6, 99, 119, 0.25)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          className="transition-colors duration-200 group-hover:stroke-[#066377]"
        />
      </svg>
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-5 text-[#154359]">
        <span className="text-[13px] font-semibold leading-snug">{item.title}</span>
        <span className="text-[12px] font-normal opacity-80 leading-snug mt-0.5">
          {item.subtitle}
        </span>
      </div>
    </a>
  );
}

export function SubmissionsSection({ onSelectCategory }: SubmissionsSectionProps) {
  return (
    <section
      id="submissions"
      className="relative overflow-hidden bg-[#F0F0F0] py-20 sm:py-28 px-6 sm:px-10"
    >
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr] items-center lg:items-start gap-10 lg:gap-12">
        {/* Center Column (first on mobile, middle on lg) */}
        <div className="order-1 lg:order-2 flex flex-col items-center text-center shrink-0">
          <span className="text-[12px] tracking-[0.24em] uppercase text-[#154359]">
            [submissions]
          </span>
          <h2 className="font-firs text-[44px] sm:text-[54px] font-semibold tracking-tight uppercase text-[#154359] leading-none mt-2">
            submissions
          </h2>
          <div className="mt-6 sm:mt-8 w-[220px] h-[220px] sm:w-[380px] sm:h-[380px] lg:w-[460px] lg:h-[460px] overflow-hidden bg-[#e5e7e9]">
            <video
              className="w-full h-full object-cover"
              src={SUBMISSIONS_VIDEO_URL}
              autoPlay
              loop
              muted
              playsInline
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Left Nominations (second on mobile, left on lg) */}
        <div className="order-2 lg:order-1 w-full flex flex-col items-center lg:items-end gap-5 lg:mt-36">
          {LEFT_NOMINATIONS.map((item) => (
            <NominationCard
              key={item.title + item.subtitle}
              item={item}
              onSelect={onSelectCategory}
            />
          ))}
        </div>

        {/* Right Nominations (third on mobile, right on lg) */}
        <div className="order-3 lg:order-3 w-full flex flex-col items-center lg:items-start gap-5 lg:mt-36">
          {RIGHT_NOMINATIONS.map((item) => (
            <NominationCard
              key={item.title + item.subtitle}
              item={item}
              onSelect={onSelectCategory}
            />
          ))}
        </div>
      </div>

      {/* Bottom Fade Gradient */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-40 sm:h-56 z-10 section-bottom-fade"
        aria-hidden="true"
      />
    </section>
  );
}
