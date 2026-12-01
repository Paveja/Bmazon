import Link from 'next/link';
import ApproachSection from './_components/approach-section';
import FeaturesSection from './_components/features-section';

export default function Home() {
  return (
    <main id="top" className="overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <header className="border-border flex min-h-20 items-center justify-between border-b">
          <Link
            aria-label="Your product home"
            className="font-heading min-h-11 content-center text-xl"
            href="#top"
          >
            Your product
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 sm:flex">
            <Link
              className="focus-visible:outline-ring min-h-11 content-center text-sm font-medium transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4"
              href="#approach"
            >
              Approach
            </Link>
            <Link
              className="focus-visible:outline-ring min-h-11 content-center text-sm font-medium transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4"
              href="#details"
            >
              Details
            </Link>
          </nav>
          <Link
            className="bg-primary text-primary-foreground focus-visible:outline-ring min-h-11 content-center rounded-[var(--radius-control)] px-5 py-3 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 active:scale-[0.98]"
            href="#details"
          >
            Explore
          </Link>
        </header>

        <section
          aria-labelledby="hero-title"
          className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-28"
        >
          <div className="motion-safe:animate-rise">
            <h1
              className="font-heading max-w-xl text-4xl leading-10 text-balance sm:text-5xl sm:leading-[1.08]"
              id="hero-title"
            >
              A better way to [main benefit].
            </h1>
            <p className="mt-6 max-w-prose text-base leading-7 text-pretty">
              Describe [product name] and how it helps [target audience] in one clear sentence.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                className="bg-primary text-primary-foreground focus-visible:outline-ring min-h-12 content-center rounded-[var(--radius-control)] px-6 py-3 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 active:scale-[0.98]"
                href="#details"
              >
                Explore the details
              </Link>
              <Link
                className="focus-visible:outline-ring min-h-12 content-center rounded-[var(--radius-control)] px-4 py-3 text-sm font-semibold underline decoration-1 underline-offset-4 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4"
                href="#approach"
              >
                See the approach
              </Link>
            </div>
          </div>

          <div className="motion-safe:animate-rise motion-safe:[animation-delay:80ms]">
            <div className="bg-primary text-primary-foreground flex min-h-[360px] flex-col justify-between rounded-[var(--radius-container)] p-8 sm:min-h-[400px] sm:p-10">
              <div className="border-primary-foreground flex items-center justify-between border-b pb-4">
                <span className="text-sm font-medium tracking-[0.16em] uppercase">
                  Made for [your audience]
                </span>
                <span aria-hidden="true" className="text-2xl">
                  +
                </span>
              </div>
              <p className="font-heading max-w-sm text-4xl leading-tight text-balance sm:text-5xl">
                A thoughtful way to [main benefit].
              </p>
              <p className="max-w-xs text-base leading-7">
                Add one honest product difference here.
              </p>
            </div>
          </div>
        </section>

        <FeaturesSection />
        <ApproachSection />
      </div>

      <section
        aria-labelledby="details-title"
        className="bg-primary text-primary-foreground px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
        id="details"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
          <h2
            className="font-heading max-w-2xl text-4xl leading-10 text-balance sm:text-5xl sm:leading-[1.08]"
            id="details-title"
          >
            Ready to [main benefit]?
          </h2>
          <Link
            className="border-primary-foreground focus-visible:outline-primary-foreground min-h-12 content-center rounded-[var(--radius-control)] border px-6 py-3 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 active:scale-[0.98]"
            href="#approach"
          >
            Explore the approach
          </Link>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8 text-sm sm:px-10 lg:px-16">
        <span>Your product</span>
        <Link
          className="focus-visible:outline-ring min-h-11 content-center underline decoration-1 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
          href="#top"
        >
          Back to top
        </Link>
      </footer>
    </main>
  );
}
