import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/siteContent';

interface WorkSectionProps {
  onOpenLightbox: (index: number) => void;
}

function ProjectImage({
  project,
  onOpen,
}: {
  project: ProjectItem;
  onOpen: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View full preview of ${project.title}`}
      className={`group relative block w-full overflow-hidden bg-surface text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt ${
        project.featured ? 'h-[260px] sm:h-[360px] lg:h-[430px]' : 'h-[250px] sm:h-[290px]'
      }`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-surface px-6 text-center">
          <p className="font-display text-[20px] font-semibold text-ink">
            {project.title}
          </p>
          <p className="mt-1 text-[13px] text-ink-muted">{project.category}</p>
        </div>
      ) : (
        <img
          src={project.image}
          alt={project.alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full transition-transform duration-300 ease-out ${project.previewClassName}`}
        />
      )}

      <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 bg-obsidian/90 px-3 py-2 text-[12px] font-medium text-white backdrop-blur-xs transition-colors duration-150 group-hover:bg-cobalt">
        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        View preview
      </span>
    </button>
  );
}

export function WorkSection({ onOpenLightbox }: WorkSectionProps) {
  return (
    <section id="work" className="mx-auto max-w-[1160px] px-6 py-20 md:py-28">
      <p className="text-[12px] font-medium tracking-[0.04em] text-ink-muted">
        03 — Selected projects
      </p>

      <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 className="font-display text-[clamp(2.1rem,4.1vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-ink">
          Work that speaks
          <br />
          for itself.
        </h2>
        <p className="max-w-[38ch] text-[14px] leading-[1.65] text-ink-muted">
          A few website projects from our growing portfolio. Each one starts
          with a different business and a different goal.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <article
            key={project.id}
            className={project.featured ? 'md:col-span-2' : ''}
          >
            <ProjectImage
              project={project}
              onOpen={() => onOpenLightbox(index)}
            />

            <div className="mt-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[12px] text-ink-muted tabular-nums">
                  {project.index} · {project.category}
                </p>
                <h3 className="mt-1 font-display text-[23px] font-semibold tracking-[-0.035em] text-ink md:text-[26px]">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onOpenLightbox(index)}
                className="inline-flex shrink-0 items-center gap-1 self-start text-[12px] font-medium text-ink-muted transition-colors hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt sm:self-auto"
              >
                {project.discipline}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-2.5 max-w-[66ch] text-[14px] leading-[1.65] text-ink-muted">
              {project.summary}
            </p>

            {/* Feedback quote separated by hairline divider and whitespace */}
            <figure className="mt-5 border-t border-line pt-4">
              <blockquote className="text-[14px] leading-[1.6] text-ink/90">
                “{project.feedbackQuote}”
              </blockquote>
              <figcaption className="mt-2 flex flex-col gap-1 text-[12px] sm:flex-row sm:items-center sm:gap-2">
                <span className="font-semibold text-ink">
                  Project feedback · {project.feedbackAuthor}
                </span>
                <span className="hidden text-ink-muted sm:inline" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#8a5d1c]">
                  {project.feedbackNotice}
                </span>
              </figcaption>
            </figure>
          </article>
        ))}
      </div>
    </section>
  );
}
