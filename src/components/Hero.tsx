import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/siteContent';

export function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-[1160px] px-6 pb-16 pt-12 md:pb-24 md:pt-16 lg:pb-28 lg:pt-20"
    >
      <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        {/* Left: Editorial copy */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.14em] text-ink-muted">
              IDEAS TO IMPACT · <span className="text-ember">TANTRAX</span>
            </p>

            <h1 className="mt-6 font-display text-[clamp(2.6rem,5.2vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-ink">
              Good ideas deserve a{' '}
              <span className="text-cobalt">great</span> digital presence.
            </h1>

            <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.65] text-ink-muted md:text-[16px]">
              TANTRAX builds purposeful websites, digital brands and
              marketing experiences that help businesses look confident, reach
              more customers and grow online.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="inline-flex min-h-[48px] shrink-0 items-center gap-4 whitespace-nowrap bg-obsidian px-6 py-3.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border-b border-ink/30 pb-0.5 text-[13px] font-semibold text-ink transition-colors duration-150 hover:border-cobalt hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
              >
                Explore Our Work
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-line pt-4 text-[12px] text-ink-muted sm:flex-row sm:items-center lg:mt-16">
            <span>Digital marketing, web development &amp; freelance studio.</span>
            <span>Built around your business, not a template.</span>
          </div>
        </div>

        {/* Right: Clean obsidian showcase with official supplied logo (no excessive glow) */}
        <div className="flex min-h-[360px] flex-col items-center justify-between bg-obsidian p-8 sm:min-h-[430px] lg:h-full lg:min-h-[480px]">
          <div className="flex w-full items-center justify-between text-[11px] tracking-[0.14em] text-white/55">
            <span>TANTRAX</span>
            <span>IDEAS TO IMPACT</span>
          </div>

          <div className="my-6 flex w-full max-w-[380px] items-center justify-center">
            <img
              src={STUDIO_MEDIA.logo}
              alt="Official TANTRAX logo"
              referrerPolicy="no-referrer"
              className="h-auto w-full object-contain mix-blend-lighten"
            />
          </div>

          <div className="flex w-full items-center justify-between border-t border-white/15 pt-4 text-[12px] text-white/65">
            <span>Think clear.</span>
            <span>Make an impact.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
