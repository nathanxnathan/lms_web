import Link from "next/link";
import { SCHOOL_PROFILE, SITE_NAVIGATION } from "../lib/site";

export function SiteHeader() {
  return (
    <header className="border-b border-[#e7e6dd] bg-[#fbfaf6]">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-4 px-5 py-5 sm:px-8 lg:px-12"
      >
        <Link href="/#home" className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-11 items-center justify-center rounded-full bg-[#214c3a] text-xl font-semibold text-[#f7d889]"
          >
            W
          </span>
          <span className="text-sm font-semibold leading-tight tracking-tight text-[#20372d] sm:text-base">
            {SCHOOL_PROFILE.name}
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-[#7b887e]">
              {SCHOOL_PROFILE.tagline}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-5 text-sm font-medium text-[#53645a] sm:gap-8">
          {SITE_NAVIGATION.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-[#214c3a] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#214c3a]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
