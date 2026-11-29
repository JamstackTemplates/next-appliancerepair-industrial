import { DarkModeToggle } from 'jamstacks';
import { openingHours, phoneHref, publicPhone, wordmark, wordmarkSuffix } from '../content/business';
import { BrassDialLogo } from './art/brass-dial';
import { IconPhone } from './art/workshop-motifs';
import { MobileNav, type NavItem } from './mobile-nav';
import { HeaderPhoneLamp } from './open-badge';
import { SiteLink } from './site-link';

const NAV_ITEMS: readonly NavItem[] = [
  { href: '/appliances/', label: 'Appliances & brands' },
  { href: '/fees/', label: 'Fees' },
  { href: '/model-number/', label: 'Model number' },
  { href: '/contact/', label: 'Contact' },
];

export function SiteHeader() {
  return (
    <header className="hammertone-panel sticky top-0 z-40 border-x-0 border-t-0 border-b-2 border-steel-deep">
      <div className="wrap flex min-h-18 items-center justify-between gap-3 py-2">
        {/* Brand chrome badge: miniature dial + Damion script + Alumni stamp */}
        <SiteLink
          href="/"
          className="group inline-flex items-center gap-2.5 no-underline hover:no-underline"
        >
          <BrassDialLogo className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:rotate-12" />
          <span className="flex flex-col leading-none">
            <span className="font-script text-[1.65rem] leading-none text-ink">
              {wordmark}
            </span>
            {wordmarkSuffix && (
              <span className="font-display text-[0.72rem] font-extrabold tracking-[0.2em] text-muted uppercase">
                {wordmarkSuffix}
              </span>
            )}
          </span>
        </SiteLink>

        {/* Desktop console navigation */}
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map(item => (
            <SiteLink
              key={item.href}
              href={item.href}
              markCurrent="page"
              className="stamp-label py-1 text-ink no-underline transition-colors hover:text-primary [&[aria-current='page']]:border-b-2 [&[aria-current='page']]:border-brass [&[aria-current='page']]:text-primary"
            >
              {item.label}
            </SiteLink>
          ))}
        </nav>

        {/* Right utility strip: phone + lamp, dark toggle, CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {publicPhone && (
            <>
              <a
                href={phoneHref}
                className="hidden items-center gap-2 rounded-ui border border-plate-line bg-paper px-2.5 py-1.5 font-mono text-xs font-bold text-ink no-underline hover:border-steel-deep xl:inline-flex"
              >
                {openingHours.length > 0 && <HeaderPhoneLamp hours={openingHours} />}
                <span>{publicPhone}</span>
              </a>

              <a
                href={phoneHref}
                aria-label={`Call ${publicPhone}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-ui border border-steel-deep bg-panel text-ink lg:hidden"
              >
                <IconPhone className="h-4 w-4" />
              </a>
            </>
          )}

          <DarkModeToggle />

          <SiteLink href="/contact/" className="button hidden text-xs lg:inline-flex">
            Send a repair enquiry
          </SiteLink>

          <MobileNav
            items={NAV_ITEMS}
            phone={publicPhone}
            ctaLabel="Send a repair enquiry"
          />
        </div>
      </div>
    </header>
  );
}
