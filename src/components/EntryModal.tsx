import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export type ModalMode = 'entry' | 'venue' | 'judges' | 'connect';

interface EntryModalProps {
  mode: ModalMode | null;
  initialCategory?: string;
  onClose: () => void;
  onSwitchMode: (mode: ModalMode) => void;
}

const CATEGORIES = [
  'Lead AI venture for commerce',
  'Emerging innovations in food commerce',
  'The finest innovations for learners and young students',
  'Innovations for advanced career training',
  'The finest innovations in finance',
  'General Entry / Upcoming Category',
];

export function EntryModal({
  mode,
  initialCategory,
  onClose,
  onSwitchMode,
}: EntryModalProps) {
  const [ventureName, setVentureName] = useState('');
  const [founderName, setFounderName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(initialCategory || CATEGORIES[0]);
  const [pitch, setPitch] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
    }
    setSubmitted(false);
    setError('');
  }, [initialCategory, mode]);

  useEffect(() => {
    if (!mode) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ventureName.trim() || !founderName.trim() || !email.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#154359]/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#F0F5F7] text-[#154359] p-7 sm:p-9 clip-modal shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#066377] font-medium">
              {mode === 'entry' && '[entry form]'}
              {mode === 'venue' && '[venue]'}
              {mode === 'judges' && '[judges]'}
              {mode === 'connect' && '[connect]'}
            </p>
            <h3
              id="modal-title"
              className="font-firs text-[28px] sm:text-[34px] font-semibold uppercase tracking-tight leading-none mt-2"
            >
              {mode === 'entry' && 'Submit your venture'}
              {mode === 'venue' && 'Award ceremony venue'}
              {mode === 'judges' && 'Selection committee'}
              {mode === 'connect' && 'Connect with Launchex'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] uppercase tracking-[0.16em] font-medium text-[#154359]/70 hover:text-[#154359] transition-colors py-1 px-2 cursor-pointer"
          >
            Close
          </button>
        </div>

        {mode === 'venue' && (
          <div className="mt-6 space-y-4 text-[15px] leading-[1.6]">
            <p>
              Launchex Prizes brings together pioneering founders, venture partners, and technical
              leaders across Eastern Europe alongside global remote finalists.
            </p>
            <div className="border-t border-[#066377]/20 pt-4 space-y-2 text-[13px]">
              <p className="font-semibold text-[#154359]">Main Hub &amp; Live Broadcast</p>
              <p className="opacity-80">
                Launchex.Hub Innovation Forum · Warsaw &amp; Eastern European Partner Hubs
              </p>
              <p className="opacity-80">
                Finalist pitches are hosted in person with simultaneous live streaming for
                local-language innovators worldwide.
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSwitchMode('entry')}
                className="group inline-flex items-center gap-2 bg-[#066377] text-white text-[11px] uppercase tracking-[0.14em] font-medium px-6 py-3 clip-cta transition-all duration-200 hover:brightness-125 cursor-pointer"
              >
                <span>Send in your entry form</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        )}

        {mode === 'judges' && (
          <div className="mt-6 space-y-4 text-[15px] leading-[1.6]">
            <p>
              Entries are evaluated by active venture investors, founders, and domain operators from
              the Launchex.Hub network and 120+ regional accelerator programs.
            </p>
            <div className="border-t border-[#066377]/20 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
              <div>
                <p className="font-semibold">Commerce &amp; AI Track</p>
                <p className="opacity-80 mt-0.5">
                  Applied machine learning founders &amp; retail infrastructure partners
                </p>
              </div>
              <div>
                <p className="font-semibold">Education &amp; Finance Track</p>
                <p className="opacity-80 mt-0.5">
                  EdTech builders, fintech operators, and institutional seed funds
                </p>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSwitchMode('entry')}
                className="group inline-flex items-center gap-2 bg-[#066377] text-white text-[11px] uppercase tracking-[0.14em] font-medium px-6 py-3 clip-cta transition-all duration-200 hover:brightness-125 cursor-pointer"
              >
                <span>Submit your venture</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        )}

        {(mode === 'entry' || mode === 'connect') && (
          <>
            {submitted ? (
              <div className="mt-6 space-y-4">
                <p className="text-[16px] leading-[1.6] font-medium text-[#154359]">
                  {mode === 'entry'
                    ? `Your entry for "${ventureName}" has been received.`
                    : `Thank you, ${founderName}. Our team will follow up shortly.`}
                </p>
                <p className="text-[14px] leading-[1.5] text-[#154359]/80">
                  We have logged your submission under <span className="font-medium">{category}</span>{' '}
                  and sent confirmation details to <span className="font-medium">{email}</span>.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 bg-[#066377] text-white text-[11px] uppercase tracking-[0.14em] font-medium px-6 py-3 clip-cta transition-all duration-200 hover:brightness-125 cursor-pointer"
                  >
                    Return to page
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="venture-name"
                    className="block text-[11px] uppercase tracking-[0.16em] font-medium mb-1.5"
                  >
                    {mode === 'entry' ? 'Venture / Project Name *' : 'Organization *'}
                  </label>
                  <input
                    id="venture-name"
                    type="text"
                    value={ventureName}
                    onChange={(e) => setVentureName(e.target.value)}
                    placeholder="e.g. Nordik Commerce AI"
                    className="w-full bg-white border border-[#066377]/25 px-3.5 py-2.5 text-[14px] text-[#154359] placeholder:text-[#154359]/40 focus:outline-none focus:border-[#066377]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="founder-name"
                      className="block text-[11px] uppercase tracking-[0.16em] font-medium mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="founder-name"
                      type="text"
                      value={founderName}
                      onChange={(e) => setFounderName(e.target.value)}
                      placeholder="Full name"
                      className="w-full bg-white border border-[#066377]/25 px-3.5 py-2.5 text-[14px] text-[#154359] placeholder:text-[#154359]/40 focus:outline-none focus:border-[#066377]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="founder-email"
                      className="block text-[11px] uppercase tracking-[0.16em] font-medium mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="founder-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="founder@venture.io"
                      className="w-full bg-white border border-[#066377]/25 px-3.5 py-2.5 text-[14px] text-[#154359] placeholder:text-[#154359]/40 focus:outline-none focus:border-[#066377]"
                    />
                  </div>
                </div>

                {mode === 'entry' && (
                  <div>
                    <label
                      htmlFor="nomination-category"
                      className="block text-[11px] uppercase tracking-[0.16em] font-medium mb-1.5"
                    >
                      Submission Category
                    </label>
                    <select
                      id="nomination-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-white border border-[#066377]/25 px-3.5 py-2.5 text-[14px] text-[#154359] focus:outline-none focus:border-[#066377]"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="venture-pitch"
                    className="block text-[11px] uppercase tracking-[0.16em] font-medium mb-1.5"
                  >
                    {mode === 'entry' ? 'Brief Innovation Summary' : 'Message'}
                  </label>
                  <textarea
                    id="venture-pitch"
                    rows={3}
                    value={pitch}
                    onChange={(e) => setPitch(e.target.value)}
                    placeholder={
                      mode === 'entry'
                        ? 'Describe what you are building and the impact it creates...'
                        : 'Tell us how you would like to collaborate with Launchex Awards...'
                    }
                    className="w-full bg-white border border-[#066377]/25 px-3.5 py-2.5 text-[14px] text-[#154359] placeholder:text-[#154359]/40 focus:outline-none focus:border-[#066377] resize-none"
                  />
                </div>

                {error && <p className="text-[12px] font-medium text-red-700">{error}</p>}

                <div className="pt-1 flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 bg-[#066377] text-white text-[11px] uppercase tracking-[0.14em] font-medium px-6 py-3.5 clip-cta transition-all duration-200 hover:brightness-125 cursor-pointer"
                  >
                    <span>{mode === 'entry' ? 'Send entry form' : 'Send message'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
