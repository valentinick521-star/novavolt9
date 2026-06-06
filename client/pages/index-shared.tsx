export const PRODUCT2_URL = "https://amzn.to/4u1GioM";
export const PRODUCT3_URL = "https://amzn.to/4tPQBvI";

export const NOVAVOLT_IMAGE_BASE =
  "https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2Fa0a04f36a36549f99819b3175f0967da?format=webp";
export const NOVAVOLT_IMAGE_URL = `${NOVAVOLT_IMAGE_BASE}&width=640`;
export const NOVAVOLT_IMAGE_SRCSET = `${NOVAVOLT_IMAGE_BASE}&width=320 320w, ${NOVAVOLT_IMAGE_BASE}&width=480 480w, ${NOVAVOLT_IMAGE_BASE}&width=640 640w`;
export const PRODUCT2_IMAGE_URL =
  "https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2F18d4b83cb92845978197c2d34bbefce7?format=webp&width=700&height=700";
export const PRODUCT3_IMAGE_URL =
  "https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2F99ced7a8ff6a46088e6c11daef90f4cc?format=webp&width=700&height=700";

export const RANKINGS = [
  {
    rank: 1,
    name: "NovaVolt Solar",
    anchor: "#novavolt",
    score: "5.0",
    coverage: "Full 1 acre",
    lure: "365nm UV · 4,500V",
    weather: "Fully Waterproof",
    verdict: "★ Best Overall",
    verdictHref: "#top-pick",
    quickSummary: "Best overall · Solar powered · Runs automatically at night",
    winner: true,
  },
  {
    rank: 2,
    name: "Nexholt Bug Zapper",
    anchor: "#dual-zone",
    score: "4.4",
    coverage: "0.55 acres",
    lure: "365–395nm UV · 4,500V",
    weather: "Outdoor-Rated",
    verdict: "Runner-Up",
    verdictHref: "https://amzn.to/4dKisc7",
    quickSummary: "Good coverage · Shorter runtime",
  },
  {
    rank: 3,
    name: "SolarMax 10W",
    anchor: "#solarmax",
    score: "4.2",
    coverage: "870 sq. ft.",
    lure: "Basic UV · lower output",
    weather: "Light Rain Only",
    verdict: "Budget Pick",
    verdictHref: "#solarmax",
    quickSummary: "Budget option · Less durable",
  },
  {
    rank: 4,
    name: "BudgetBeam Solar",
    anchor: "#rejects",
    score: "3.9",
    coverage: "500 sq ft",
    lure: "Basic UV",
    weather: "Light rain only",
    verdict: "Weak Value",
    verdictHref: "#rejects",
    quickSummary: "Cheap starter · Weak coverage",
    avoid: true,
  },
  {
    rank: 5,
    name: "EcoLite Solar",
    anchor: "#rejects",
    score: "3.6",
    coverage: "175 sq ft",
    lure: "Weak UV",
    weather: "Poor after rain",
    verdict: "Weakest Tested",
    verdictHref: "#rejects",
    quickSummary: "Small-area only · Poor rain hold",
    avoid: true,
  },
];

export const FAQS = [
  {
    q: "How does NovaVolt Solar compare to the runner-up directly?",
    a: "NovaVolt Solar cleared a full 1 acre in our test, while the Nexholt Bug Zapper runner-up topped out at 0.55 acres — roughly 45% less ground — at a higher price. Both run on UV attraction and a 4,500V grid, but NovaVolt held its charge longer in low sun and cleared more ground per night. Both are weatherproof, yet only NovaVolt cleared every category we measured.",
  },
  {
    q: "Is the solar charging actually strong enough to run all night?",
    a: "NovaVolt posted the strongest solar pull and the strongest low-sun hold of any unit we tested. Even on overcast days it banked enough charge to run through the night, where weaker panels (like the budget and EcoLite units) faded before sunrise. That runtime is the single biggest reason it out-caught the field.",
  },
  {
    q: "Is NovaVolt Solar safe to use around kids and pets?",
    a: "Yes. It's 100% chemical-free — no DEET, no allethrin, no butane cartridges, no sprays. The 4,500V grid is enclosed in a protective housing that prevents accidental contact during normal use. We still recommend placing it 15–20 feet from seating, which improves attraction performance and keeps it out of reach.",
  },
  {
    q: "Will one NovaVolt Solar really cover my whole yard?",
    a: "A single unit covers up to a full acre — the widest coverage in our test. For larger or oddly shaped properties, coverage compounds when you add units, which is why the multi-pack bundle is the best value. Most buyers find one unit handles their main yard area.",
  },
  {
    q: "How does shipping and the 90-day money-back guarantee work?",
    a: "NovaVolt ships in 1–3 days via express shipping from the official store. The 90-day money-back guarantee starts the day you receive it — contact customer service for a return label if coverage or catch counts disappoint. It's a one-time payment with no subscription. Always check the official offer page policy before ordering.",
  },
  {
    q: "Why isn't NovaVolt Solar available on Amazon?",
    a: "NovaVolt sells direct through its official store, which keeps warranty and returns handling live and in-house — and is also where the bundle discounts live. The trade-off is you won't find it on Amazon, but buying direct keeps return-policy issues from becoming your problem and unlocks the best per-unit pricing.",
  },
];

export function Stars({ filled, label }: { filled: number; label?: string }) {
  return (
    <div className="flex items-center justify-center gap-0.5 text-[20px] leading-none text-star">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} aria-hidden="true">
          {i <= filled ? "★" : "☆"}
        </span>
      ))}
      {label && <span className="sr-only">{label}</span>}
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 font-serif text-[26px] font-extrabold text-navy sm:text-[29px]">
      {children}
    </h2>
  );
}

export function Bullet({
  type,
  children,
}: {
  type: "good" | "bad";
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-2.5">
      <span
        className={`mt-1 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white ${
          type === "good" ? "bg-good" : "bg-bad"
        }`}
      >
        {type === "good" ? "✓" : "✕"}
      </span>
      <span className="text-[17px] leading-relaxed text-ink">{children}</span>
    </li>
  );
}

export function ScorePanel({
  score,
  stars,
  cta,
  ctaHref,
  ctaPrimary,
  pill,
  note,
}: {
  score: string;
  stars: number;
  cta: string;
  ctaHref: string;
  ctaPrimary?: boolean;
  pill?: string;
  note: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-md border border-line bg-pagebg-soft/60 p-5 text-center">
      <div className="font-serif text-[46px] font-extrabold leading-none text-navy">
        {score}
      </div>
      <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-faint">
        Editor Score
      </div>
      <Stars filled={stars} label={`${score} out of 10 editorial rating`} />
      <a
        href={ctaHref}
        target="_blank"
        rel="nofollow sponsored noopener"
        className={`mt-2 w-full rounded-md px-4 py-3 text-[17px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90 ${
          ctaPrimary
            ? "bg-gradient-to-b from-cta to-cta-hover"
            : "bg-gradient-to-b from-brand to-brand-hover"
        }`}
      >
        {cta}
      </a>
      {pill && (
        <div className="rounded-full bg-cta-soft px-3 py-1 text-[14px] font-bold text-cta-hover">
          {pill}
        </div>
      )}
      <div className="text-[14px] text-subtle">{note}</div>
    </div>
  );
}
