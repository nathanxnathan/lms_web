import Link from "next/link";
import { SCHOOL_PROFILE } from "../lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#1e3d30] text-[#f5f3e8]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:px-12">
        <div>
          <Link href="/#home" className="text-lg font-semibold tracking-tight">
            {SCHOOL_PROFILE.name}
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#c5d0c7]">
            A welcoming place to learn, explore, and grow together.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f0cc75]">
              Contact us
            </h2>
            <a
              className="mt-3 block text-sm text-[#e1e8e1] hover:text-white"
              href={`mailto:${SCHOOL_PROFILE.email}`}
            >
              {SCHOOL_PROFILE.email}
            </a>
            <a
              className="mt-2 block text-sm text-[#e1e8e1] hover:text-white"
              href={`tel:${SCHOOL_PROFILE.phone.replace(/[^\d+]/g, "")}`}
            >
              {SCHOOL_PROFILE.phone}
            </a>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f0cc75]">
              School address
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#e1e8e1]">
              {SCHOOL_PROFILE.address}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-[#b8c5bb]">
        © 2026 {SCHOOL_PROFILE.name}. All rights reserved.
      </div>
    </footer>
  );
}
