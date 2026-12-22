import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/siteContent';

interface ServicesAndAboutProps {
  onSelectService: (serviceOption: string) => void;
}

export function ServicesAndAbout({ onSelectService }: ServicesAndAboutProps) {
  return (
    <>
      {/* About section */}
      <section id="about" className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-[1160px] px-6">
          <p className="text-[12px] font-medium tracking-[0.04em] text-ink-muted">
            01 — A little about us
          </p>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <h2 className="font-display text-[clamp(2.1rem,4.1vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-ink">
              Small team.
              <br />
              <span className="text-ink-muted">Big attention to detail.</span>
            </h2>

            <div className="max-w-[56ch]">
              <p className="text-[15px] leading-[1.7] text-ink-muted">
                TANTRAX is a digital studio working with businesses,
                creators and growing brands. We bring design, development and
                digital marketing together to make online experiences feel
                clear, useful and memorable.
              </p>
              <p className="mt-4 text-[15px] leading-[1.7] text-ink-muted">
                We believe good work starts by understanding the people behind a
                business. No unnecessary complexity. Just thoughtful execution
                and honest communication.
              </p>

              <a
                href="#contact"
                className="mt-7 inline-flex min-h-[44px] items-center gap-3 border-b border-ink pb-1 text-[13px] font-semibold text-ink transition-colors duration-150 hover:border-cobalt hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
              >
                Let&apos;s build something useful
                <ArrowUpRight className="h-4 w-4 text-cobalt" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services section */}
      <section id="services" className="bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-[1160px] px-6">
          <p className="text-[12px] font-medium tracking-[0.04em] text-ink-muted">
            02 — What we can do
          </p>

          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-[clamp(2.1rem,4.1vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-ink">
              Services made
              <br />
              for the next step.
            </h2>
            <p className="max-w-[38ch] text-[14px] leading-[1.65] text-ink-muted">
              From your first website to a stronger online presence, we help
              turn your next move into something real.
            </p>
          </div>

          <div className="mt-12 border-t border-line-strong">
            {SERVICES.map((service) => (
              <button
                key={service.index}
                type="button"
                onClick={() => onSelectService(service.serviceOption)}
                className="group grid w-full grid-cols-[44px_1fr_28px] items-start gap-4 border-b border-line-strong py-7 text-left transition-colors duration-150 hover:bg-canvas/45 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cobalt md:grid-cols-[72px_1fr_32px] md:px-2"
              >
                <span className="pt-1 text-[13px] font-semibold text-cobalt tabular-nums">
                  {service.index}.
                </span>
                <div>
                  <h3 className="font-display text-[19px] font-semibold tracking-[-0.03em] text-ink transition-colors duration-150 group-hover:text-cobalt md:text-[22px]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 max-w-[60ch] text-[14px] leading-[1.6] text-ink-muted">
                    {service.description}
                  </p>
                </div>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 text-ink/70 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
