import { ArrowUp, Instagram, MessageCircle } from 'lucide-react';
import { STUDIO_CONTACT, TEAM_MEMBERS } from '../data/siteContent';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="bg-obsidian pb-7 pt-14 text-white/80">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-[1.2fr_1fr_1fr]">
            {/* Brand column */}
            <div>
              <a
                href="#home"
                className="w-fit font-display text-[22px] font-extrabold tracking-[-0.045em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
              >
                TANTRA<span className="text-cobalt">X.</span>
                <span className="mt-1 block font-sans text-[11px] font-semibold tracking-[0.2em] text-ember">
                  IDEAS TO IMPACT
                </span>
              </a>
              <p className="mt-4 max-w-[32ch] text-[13px] leading-[1.65] text-white/65">
                Digital marketing, web development and freelance studio helping
                businesses build a clear and confident online presence.
              </p>
            </div>

            {/* Owner numbers */}
            <div>
              <p className="text-[12px] font-semibold tracking-[0.06em] text-white/55">
                Owners
              </p>
              <ul className="mt-4 space-y-2.5 text-[13px]">
                {TEAM_MEMBERS.map((member) => (
                  <li key={member.name} className="text-white/80">
                    <span className="font-semibold text-white">
                      {member.name}
                    </span>{' '}
                    ·{' '}
                    <a
                      href={member.phoneHref}
                      className="tabular-nums text-white/75 transition-colors hover:text-white"
                    >
                      {member.phoneDisplay}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct & Social links */}
            <div>
              <p className="text-[12px] font-semibold tracking-[0.06em] text-white/55">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-[13px]">
                <li>
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                      'Hi TANTRAX, I would like to discuss a project.',
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/80 tabular-nums transition-colors hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-whatsapp" aria-hidden="true" />
                    WhatsApp: {STUDIO_CONTACT.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
                  >
                    <Instagram className="h-3.5 w-3.5 text-ember" aria-hidden="true" />
                    Instagram: {STUDIO_CONTACT.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-white/15 pt-5 text-[12px] text-white/55 sm:flex-row sm:items-center">
            <span>© {year} TANTRAX. All rights reserved.</span>
            <a
              href="#home"
              className="inline-flex min-h-[36px] w-fit items-center gap-1.5 text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* Compact floating WhatsApp button */}
      <a
        href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
          'Hi TANTRAX, I would like to enquire about your services.',
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with TANTRAX on WhatsApp"
        className="fixed bottom-5 right-5 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-white shadow-md transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    </>
  );
}
