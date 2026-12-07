/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useRef, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { SubmissionsSection } from './components/SubmissionsSection';
import { AboutSection } from './components/AboutSection';
import { EntryModal, type ModalMode } from './components/EntryModal';

const NAV_ITEMS = [
  { label: 'About', action: 'scroll', target: 'about' },
  { label: 'Submissions', action: 'scroll', target: 'submissions' },
  { label: 'Venue', action: 'modal', target: 'venue' },
  { label: 'Judges', action: 'modal', target: 'judges' },
  { label: 'Connect', action: 'modal', target: 'connect' },
] as const;

export default function App() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState<'01' | '02' | '03'>('01');
  const [modalMode, setModalMode] = useState<ModalMode | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);

  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const submissionsEl = container.querySelector<HTMLElement>('#submissions');
    const aboutEl = container.querySelector<HTMLElement>('#about');
    const scrollTop = container.scrollTop;
    const viewportMid = scrollTop + container.clientHeight * 0.45;

    if (aboutEl && viewportMid >= aboutEl.offsetTop) {
      setActivePage('03');
    } else if (submissionsEl && viewportMid >= submissionsEl.offsetTop) {
      setActivePage('02');
    } else {
      setActivePage('01');
    }
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    if (sectionId === 'hero') {
      container.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetEl = container.querySelector<HTMLElement>(`#${sectionId}`);
    if (targetEl) {
      container.scrollTo({ top: targetEl.offsetTop, behavior: 'smooth' });
    }
  }, []);

  const handleOpenEntryModal = useCallback((category?: string) => {
    setSelectedCategory(category);
    setModalMode('entry');
  }, []);

  return (
    <div className="h-screen bg-white p-3 sm:p-5">
      <div className="relative w-full h-full overflow-hidden rounded-[28px] sm:rounded-[36px] bg-white">
        {/* Scrollable Content */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="absolute inset-0 overflow-y-auto overflow-x-hidden no-scrollbar scroll-smooth"
        >
          <main>
            <HeroSection
              onOpenEntryModal={handleOpenEntryModal}
              onScrollToTop={() => scrollToSection('hero')}
            />
            <SubmissionsSection onSelectCategory={handleOpenEntryModal} />
            <AboutSection />
          </main>
        </div>

        {/* Persistent Top Navigation Bar */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center absolute top-0 left-1/2 -translate-x-1/2 z-40 bg-white rounded-b-[28px] px-6 lg:px-10 py-4 gap-6 lg:gap-10"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -left-6 w-6 h-6 bg-white nav-corner-left"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -right-6 w-6 h-6 bg-white nav-corner-right"
          />

          {NAV_ITEMS.map((item) =>
            item.action === 'scroll' ? (
              <a
                key={item.label}
                href={`#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.target);
                }}
                className="text-[11px] uppercase tracking-[0.14em] font-medium text-neutral-800 hover:text-neutral-500 transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setSelectedCategory(undefined);
                  setModalMode(item.target);
                }}
                className="text-[11px] uppercase tracking-[0.14em] font-medium text-neutral-800 hover:text-neutral-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {item.label}
              </button>
            )
          )}
        </nav>

        {/* Bottom-Left Scroll Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 sm:bottom-6 left-4 sm:left-8 z-40 text-white/80 text-[10px] font-medium uppercase tracking-[0.18em] mix-blend-difference"
        >
          Scroll to discover
        </div>

        {/* Bottom-Right Page Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 sm:bottom-6 right-4 sm:right-8 z-40 flex items-center gap-3 text-white/80 text-[10px] font-medium uppercase tracking-[0.18em] mix-blend-difference tabular-nums"
        >
          <span>{activePage}</span>
          <span className="w-8 h-px bg-white/40" />
          <span>05</span>
        </div>
      </div>

      {/* Entry / Info Modal */}
      <EntryModal
        mode={modalMode}
        initialCategory={selectedCategory}
        onClose={() => setModalMode(null)}
        onSwitchMode={(nextMode) => setModalMode(nextMode)}
      />
    </div>
  );
}
