import { Calendar } from "lucide-react"

export default function PricingCards() {
  const LightCheckIcon = ({ className = "" }: { className?: string }) => (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="8" className="fill-neutral-900 dark:fill-neutral-100" />
      <path
        d="M5.5 8.5L7 10L11 6"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )

  const DarkCheckIcon = ({ className = "" }: { className?: string }) => (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="7.5" className="stroke-neutral-500" />
      <path
        d="M5.5 8.5L7 10L11 6"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )

  const freeCallFeatures = [
    "30-minute discovery call",
    "Business needs assessment",
    "AI opportunity overview",
    "No commitment required"
  ]
  
  const premiumCallFeatures = [
    "60-90 minute deep dive",
    "Custom AI strategy roadmap",
    "Implementation plan",
    "ROI projection analysis",
    "Priority scheduling",
    "Follow-up email summary"
  ]

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-[900px] mx-auto">
        {/* Free Call Card - Light */}
        <div
          className={[
            "rounded-3xl p-2",
            "bg-white/65 backdrop-blur-md",
            "border border-neutral-200/70",
            "shadow-[0_12px_40px_-15px_rgba(0,0,0,0.15)]",
            "ring-1 ring-inset ring-white/40",
          ].join(" ")}
        >
          <div
            className={[
              "rounded-2xl p-8 mb-2",
              "bg-white/80 backdrop-blur-sm",
              "border border-neutral-200/80",
              "ring-1 ring-inset ring-neutral-900/5",
            ].join(" ")}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-neutral-900" data-testid="text-free-plan-title">Free Discovery</h2>
                <p className="text-neutral-600 text-base leading-relaxed mt-1" data-testid="text-free-plan-description">
                  Start your AI journey with a no-risk conversation.
                </p>
              </div>
              <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white/70 px-3 py-1 text-xs font-medium text-neutral-700 backdrop-blur">
                Risk-Free
              </span>
            </div>

            <div className="flex items-baseline mb-8">
              <span className="text-5xl font-bold tracking-tighter text-neutral-900" data-testid="text-price-free">$0</span>
              <span className="text-neutral-400 text-lg ml-1">/30 min</span>
            </div>

            <a
              href="https://calendly.com/alihussnain16132/30min"
              target="_blank"
              rel="noopener noreferrer"
              className={[
                "w-full rounded-xl font-semibold text-base py-4",
                "bg-neutral-900 text-white",
                "hover:opacity-95 transition-opacity duration-200",
                "flex items-center justify-center gap-2.5",
                "shadow-[0_4px_18px_-6px_rgba(0,0,0,0.4)]",
                "ring-1 ring-inset ring-neutral-900/10",
              ].join(" ")}
              data-testid="link-book-free-call"
            >
              Book Free Call
              <Calendar className="w-5 h-5 text-neutral-300" />
            </a>
          </div>

          <div
            className={[
              "px-6 pb-6 pt-4",
              "bg-white/50 backdrop-blur-sm rounded-2xl",
              "border border-neutral-200/70",
              "ring-1 ring-inset ring-white/30",
            ].join(" ")}
          >
            <div className="space-y-3">
              {freeCallFeatures.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <LightCheckIcon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span className="text-neutral-800 text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Premium Call Card - Dark */}
        <div
          className={[
            "rounded-3xl p-2",
            "bg-neutral-900/60 backdrop-blur-md",
            "border border-neutral-800",
            "shadow-[0_12px_50px_-15px_rgba(0,0,0,0.55)]",
            "ring-1 ring-inset ring-white/5",
            "dark",
          ].join(" ")}
        >
          <div
            className={[
              "rounded-2xl p-8 mb-2",
              "bg-neutral-900/70 backdrop-blur-sm",
              "border border-neutral-800",
              "ring-1 ring-inset ring-white/10",
            ].join(" ")}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-neutral-50" data-testid="text-premium-plan-title">Strategic Deep Dive</h2>
                <p className="text-neutral-400 text-base leading-relaxed mt-1" data-testid="text-premium-plan-description">
                  Comprehensive AI strategy session with action plan.
                </p>
              </div>
              <span className="inline-flex items-center rounded-full border border-neutral-700 bg-neutral-900/50 px-3 py-1 text-xs font-medium text-neutral-300 backdrop-blur">
                Best Value
              </span>
            </div>

            <div className="flex items-baseline mb-8">
              <span className="text-5xl font-bold tracking-tighter text-white" data-testid="text-price-premium">$750</span>
              <span className="text-neutral-500 text-lg ml-1">/60-90 min</span>
            </div>

            <a
              href="https://calendly.com/alihussnain16132/30min"
              target="_blank"
              rel="noopener noreferrer"
              className={[
                "w-full rounded-xl font-semibold text-base py-4",
                "bg-white text-neutral-900",
                "hover:opacity-95 transition-opacity duration-200",
                "flex items-center justify-center gap-2.5",
                "shadow-[0_4px_18px_-6px_rgba(255,255,255,0.35)]",
                "ring-1 ring-inset ring-white/30",
              ].join(" ")}
              data-testid="link-book-premium-call"
            >
              Book Premium Call
              <Calendar className="w-5 h-5 text-neutral-600" />
            </a>
          </div>

          <div
            className={[
              "px-6 pb-6 pt-4",
              "bg-neutral-900/55 backdrop-blur-sm rounded-2xl",
              "border border-neutral-800",
              "ring-1 ring-inset ring-white/10",
            ].join(" ")}
          >
            <div className="space-y-3">
              {premiumCallFeatures.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <DarkCheckIcon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span className="text-neutral-300 text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
