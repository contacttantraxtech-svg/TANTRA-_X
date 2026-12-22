import { ArrowUpRight, Instagram, MessageCircle, Plus } from 'lucide-react';
import {
  PACKAGES,
  STUDIO_CONTACT,
  TEAM_MEMBERS,
  type PricingPackage,
} from '../data/siteContent';

interface PricingAndTeamProps {
  onSelectPlan: (pkg: PricingPackage) => void;
}

export function PricingAndTeam({ onSelectPlan }: PricingAndTeamProps) {
  return (
    <>
      {/* Pricing section */}
      <section id="pricing" className="bg-obsidian py-20 text-canvas md:py-28">
        <div className="mx-auto max-w-[1160px] px-6">
          <p className="text-[12px] font-medium tracking-[0.04em] text-white/65">
            04 — Simple starting packages
          </p>

          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-[clamp(2.1rem,4.1vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-white">
              Clear options.
              <br />
              No confusing quotes.
            </h2>
            <p className="max-w-[38ch] text-[14px] leading-[1.65] text-white/70">
              All amounts shown are starting prices. Final pricing depends on
              the scope, features and content required.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <article
                key={pkg.name}
                className={`flex flex-col border p-7 transition-colors duration-150 ${
                  pkg.featured
                    ? 'border-cobalt bg-[#161a21]'
                    : 'border-white/15 bg-obsidian-soft/60'
                }`}
              >
                <div className="flex items-center justify-between text-[12px] text-white/65">
                  <span className={pkg.featured ? 'font-semibold text-[#5ab4ff]' : ''}>
                    {pkg.tier}
                  </span>
                  <span className="tabular-nums">{pkg.index}</span>
                </div>

                <h3 className="mt-7 font-display text-[25px] font-semibold tracking-[-0.03em] text-white">
                  {pkg.name}
                </h3>

                <div className="mt-2">
                  <p className="font-display text-[38px] font-bold leading-none tracking-[-0.045em] text-white tabular-nums">
                    {pkg.price}
                  </p>
                  <p className="mt-1.5 text-[12px] text-white/60">
                    Starting price
                  </p>
                </div>

                <p className="mt-4 min-h-[44px] text-[13px] leading-[1.6] text-white/72">
                  {pkg.description}
                </p>

                <ul className="mt-6 flex-1 border-t border-white/10">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 border-b border-white/10 py-3 text-[13px] text-white/85"
                    >
                      <Plus
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPlan(pkg)}
                  className={`mt-7 inline-flex min-h-[46px] w-full items-center justify-between px-4 py-3 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt ${
                    pkg.featured
                      ? 'bg-cobalt text-white hover:bg-cobalt-hover'
                      : 'border border-white/25 text-white hover:border-white hover:bg-white hover:text-obsidian'
                  }`}
                >
                  Enquire Now
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>

          <p className="mt-7 max-w-[72ch] text-[12px] leading-[1.6] text-white/60">
            All package prices are starting prices. Domain, hosting, paid tools,
            advertising spend and additional features may be quoted separately
            after confirming project scope.
          </p>
        </div>
      </section>

      {/* Team section */}
      <section id="team" className="mx-auto max-w-[1160px] px-6 py-20 md:py-28">
        <p className="text-[12px] font-medium tracking-[0.04em] text-ink-muted">
          05 — The people behind TANTRAX
        </p>

        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-[clamp(2.1rem,4.1vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-ink">
            Two minds.
            <br />
            One direction.
          </h2>
          <p className="max-w-[38ch] text-[14px] leading-[1.65] text-ink-muted">
            Approachable people, clear conversations and a shared focus on
            delivering good work.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              className="flex flex-col justify-between bg-surface p-8 md:p-10"
            >
              <div>
                <p className="text-[12px] font-semibold tracking-[0.06em] text-cobalt tabular-nums">
                  {member.index} · {member.roleLabel}
                </p>
                <h3 className="mt-6 font-display text-[28px] font-semibold tracking-[-0.04em] text-ink">
                  {member.name}
                </h3>
                <p className="mt-1.5 text-[14px] text-ink-muted">
                  {member.description}
                </p>
              </div>

              <a
                href={member.phoneHref}
                className="mt-8 inline-flex min-h-[44px] w-fit items-center gap-2 border-b border-ink/30 pb-0.5 text-[14px] font-semibold text-ink tabular-nums transition-colors duration-150 hover:border-cobalt hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
              >
                {member.phoneDisplay}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Follow Us section */}
      <section className="border-t border-line bg-surface/65 py-16 md:py-20">
        <div className="mx-auto flex max-w-[1160px] flex-col justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <p className="text-[12px] font-medium tracking-[0.04em] text-ink-muted">
              Follow us
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.65rem,3vw,2.25rem)] font-semibold tracking-[-0.035em] text-ink">
              See recent work and updates on Instagram.
            </h2>
            <p className="mt-2 max-w-[48ch] text-[14px] text-ink-muted">
              Follow <span className="font-semibold text-ink">{STUDIO_CONTACT.instagramHandle}</span>{' '}
              for new launches, or message us directly on WhatsApp for a quick conversation.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2.5 whitespace-nowrap bg-obsidian px-5 py-3 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Follow on Instagram
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                'Hi TANTRAX, I would like to discuss a project.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2.5 whitespace-nowrap border border-line-strong bg-canvas px-5 py-3 text-[13px] font-semibold text-ink transition-colors duration-150 hover:border-whatsapp hover:text-whatsapp focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
