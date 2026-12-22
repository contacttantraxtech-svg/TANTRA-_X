import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/siteContent';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  total: number;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectLightbox({
  project,
  total,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} full screenshot preview`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-[1060px] flex-col overflow-hidden bg-canvas text-ink"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-[12px] text-ink-muted tabular-nums">
              {project.index} / {String(total).padStart(2, '0')} · {project.category}
            </p>
            <h3 className="truncate font-display text-[20px] font-semibold tracking-[-0.03em] text-ink">
              {project.title}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="inline-flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-cobalt"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="inline-flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-cobalt"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="ml-1 inline-flex h-10 w-10 items-center justify-center bg-obsidian text-white transition-colors hover:bg-cobalt focus-visible:outline-2 focus-visible:outline-cobalt"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Image viewport */}
        <div className="flex-1 overflow-auto bg-obsidian/5 p-3 sm:p-5">
          <img
            src={project.image}
            alt={project.alt}
            referrerPolicy="no-referrer"
            className="mx-auto max-h-[60vh] w-auto max-w-full bg-white object-contain"
          />
        </div>

        {/* Caption footer */}
        <div className="flex flex-col justify-between gap-3 border-t border-line px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <p className="max-w-[60ch] text-[13px] leading-relaxed text-ink-muted">
            {project.summary}
          </p>
          <span className="shrink-0 text-[12px] text-ink-muted tabular-nums">
            Viewing {currentIndex + 1} of {total}
          </span>
        </div>
      </div>
    </div>
  );
}
