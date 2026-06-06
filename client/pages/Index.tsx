import { lazy, Suspense, useEffect, useState } from "react";
import { OFFER_URL } from "@/components/SiteLayout";
import { Stars } from "./index-shared";

const IndexBelowFold = lazy(() => import("./IndexBelowFold"));

function useDeferredMount() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let done = false;
    const events = ["scroll", "pointerdown", "touchstart", "keydown"] as const;

    const trigger = () => {
      if (done) return;
      done = true;
      events.forEach((eventName) => {
        window.removeEventListener(eventName, trigger);
      });
      window.clearTimeout(fallback);
      setReady(true);
    };

    events.forEach((eventName) => {
      window.addEventListener(eventName, trigger, { passive: true, once: true });
    });

    // Keep the first mobile paint clean. The full review loads when the
    // reader interacts or shortly after the above-the-fold content is stable.
    const fallback = window.setTimeout(trigger, 6000);

    return () => {
      done = true;
      window.clearTimeout(fallback);
      events.forEach((eventName) => {
        window.removeEventListener(eventName, trigger);
      });
    };
  }, []);

  return ready;
}

export default function Index() {
  const showBelowFold = useDeferredMount();

  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-site px-5 pt-3.5 sm:px-7 sm:pt-5" id="top">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_310px] lg:items-end lg:gap-10">
          <div>
            <h1 className="font-serif text-[clamp(29px,4.6vw,44px)] font-extrabold leading-[1.1] text-navy">
              Top 5 Best Bug Zappers of 2026
            </h1>
            <div className="mt-4 flex items-center gap-2.5 border-y border-line-light py-3">
              <span className="block h-[34px] w-[34px] shrink-0 overflow-hidden rounded-full border border-line">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2Fe53fc148d3da4bac9ad2e9d6adbd4ff5?format=webp&width=96&height=96"
                  alt="Mark Ellison"
                  width={76}
                  height={76}
                  decoding="async"
                  className="h-full w-full scale-125 object-cover object-top"
                />
              </span>
              <div className="text-[15px] leading-tight">
                <div className="font-semibold text-ink">
                  By Mark Ellison · Senior Reviewer
                </div>
                <div className="text-[13px] font-semibold uppercase tracking-[0.04em] text-faint">
                  Updated June 2026
                </div>
              </div>
            </div>

            <p className="mt-4 font-serif text-[clamp(19px,3vw,24px)] font-bold leading-[1.28] text-[#0d2848]">
              Most mosquito solutions promise the same thing. We ran our own
              tests to find out which actually let people enjoy their backyards
              again.
            </p>

            <div className="mt-5 text-[17px] leading-[1.72] text-[#1f2d3d] sm:text-[18px]">
              <p>
                The best results came from one simple difference: automatic defense.
                Mosquitoes do not stop when sprays fade, candles burn out, refills
                run dry, or weak solar zappers lose power. That changed what
                mattered: the winning zapper had to turn mosquito defense from
                something you manage into something that could keep showing up as
                long as mosquitoes did. Once we judged by consistency instead of
                big mosquito-killing claims, the winner became obvious.
              </p>
            </div>

            <div className="mt-5 rounded-md border border-brand/25 bg-brand-soft p-4 shadow-site">
              <div className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-brand">
                Key Finding
              </div>
              <p className="mt-1 text-[17px] leading-[1.65] text-[#1f2d3d]">
                <strong className="text-navy">What separated the winner:</strong>{" "}
                Mosquitoes keep coming every night. The best zapper needs to keep
                working every night — without sprays, refills, or daily setup.
              </p>
            </div>
          </div>

          {/* Top pick card */}
          <aside className="rounded-b-md border border-t-[3px] border-line border-t-brand bg-white p-5 text-center shadow-site sm:p-6 lg:sticky lg:top-[82px]">
            <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#5076d9] px-3 py-1 text-[13px] font-extrabold uppercase tracking-[0.06em] text-white">
              <span>★</span> #1 Best Overall
            </div>
            <div className="mt-4 font-serif text-[26px] font-extrabold text-navy">
              NovaVolt Solar
            </div>
            <p className="mt-4 text-[16px] leading-relaxed text-subtle">
              The clear winner from start to finish — not because it made the
              biggest mosquito claims, but because it delivered the best mix of
              strong solar charging, long-lasting runtime, steady bug draw, and
              real outdoor durability.
            </p>
            <div className="my-4">
              <div className="font-serif text-[48px] font-extrabold leading-none text-navy">
                5.0
              </div>
              <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-faint">
                Editor Score
              </div>
            </div>
            <Stars filled={5} label="Five star editorial rating. Best overall." />
            <a
              href={OFFER_URL}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="mt-4 block w-full rounded-md bg-gradient-to-b from-cta to-cta-hover px-4 py-3.5 text-[17px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
            >
              See Today's Offer →
            </a>
            <div className="mt-3 text-[14px] text-subtle">
              From $59.40 · Express shipping · 90-day money-back
            </div>
          </aside>
        </div>
      </section>

      {showBelowFold && (
        <Suspense fallback={null}>
          <IndexBelowFold />
        </Suspense>
      )}
    </>
  );
}
