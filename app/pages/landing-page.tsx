import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { SCHOOL_PROFILE } from "../lib/site";

const highlights = [
  {
    number: "01",
    title: "Curious minds",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vitae justo sed sapien.",
  },
  {
    number: "02",
    title: "Caring community",
    description:
      "Donec euismod, erat vel tincidunt commodo, neque mi feugiat lectus, vitae.",
  },
  {
    number: "03",
    title: "Room to grow",
    description:
      "Praesent at libero ut magna posuere vestibulum. Vivamus consequat sem.",
  },
];

export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section
          id="home"
          className="overflow-hidden bg-[#fbfaf6] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="max-w-2xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#a27b2f]">
                A bright beginning starts here
              </p>
              <h1 className="font-serif text-5xl leading-[1.08] tracking-tight text-[#20372d] sm:text-6xl lg:text-7xl">
                Growing
                <br />
                <span className="italic text-[#658269]">together.</span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-[#657168] sm:text-lg sm:leading-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. At
                Willow Creek, every learner has the space and support to
                discover what they can become.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href="/enrollment"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#214c3a] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#173a2b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#214c3a]"
                >
                  Explore enrollment
                </Link>
                <a
                  href="#about"
                  className="text-sm font-semibold text-[#214c3a] underline decoration-[#b4c3ae] underline-offset-4 hover:decoration-[#214c3a]"
                >
                  Get to know us
                </a>
              </div>
            </div>

            <div
              aria-label="An illustration celebrating learning and growth"
              role="img"
              className="relative mx-auto flex aspect-[1.08] w-full max-w-[540px] items-center justify-center overflow-hidden rounded-[2rem] bg-[#e6ecdc] sm:rounded-[2.5rem]"
            >
              <div className="absolute -right-10 -top-14 size-56 rounded-full bg-[#f2d78e] sm:size-72" />
              <div className="absolute -bottom-28 -left-12 h-64 w-[120%] -rotate-6 rounded-[50%] bg-[#b8c9ae]" />
              <div className="absolute bottom-0 left-0 h-32 w-full bg-[#88a486]" />
              <div className="relative z-10 flex size-44 items-center justify-center rounded-full border border-white/70 bg-[#fbfaf6]/90 shadow-[0_20px_70px_rgba(39,70,51,0.12)] sm:size-56">
                <div className="flex size-32 flex-col items-center justify-center rounded-full border border-[#d6dfd0] sm:size-40">
                  <span className="font-serif text-6xl italic leading-none text-[#214c3a] sm:text-7xl">
                    W
                  </span>
                  <span className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#7b887e]">
                    Learn & grow
                  </span>
                </div>
              </div>
              <div className="absolute bottom-5 left-5 z-20 rounded-2xl bg-white/95 px-4 py-3 shadow-lg shadow-[#294535]/10 sm:bottom-8 sm:left-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8b967f]">
                  Our promise
                </p>
                <p className="mt-1 text-sm font-semibold text-[#294535]">
                  Every day, a new possibility
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="scroll-mt-6 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a27b2f]">
                The Willow Creek way
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-[#20372d] sm:text-4xl">
                A school where everyone belongs.
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#657168] sm:text-base">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Maecenas euismod, lectus sed facilisis gravida, ipsum enim
                commodo urna, at tincidunt erat neque vitae justo.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {highlights.map((highlight) => (
                <article
                  key={highlight.number}
                  className="rounded-2xl border border-[#e8ebe3] bg-[#fbfaf6] p-6 sm:p-7"
                >
                  <span className="text-xs font-semibold tracking-[0.15em] text-[#a27b2f]">
                    {highlight.number}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-[#294535]">
                    {highlight.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#657168]">
                    {highlight.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="enroll"
          className="scroll-mt-6 bg-[#f2f0e7] px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-3xl bg-[#e6ecdc] p-7 sm:p-10 md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a27b2f]">
                Your next chapter
              </p>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#20372d] sm:text-4xl">
                Come grow with us.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#657168] sm:text-base">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Contact our team to learn more about joining {SCHOOL_PROFILE.name}.
              </p>
            </div>
            <Link
              href="/enrollment"
              className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#214c3a] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#173a2b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#214c3a]"
            >
              Start enrollment
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
