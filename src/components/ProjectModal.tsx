import { BarChart3, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { WorkItem } from '../data/portfolioData';
import { DiamondStar } from './Ornaments';

interface ProjectModalProps {
  item: WorkItem | null;
  onClose: () => void;
}

export function ProjectModal({ item, onClose }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="no-print animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#18080A]/80 p-4 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#F3EAE1] text-[#36171A] border border-[#C8A695]/60 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close control */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#2A1114]/90 text-[#F4ECE4] transition-colors hover:bg-[#411C20] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4ECE4]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Locked 16:9 / 4:3 visual header */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#2A1114]">
          {!imgFailed ? (
            <img
              src={item.image}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-burgundy-velvet p-6 text-center text-[#F4ECE4]">
              <BarChart3 className="h-10 w-10 text-[#D9BFB1]" />
              <p className="font-editorial text-2xl">{item.shortTitle}</p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D0B0D]/80 via-[#1D0B0D]/20 to-transparent" />
          <div className="absolute bottom-5 left-6 right-14 text-[#F4ECE4]">
            <p className="text-xs tracking-wide text-[#D9BFB1]">
              {item.subtitle}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 font-editorial text-2xl sm:text-4xl font-normal leading-tight text-balance"
            >
              {item.title}
            </h2>
          </div>
        </div>

        {/* Content body */}
        <div className="space-y-6 p-6 sm:p-8 lg:p-10">
          <p className="text-[15px] leading-relaxed text-[#4B2C28] max-w-[65ch]">
            {item.summary}
          </p>

          <div className="border-t border-[#36171A]/12 pt-6">
            <div className="flex items-center gap-2 text-[#674741]">
              <DiamondStar className="h-2.5 w-2.5 text-[#997060]" />
              <h3 className="font-editorial text-xl font-medium text-[#36171A]">
                Key Work &amp; Contributions
              </h3>
            </div>
            <ul className="mt-4 space-y-3">
              {item.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#4B2C28]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#997060]"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[#36171A]/12 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#674741]">
                Tools &amp; Focus Areas
              </p>
              <p className="mt-2 text-sm text-[#36171A] leading-relaxed">
                {item.tools.join(' · ')}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-wider text-[#674741]">
                Analytical Takeaway
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#4B2C28]">
                {item.outcome}
              </p>
            </div>
          </div>

          <div className="flex justify-end border-t border-[#36171A]/12 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-sm bg-[#2A1114] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F4ECE4] transition-colors hover:bg-[#411C20] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1114]"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
